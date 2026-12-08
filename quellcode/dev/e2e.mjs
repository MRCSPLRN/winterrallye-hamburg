import { chromium, devices } from "/opt/node22/lib/node_modules/playwright/index.mjs";
const BASE = "http://localhost:8790/"; const SRV = "http://localhost:8790"; const OUT = "/tmp/shots/";
import fs from "fs"; fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const errs = [];
const watch = (p, n) => { p.on("pageerror", e => errs.push(n + ": " + e.message)); p.on("console", m => { if (m.type() === "error") errs.push(n + " console: " + m.text()); }); };
// icons
{ const p = await browser.newPage({ viewport: { width: 512, height: 512 } }); await p.setContent(`<body style="margin:0">${fs.readFileSync("../src/icon.svg","utf8").replace("<svg ","<svg width=512 height=512 ")}</body>`); await p.screenshot({ path: "../../icon-512.png", omitBackground: true });
  await p.setViewportSize({ width: 180, height: 180 }); await p.setContent(`<body style="margin:0">${fs.readFileSync("../src/icon.svg","utf8").replace("<svg ","<svg width=180 height=180 ").replace('rx="112"','rx="0"')}</body>`); await p.screenshot({ path: "../../icon-180.png" }); await p.close(); }
const tctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const tp = await tctx.newPage(); watch(tp, "teacher");
await tp.goto(BASE + "?srv=" + SRV + "#lk"); await tp.waitForTimeout(800);
await tp.screenshot({ path: OUT + "t0-setup.png" });
await tp.fill("#st", "0170 1234567");
await tp.click("#sgo"); await tp.waitForTimeout(1200);
await tp.click('[data-tab="qr"]'); await tp.waitForTimeout(300);
await tp.screenshot({ path: OUT + "t1-qr.png", fullPage: true });
const links = await tp.$$eval("[data-copy]", bs => bs.map(b => b.dataset.copy));
console.log("link1", links[0]);
const iphone = devices["iPhone 13"];
async function student(gi, place) {
  const ctx = await browser.newContext({ ...iphone, geolocation: place, permissions: ["geolocation"] });
  const p = await ctx.newPage(); watch(p, "s" + gi);
  await p.goto(links[gi - 1]); await p.waitForTimeout(800);
  return { ctx, p };
}
const RM = { latitude: 53.55045, longitude: 9.99265 };
const { ctx: c1, p: s1 } = await student(1, RM);
await s1.screenshot({ path: OUT + "s1-join.png", fullPage: true });
for (const b of await s1.$$("input[data-r]")) await b.check();
await s1.click("#jgo"); await s1.waitForTimeout(700);
await s1.screenshot({ path: OUT + "s2-prolog.png", fullPage: true });
await s1.click('[data-a="home"]'); await s1.waitForTimeout(700);
await s1.screenshot({ path: OUT + "s3-home.png", fullPage: true });
await s1.click('[data-a="checkin"]'); await s1.waitForTimeout(1500);
await s1.screenshot({ path: OUT + "s4-station.png", fullPage: true });
await s1.click('[data-t="1a"]'); await s1.waitForTimeout(500);
await s1.fill("#ei", "105"); await s1.screenshot({ path: OUT + "s5-estimate.png", fullPage: true });
await s1.click("#es"); await s1.waitForTimeout(500);
await s1.screenshot({ path: OUT + "s6-estimate-done.png", fullPage: true });
await s1.click('[data-a="station"]'); await s1.waitForTimeout(300);
await s1.click('[data-t="1b"]'); await s1.waitForTimeout(400);
await s1.setInputFiles("#pf", "../../icon-512.png"); await s1.waitForTimeout(800);
await s1.screenshot({ path: OUT + "s7-photo.png", fullPage: true });
await s1.click("#ps"); await s1.waitForTimeout(1200);
await s1.click('[data-a="station"]'); await s1.waitForTimeout(400);
await s1.screenshot({ path: OUT + "s8-station-done.png", fullPage: true });
// group 2: mc wrong then right
const SP = { latitude: 53.55022, longitude: 9.99668 };
const { p: s2 } = await student(2, SP);
for (const b of await s2.$$("input[data-r]")) await b.check();
await s2.click("#jgo"); await s2.waitForTimeout(500); await s2.click('[data-a="home"]'); await s2.waitForTimeout(500);
await s2.click('[data-a="checkin"]'); await s2.waitForTimeout(1200);
await s2.click('[data-t="2a"]'); await s2.waitForTimeout(300);
await s2.click('.opt[data-i="2"]'); await s2.waitForTimeout(300);
await s2.screenshot({ path: OUT + "s9-mc-wrong.png", fullPage: true });
await s2.click('.opt[data-i="0"]'); await s2.waitForTimeout(300);
await s2.screenshot({ path: OUT + "s10-mc-right.png", fullPage: true });
// group 3 far away -> checkin fail
const { p: s3 } = await student(3, RM);
for (const b of await s3.$$("input[data-r]")) await b.check();
await s3.click("#jgo"); await s3.waitForTimeout(500); await s3.click('[data-a="home"]'); await s3.waitForTimeout(500);
await s3.click('[data-a="checkin"]'); await s3.waitForTimeout(1500);
await s3.screenshot({ path: OUT + "s11-checkin-fail.png" });
// teacher sees
await tp.waitForTimeout(7000);
await tp.click('[data-tab="groups"]'); await tp.waitForTimeout(300);
await tp.screenshot({ path: OUT + "t2-groups.png", fullPage: true });
await tp.click('[data-tab="review"]'); await tp.waitForTimeout(300);
await tp.screenshot({ path: OUT + "t3-review.png", fullPage: true });
const b10 = await tp.$('[data-rv^="b10|1"]'); if (b10) await b10.click(); else console.log("no review btn");
await tp.click('[data-tab="groups"]'); await tp.click('[data-g="2"]'); await tp.waitForTimeout(500);
await tp.screenshot({ path: OUT + "t4-groupsheet.png" });
await tp.click('[data-msg="2"]'); await tp.waitForTimeout(400); await tp.click('[data-p]'); await tp.click("#cs"); await tp.waitForTimeout(500);
await tp.click('[data-tab="control"]'); await tp.waitForTimeout(300);
await tp.screenshot({ path: OUT + "t5-control.png", fullPage: true });
await tp.click("#ck"); await tp.waitForTimeout(500);
await s1.waitForTimeout(9000);
await s1.screenshot({ path: OUT + "s12-after-bonus.png", fullPage: true });
await s2.screenshot({ path: OUT + "s13-msg.png", fullPage: true });
// ceremony
await tp.click("#cer"); await tp.waitForTimeout(300); await tp.click(".reveal"); await tp.waitForTimeout(300);
await tp.screenshot({ path: OUT + "t6-reveal.png" });
await s1.waitForTimeout(9000);
await s1.screenshot({ path: OUT + "s14-ceremony.png", fullPage: true });
await tp.click('[data-tab="map"]').catch(()=>{});
console.log("pts1", await s1.$eval(".pts", e => e.textContent));
console.log("ERRORS", JSON.stringify(errs, null, 1));
await browser.close();
