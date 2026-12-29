const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const ejs = require("ejs");
const { JSDOM } = require("jsdom");
const { startSite } = require("./helpers.cjs");
const { HomeController } = require("../dist/controllers/HomeController");

const challengeTitles = [
  "Final Fantasy X — Community Challenge",
  "Final Fantasy VII — Randomizer",
  "Final Fantasy IX — Solo Garnet",
  "Final Fantasy V — Crystal Roulette Fiesta",
  "Final Fantasy IX — Lv.1 Challenge Run",
  "Final Fantasy X - No Sphere Grid / No Customization",
  "Final Fantasy VII - No Shops / Fixed Party",
];
const titles = (element) => Array.from(element.querySelectorAll(".game-title"), (item) => item.textContent.trim());

test("home separates challenges and playthroughs in both languages", async (t) => {
  const site = await startSite({ TWITCH_LIVE_ENABLED: "false" });
  t.after(() => site.stop());
  const slider = await fs.readFile(path.join(__dirname, "../public/js/slider.js"), "utf8");

  for (const lang of ["en", "es"]) {
    const response = await fetch(`${site.origin}/?lang=${lang}`);
    assert.equal(response.status, 200);
    const dom = new JSDOM(await response.text(), { runScripts: "outside-only", url: `${site.origin}/?lang=${lang}` });
    const { document } = dom.window;
    const challenges = document.querySelector("#slide-challenges");
    const playthroughs = document.querySelector("#slide-playthroughs");
    assert.deepEqual(titles(challenges), challengeTitles);
    assert.equal(titles(playthroughs).length, 35);
    assert.equal(new Set([...titles(challenges), ...titles(playthroughs)]).size, 42);
    assert.ok(!titles(playthroughs).some((title) => challengeTitles.includes(title)));
    assert.ok(titles(playthroughs).includes("Final Fantasy X / X-2 HD Remaster"));
    assert.ok(!document.body.textContent.includes("Baldur's Gate 3"));

    for (const [id, count] of [["challenges-playing", 1], ["challenges-completed", 6], ["playthroughs-playing", 3], ["playthroughs-completed", 32]]) {
      assert.equal(titles(document.getElementById(id).closest(".game-group")).length, count);
    }
    assert.deepEqual(titles(document.querySelector("#slide-now-playing")), [
      "Final Fantasy X — Community Challenge", "Crimson Desert", "Dragon Quest Monsters: The Withered World", "Vagrant Story",
    ]);
    assert.ok(titles(document.getElementById("challenges-completed").closest(".game-group")).includes("Final Fantasy VII — Randomizer"));
    for (const title of ["The Legend of Zelda: Ocarina of Time", "Final Fantasy Resonance", "Suikoden I", "Suikoden II", "Sea of Stars"]) {
      assert.ok(titles(document.getElementById("playthroughs-completed").closest(".game-group")).includes(title));
    }
    assert.equal(document.querySelectorAll("#slide-now-playing .game-card").length, 4);
    assert.equal(document.querySelectorAll("#slide-now-playing .type-challenge").length, 1);
    assert.equal(document.querySelectorAll("#slide-now-playing .type-playthrough").length, 3);
    assert.equal(challenges.querySelector(".section-title").textContent, lang === "en" ? "Challenges" : "Desafíos");
    assert.equal(playthroughs.querySelector(".section-title").textContent, lang === "en" ? "Playthroughs" : "Partidas");
    assert.equal(document.querySelector(".status-playing").textContent, lang === "en" ? "Playing" : "En curso");
    assert.equal(document.querySelector(".status-completed").textContent, lang === "en" ? "Completed" : "Completado");

    dom.window.eval(slider);
    const buttons = Array.from(document.querySelectorAll(".nav-btn"));
    const slides = Array.from(document.querySelectorAll("#track > .slide"));
    assert.equal(buttons.length, 6);
    assert.equal(slides.length, buttons.length);
    assert.equal(slides[3].id, "slide-challenges");
    assert.equal(slides[4].id, "slide-playthroughs");
    for (const [index, button] of buttons.entries()) {
      assert.equal(button.dataset.slide, String(index));
      button.click();
      assert.equal(document.querySelector("#track").style.transform, `translateX(-${index * 100}%)`);
      assert.equal(document.querySelectorAll(".nav-btn.active").length, 1);
      assert.ok(button.classList.contains("active"));
    }
    document.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "ArrowLeft" }));
    assert.ok(buttons[4].classList.contains("active"));
    document.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "ArrowRight" }));
    assert.ok(buttons[5].classList.contains("active"));

    const socialCards = Array.from(document.querySelectorAll("#slide-socials .social-btn"));
    assert.equal(socialCards.length, 6);
    for (const card of socialCards) {
      assert.ok(card.querySelector(".social-name").textContent.trim());
      assert.ok(card.querySelector(".social-caption").textContent.trim());
      assert.match(card.querySelector(".social-icon").getAttribute("src"), /^\/img\/social\/.*\.svg$/);
      assert.equal(card.querySelector(".social-icon").getAttribute("alt"), "");
      assert.equal(card.target, "_blank");
    }

    const assets = new Set(Array.from(document.querySelectorAll("img[src], script[src], link[href]"), (node) => node.getAttribute("src") || node.getAttribute("href")).filter((url) => url.startsWith("/")));
    for (const asset of assets) {
      const assetResponse = await fetch(site.origin + asset);
      assert.equal(assetResponse.status, 200, `Missing asset: ${asset}`);
      await assetResponse.arrayBuffer();
    }
    dom.window.close();
  }
});

