const test=require('node:test');
const assert=require('node:assert/strict');
const {create,choose,allowed,setup}=require('../runtime/chaos-boss.cjs');
test('C3 pricing, pools, ambiguities and stream caps',()=>{
  assert.deepEqual([0,1,2,3,4].map(i=>[setup(i,false).cost,setup(i,false).global_cooldown_seconds]),
    [[5000,600],[12500,1200],[50000,3600],[100000,5400],[150000,10800]]);
  assert.equal(choose(1,'Evrae Altana',[30,31]),null);
  assert.equal(choose(1,'5',[5]),null);
  assert.equal(choose(3,'anima oscura',[51]),51);
  assert.equal(choose(4,'',[57]),57);
  const x={i:3,user:'a',stream:'s'};
  const a={rewardId:JSON.stringify(x),createdAt:new Date(0)};
  assert.equal(allowed([a],{...x,user:'b',i:2},5399999),false);
  assert.equal(allowed([a],{...x,user:'b',i:2},5400000),true);
  assert.equal(allowed([a],x,6000000),false);
  assert.equal(allowed([a,a],{...x,user:'b'},6000000),false);
  assert.equal(allowed([a,a],{...x,stream:'next'},6000000),true);
});
test('owner OAuth, disabled sync, OBS, refund, no replay after lost delivery, pause',async t=>{
  const rows=[],alerts=[],statuses=[],rewards=[],tickets=[];
  const server=create({chaosActivity:{create:({data})=>alerts.push(data)},chaosCommand:{
    findFirst:({where})=>rows.find(r=>where.status.in.includes(r.status)),
    findUnique:({where})=>rows.find(r=>r.id===where.id),findMany:()=>rows,
    create:({data})=>rows.push({...data,createdAt:new Date()}),
    update:({where,data})=>Object.assign(rows.find(r=>r.id===where.id),data)
  }},'https://example.org',{TWITCH_CLIENT_ID:'test',TWITCH_CLIENT_SECRET:'fixture'});
  t.after(()=>server.close());
  t.mock.method(global,'fetch',async(url,o)=>{
    const u=new URL(url),id=u.searchParams.get('id'),b=typeof o.body==='string'?JSON.parse(o.body):null;
    let data;
    if(u.pathname.endsWith('/token'))return Response.json({access_token:'fixture',expires_in:3600});
    if(u.pathname.endsWith('/validate'))return Response.json({client_id:'test',login:'leonifelheim',user_id:'42',scopes:['channel:manage:redemptions']});
    if(u.pathname.endsWith('/streams'))data=[{id:'live',started_at:new Date().toISOString()}];
    else if(u.pathname.endsWith('/redemptions')){
      if(b)statuses.push([id,b.status]);
      data=tickets.filter(x=>x.reward.id===u.searchParams.get('reward_id')&&!statuses.some(y=>y[0]===x.id));
    }else if(!b)data=rewards;
    else if(id)data=[Object.assign(rewards.find(r=>r.id===id),b)];
    else {data=[{...b,id:String(rewards.length+1)}];rewards.push(...data)}
    return Response.json({data});
  });
  let state,result;
  const res={cookie:(_,s)=>state=s,json:v=>result=v,status:()=>res};
  const admin=async action=>{await server.admin({params:{action}},res);return result};
  const pc=async(action,id)=>{await server.agent({body:{action,id,eligible:[1],key:1}},res);return result};
  await admin('test');assert.equal(alerts[0].source,'TEST');
  assert.equal((await admin('on')).error,'Conecta Twitch primero.');
  await admin('login');
  const req={query:{state,code:'fake'},headers:{}};
  assert.equal(await server.callback(req),false);
  req.headers.cookie='c3_state='+state;
  assert.equal(await server.callback(req),true);
  assert.equal(await server.callback(req),false);
  await admin('sync');assert.equal(rewards.length,5);assert.ok(rewards.every(r=>!r.is_enabled));
  await pc('beat');assert.equal((await admin('on')).enabled,true);
  function ticket(id){tickets.push({id,user_id:'101',user_name:'Leo',reward:rewards[0],redeemed_at:new Date().toISOString()})}
  ticket('first');assert.deepEqual(await pc('poll'),{id:'first',key:1});
  assert.deepEqual(await pc('poll'),{});assert.equal(alerts.length,1);
  assert.equal((await pc('ready','first')).ok,true);
  await pc('started','first');assert.equal(alerts[1].rewardId,'boss:Spectral Keeper');
  assert.equal(alerts[1].source,'TWITCH');await pc('done','first');
  ticket('tooSoon');await pc('poll');
  assert.deepEqual(statuses,[['first','FULFILLED'],['tooSoon','CANCELED']]);
  rows[0].createdAt=new Date(0);ticket('pause');await pc('poll');await admin('off');
  assert.equal((await pc('ready','pause')).ok,false);await pc('cancel','pause');
  assert.ok(rewards.every(r=>!r.is_enabled));assert.deepEqual(statuses.at(-1),['pause','CANCELED']);
});
