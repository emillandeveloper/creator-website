'use strict';
const {randomBytes,randomInt}=require('node:crypto');
const offers=[["FFX · Jefe aleatorio",5000,600],["FFX · Elige jefe",12500,1200],["FFX · Eón oscuro aleatorio",50000,3600],["FFX · Elige eón oscuro",100000,5400],["FFX · Hermanas Magus oscuras",150000,10800]];
const names={
  "1": "Spectral Keeper",
  "2": "Sanctuary Keeper",
  "3": "Seymour",
  "4": "Evrae",
  "7": "Geosgaeno · revancha",
  "9": "Aleta izquierda de Sinh",
  "10": "Aleta derecha de Sinh",
  "11": "Núcleo de Sinh",
  "12": "Tanker · prólogo",
  "14": "Sinspawn Geneaux",
  "15": "Spherimorph",
  "16": "Crawler",
  "17": "Wendigo",
  "18": "Defender X",
  "19": "Oblitzerator",
  "20": "Chocobo Eater",
  "21": "Seymour Natus",
  "22": "Seymour Flux",
  "23": "Seymour Omnis",
  "24": "Ultima Weapon",
  "25": "Omega Weapon",
  "26": "Aleta de Sinh · barco",
  "27": "Extractor",
  "28": "Sinspawn Echuilles",
  "29": "Tros",
  "30": "Evrae Altana · 10",
  "31": "Evrae Altana · 11",
  "32": "Evrae Altana · 12",
  "35": "Klikk · 01",
  "36": "Kimahri · Besaid",
  "37": "Isaaru · 10",
  "38": "Isaaru · 11",
  "41": "Yunalesca",
  "43": "Eón final de Braska",
  "44": "Yu Yevon",
  "45": "Valefor oscuro",
  "46": "Ifrit oscuro",
  "47": "Ixion oscuro · 70",
  "49": "Shiva oscura",
  "50": "Bahamut oscuro",
  "51": "Ánima oscura",
  "52": "Yojimbo oscuro · 70",
  "57": "Hermanas Magus oscuras · 00/70",
  "60": "Sandy oscura",
  "61": "Mindy oscura",
  "62": "Cindy oscura"
};
const pools=[[1,2,3,4,7,9,10,11,12,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,35,36,37,38,41,43,44],[1,2,3,4,7,9,10,11,12,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,35,36,37,38,41,43,44],[45,46,47,49,50,51,52,60,61,62],[45,46,47,49,50,51,52,60,61,62],[57]];

