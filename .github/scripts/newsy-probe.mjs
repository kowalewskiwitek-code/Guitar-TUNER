// Tymczasowe: otwiera opublikowaną Prasówkę w przeglądarce i raportuje, czy artykuły są przygotowywane w tle (⚡).
import { chromium, devices } from "playwright";
const b = await chromium.launch();
const ctx = await b.newContext({ ...devices["iPhone 15"] });
const p = await ctx.newPage();
p.on("console", m => console.log("CONSOLE", m.type(), m.text().slice(0, 200)));
p.on("pageerror", e => console.log("PAGEERROR", e.message));
p.on("requestfailed", r => { if (!/google|fonts/.test(r.url())) console.log("REQFAIL", r.failure()?.errorText, r.url().slice(0, 140)); });
p.on("response", r => { const u = r.url(); if (/cors\.lol|allorigins|readability|raw\.githubusercontent/.test(u)) console.log("RESP", r.status(), u.slice(0, 140)); });
await p.goto("https://kowalewskiwitek-code.github.io/Guitar-TUNER/newsy/?probe=" + Date.now(), { waitUntil: "load" });
for (let s = 10; s <= 60; s += 10) {
  await p.waitForTimeout(10000);
  const st = await p.evaluate(() => ({ items: document.querySelectorAll(".item").length, ready: document.querySelectorAll(".item .ready").length,
    readySet: typeof readySet !== "undefined" ? readySet.size : "brak", fails: typeof artFail !== "undefined" ? artFail.size : "brak",
    status: document.getElementById("status").textContent, reader: S.reader, canCache: typeof canCache !== "undefined" ? canCache : "brak", route: S.route }));
  console.log("STATE", s + "s", JSON.stringify(st));
}
await b.close();
