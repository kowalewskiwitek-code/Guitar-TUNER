// Tymczasowe: uruchamia Prasówkę z tej gałęzi (localhost) w przeglądarce z prawdziwą siecią i sprawdza ⚡ oraz czytnik.
import { chromium, devices } from "playwright";
import { spawn } from "node:child_process";
const srv = spawn("python3", ["-m", "http.server", "8000"], { cwd: "newsy", stdio: "ignore" });
await new Promise(r => setTimeout(r, 1500));
const b = await chromium.launch();
const p = await (await b.newContext({ ...devices["iPhone 15"] })).newPage();
p.on("pageerror", e => console.log("PAGEERROR", e.message));
let jina = {};
p.on("response", r => { const u = r.url(); if (u.startsWith("https://r.jina.ai/")) jina[r.status()] = (jina[r.status()] || 0) + 1; });
await p.goto("http://localhost:8000/");
for (let s = 15; s <= 75; s += 15) {
  await p.waitForTimeout(15000);
  const st = await p.evaluate(() => ({ items: document.querySelectorAll(".item").length, ready: document.querySelectorAll(".item .ready").length, readySet: readySet.size, fails: artFail.size, status: document.getElementById("status").textContent }));
  console.log("STATE", s + "s", JSON.stringify(st), "jina:", JSON.stringify(jina));
}
const readyLinks = await p.evaluate(() => [...readySet]);
console.log("READY", readyLinks.map(u => new URL(u).hostname).join(", "));
const fails = await p.evaluate(() => [...artFail.keys()]);
console.log("FAILED", fails.map(u => new URL(u).hostname).join(", "));
// otwórz pierwszy gotowy w czytniku
const idx = await p.evaluate(() => shown.findIndex(i => readySet.has(i.link)));
if (idx >= 0) {
  const t0 = Date.now(); await p.locator(".item a").nth(idx).click(); await p.waitForSelector(".art", { timeout: 5000 });
  const txt = await p.innerText(".art");
  console.log("READER", (Date.now() - t0) + "ms", txt.length + " zn.", JSON.stringify(txt.slice(0, 200)));
}
await b.close(); srv.kill();