const base='channel_points/custom_rewards', red=base+'/redemptions';
const scope='channel:manage:redemptions';
const norm=s=>String(s).normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'');
function choose(i,input,eligible){
  let ids=pools[i].filter(n=>eligible.includes(n));
  if(i===1||i===3){
    ids=ids.filter(n=>[String(n),norm(names[n]),norm(names[n].split(' ·')[0])].includes(norm(input)));
    if(ids.length!==1)return null;
  }
  return ids.length?ids[randomInt(ids.length)]:null;
}
function allowed(rows,x,t){
  let count=0;
  for(const row of rows){
    if(row.status==='BOSS_CANCELED')continue;
    const a=JSON.parse(row.rewardId);
    if((a.i===x.i||Math.min(a.i,x.i)>=2)&&t<+row.createdAt+offers[a.i][2]*1000)return false;
    if(x.i>=2&&a.i>=2&&x.stream===a.stream&&(a.user===x.user||++count>=2))return false;
  }
  return true;
}
function setup(i,enabled){
  const [title,cost,seconds]=offers[i], pick=i===1||i===3;
  return {title,cost,is_enabled:enabled,is_user_input_required:pick,
    is_global_cooldown_enabled:true,global_cooldown_seconds:seconds,
    should_redemptions_skip_request_queue:false,
    prompt:(pick?'Escribe el número del catálogo o nombre exacto. ':'')+
      'Sin botín final. '+(i>=2?'Máx. 2 oscuros por directo, 1 por persona. ':'')+'Sujeto a disponibilidad.'};
}
class Notice extends Error {}
function need(ok,msg){if(!ok)throw new Notice(msg)}
async function request(url,options={}){
  const r=await fetch(url,{...options,signal:AbortSignal.timeout(7000),redirect:'error'});
  need(r.ok,'Twitch respondió '+r.status+'. Revisa la autorización, los premios y la cola de Twitch.');
  return r.json();
}
// Single Render instance. OAuth secrets stay in memory; no unattended rearm.
function create(db,origin,env=process.env){
  const client_id=env.TWITCH_CLIENT_ID, client_secret=env.TWITCH_CLIENT_SECRET;
  const redirect_uri=origin+'/admin/chaos/callback';
  const cmd=db.chaosCommand;
  let oauth,token,uid,refreshAt,validated,ids=[],since=0,seen=0,warning='',busy=false;
  async function serial(fn){
    need(!busy,'Operación en curso, vuelve a intentarlo.');
    busy=true;try{return await fn()}finally{busy=false}
  }
  function login(res){
    need(client_id&&client_secret,'Faltan TWITCH_CLIENT_ID o TWITCH_CLIENT_SECRET en Render.');
    need(!since,'Pausa antes de conectar de nuevo.');
    const state=randomBytes(32).toString('hex');
    oauth={state,until:Date.now()+300000};
    res.cookie('c3_state',state,{httpOnly:true,secure:true,sameSite:'lax',path:'/admin/chaos/callback',maxAge:300000});
    return {url:'https://id.twitch.tv/oauth2/authorize?'+new URLSearchParams({client_id,redirect_uri,response_type:'code',scope,state})};
  }
  async function validate(next){
    const v=await request('https://id.twitch.tv/oauth2/validate',{headers:{Authorization:'OAuth '+next.access_token}});
    need(v.client_id===client_id&&v.login==='leonifelheim'&&v.user_id&&v.scopes?.includes(scope)&&
      (!env.TWITCH_BROADCASTER_ID||env.TWITCH_BROADCASTER_ID===v.user_id),'Autoriza con la cuenta Leonifelheim.');
    uid=v.user_id;validated=Date.now();
  }
  async function exchange(fields){
    const next=await request('https://id.twitch.tv/oauth2/token',{method:'POST',
      body:new URLSearchParams({client_id,client_secret,...fields})});
    await validate(next);
    token=next;refreshAt=Date.now()+(next.expires_in-180)*1000;
  }
  async function callback(req){
    const {state,code}=req.query;
    if(!oauth||since||oauth.until<Date.now()||state!==oauth.state||typeof code!=='string'||
      !String(req.headers.cookie||'').split(/;\s*/).includes('c3_state='+state))return false;
    oauth=null;
    try{await serial(()=>exchange({grant_type:'authorization_code',code,redirect_uri}));warning='';return true}
    catch(e){warning=e instanceof Notice?e.message:'No se pudo autorizar Twitch.';return false}
  }
  async function ensure(){
    need(token,'Conecta Twitch primero.');
    if(Date.now()>refreshAt)await exchange({grant_type:'refresh_token',refresh_token:token.refresh_token});
    else if(Date.now()-validated>3300000)await validate(token);
  }
  async function api(path,params={},method='GET',body){
    const query=new URLSearchParams(path==='streams'?{user_id:uid}:{broadcaster_id:uid,...params});
    return (await request('https://api.twitch.tv/helix/'+path+'?'+query,{method,
      headers:{'Client-Id':client_id,Authorization:'Bearer '+token.access_token,'Content-Type':'application/json'},
      body:body&&JSON.stringify(body)})).data;
  }
  const active=()=>cmd.findFirst({where:{mode:'BOSS',status:{in:['BOSS_SENT','BOSS_STARTED','BOSS_REVIEW']}}});
  const online=()=>Date.now()-seen<20000;
  async function state(){
    const row=await active();
    return {offers,names,redirect_uri,connected:!!token,online:online(),enabled:!!since,warning,
      current:row?names[JSON.parse(row.rewardId).key]+' · '+row.status:null};
  }
  async function disable(){
    since=0;
    await ensure();
    const rows=await api(base,{only_manageable_rewards:'true'});
    const matches=rows.filter(r=>offers.some(([title])=>title===r.title)&&r.is_enabled);
    const results=await Promise.allSettled(matches.map(r=>api(base,{id:r.id},'PATCH',{is_enabled:false})));
    need(results.every(r=>r.status==='fulfilled'),'Comprueba los canjes manualmente en Twitch.');
  }
  async function manage(action,res){
    if(action==='login')return login(res);
    if(action==='test'){
      await db.chaosActivity.create({data:{rewardId:'boss:'+names[49],viewer:'Leo · prueba',source:'TEST',status:'SIMULATED'}});
      return state();
    }
    if(action==='release'){
      need(!since&&!online(),'Pausa y cierra el agente antes de desbloquear.');
      await cmd.updateMany({where:{mode:'BOSS',status:{in:['BOSS_SENT','BOSS_STARTED','BOSS_REVIEW']}},data:{status:'BOSS_MANUAL'}});
      return state();
    }
    need(['sync','on','off'].includes(action),'Acción desconocida.');
    if(action==='off'){await disable();warning='';return state()}
    need(!since,'Pausa primero.');
    await ensure();
    const on=action==='on';
    if(on){
      need(online()&&!await active(),'Abre el agente C3 y resuelve cualquier canje pendiente.');
      need((await api('streams')).length,'El canal debe estar en directo.');
    }
    const rows=await api(base,{only_manageable_rewards:'true'});
    const list=offers.map(([title])=>rows.find(r=>r.title===title));
    need(list.every(r=>!r?.is_enabled),'Pausa los canjes antes de sincronizar.');
    need(!on||list.every(Boolean),'Sincroniza primero.');
    try{
      const results=await Promise.allSettled(list.map(async(r,i)=>{
        const [item]=await api(base,r?{id:r.id}:{},r?'PATCH':'POST',setup(i,on));
        return item.id;
      }));
      for(const r of results)if(r.status==='rejected')throw r.reason;
      ids=results.map(r=>r.value);
      since=on?Date.now():0;warning='';
    }catch(e){if(on)await disable();throw e}
    return state();
  }
  async function settle(x,id,status){
    await api(red,{reward_id:x.rid,id},'PATCH',{status});
  }
  async function poll(eligible){
    if(!since)return {};
    const outstanding=await active();
    if(outstanding){
      if(outstanding.status==='BOSS_REVIEW'||(outstanding.status==='BOSS_SENT'&&Date.now()>+outstanding.expiresAt+40000)){
        await disable();
        warning='Revisa el canje pendiente en Twitch antes de desbloquear.';
      }
      return {};
    }
    await ensure();
    const [stream]=await api('streams');
    if(!stream){await disable();return {}}
    const lists=await Promise.all(ids.map(async(rid,i)=>
      (await api(red,{reward_id:rid,status:'UNFULFILLED',sort:'OLDEST',first:'10'})).map(r=>({r,i,rid}))));
    for(const {r,i,rid} of lists.flat().sort((a,b)=>Date.parse(a.r.redeemed_at)-Date.parse(b.r.redeemed_at))){
      const id='boss:'+r.id;
      if(await cmd.findUnique({where:{id}}))continue;
      const key=choose(i,r.user_input,eligible);
      const x={i,rid,key,user:r.user_id,viewer:r.user_name,stream:stream.id};
      const now=Date.now(),stamp=Date.parse(r.redeemed_at);
      const history=await cmd.findMany({where:{mode:'BOSS',createdAt:{gte:new Date(Math.min(Date.parse(stream.started_at),now-10800000))}}});
      if(!key||r.reward.cost!==offers[i][1]||!(stamp>=since&&stamp>=now-60000&&stamp<=now+5000)||!allowed(history,x,now)){
        await settle(x,r.id,'CANCELED');continue;
      }
      // Never replay even if the HTTP response is lost. Block until completion or explicit review.
      await cmd.create({data:{id,mode:'BOSS',rewardId:JSON.stringify(x),status:'BOSS_SENT',expiresAt:new Date(now+45000)}});
      return {id:r.id,key};
    }
    return {};
  }
  async function agent(body){
    seen=Date.now();
    if(body.action==='poll')return poll(Array.isArray(body.eligible)?body.eligible:[]);
    if(body.action==='beat')return {};
    const row=await active();
    need(row&&row.id==='boss:'+body.id,'Canje no activo.');
    const x=JSON.parse(row.rewardId);
    if(body.action==='ready')return {ok:!!since&&row.status==='BOSS_SENT'&&Date.now()<+row.expiresAt&&body.key===x.key};
    const set=status=>cmd.update({where:{id:row.id},data:{status,acknowledgedAt:new Date()}});
    if(body.action==='review'){await set('BOSS_REVIEW');return {}}
    if(body.action==='done'&&row.status==='BOSS_STARTED'){await set('BOSS_DONE');return {}}
    need(row.status==='BOSS_SENT'&&['started','cancel'].includes(body.action),'Estado de canje inesperado.');
    const start=body.action==='started';
    await set('BOSS_REVIEW');
    if(start)await db.chaosActivity.create({data:{redemptionId:body.id,rewardId:'boss:'+names[x.key],viewer:x.viewer,source:'TWITCH',status:'APPLIED'}});
    await ensure();
    await settle(x,body.id,start?'FULFILLED':'CANCELED');
    await set(start?'BOSS_STARTED':'BOSS_CANCELED');
    return {};
  }
  async function run(fn,res){
    try{res.json(await serial(fn))}
    catch(e){res.status(e instanceof Notice?409:503).json({error:e instanceof Notice?e.message:'Error de conexión. Revisa Twitch y el estado del canje.'})}
  }
  const timer=setInterval(()=>{
    if(!busy&&since&&!online())serial(disable).catch(()=>{warning='PC desconectado. Comprueba en Twitch que estén pausados.'});
  },5000);
  timer.unref();
  return {state,callback,admin:(req,res)=>run(()=>manage(req.params.action,res),res),
    agent:(req,res)=>run(async()=>{
      try{return await agent(req.body)}
      catch(e){
        if(since){
          warning='Error de pasarela. Comprueba los canjes y los puntos en Twitch.';
          await disable();
        }
        throw e;
      }
    },res),close:()=>clearInterval(timer)};
}
module.exports={create,choose,allowed,setup};