test("empty categories show a localized message without empty status groups", async () => {
  for (const lang of ["en", "es"]) {
    let locals;
    HomeController.index({ query: { lang } }, { render: (_view, data) => { locals = data; } });
    const html = await ejs.renderFile(path.join(__dirname, "../src/views/index.ejs"), {
      ...locals, challengeGames: [], playthroughGames: [],
    });
    const dom = new JSDOM(html);
    for (const id of ["challenges", "playthroughs"]) {
      const section = dom.window.document.getElementById(`slide-${id}`);
      assert.ok(section.querySelector(".empty-state").textContent.trim());
      assert.equal(section.querySelectorAll(".game-group, .game-card").length, 0);
    }
    dom.window.close();
  }
});

test("section URLs select the correct slide without native fragment scroll targets", async () => {
  const slider = await fs.readFile(path.join(__dirname, "../public/js/slider.js"), "utf8");
  const sections = ["schedule", "about", "now-playing", "challenges", "playthroughs", "socials"];
  for (const lang of ["en", "es"]) {
    let locals;
    HomeController.index({ query: { lang } }, { render: (_view, data) => { locals = data; } });
    const html = await ejs.renderFile(path.join(__dirname, "../src/views/index.ejs"), locals);
    for (const [index, section] of sections.entries()) {
      const dom = new JSDOM(html, {
        runScripts: "outside-only", url: `https://example.test/?lang=${lang}#${section}`,
      });
      const { document } = dom.window;
      // Native fragment navigation must not scroll the translated track a second time.
      assert.equal(document.getElementById(section), null);
      assert.equal(document.querySelector(`a[name="${section}"]`), null);
      dom.window.eval(slider);
      assert.equal(document.querySelector(".nav-btn.active").dataset.slide, String(index));
      assert.equal(document.querySelector("#track").style.transform, `translateX(-${index * 100}%)`);
      const visible = document.querySelectorAll('.slide[aria-hidden="false"]');
      assert.equal(visible.length, 1);
      assert.equal(visible[0].dataset.section, section);
      assert.ok(Array.from(document.querySelectorAll(".lang-toggle a"), a => a.hash).every(hash => hash === `#${section}`));
      dom.window.close();
    }
  }
});
