// Tymczasowe: sprawdza, czy prawdziwe artykuły dają się pobrać (bezpośrednio i przez pośredniki) i odczytać czytnikiem.
import { JSDOM } from "jsdom";
import { Readability } from "@mozilla/readability";
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const PROX = { direct: u => u, allorigins: u => "https://api.allorigins.win/raw?url=" + encodeURIComponent(u), corsproxy: u => "https://corsproxy.io/?url=" + encodeURIComponent(u), codetabs: u => "https://api.codetabs.com/v1/proxy?quest=" + encodeURIComponent(u) };
async function get(u, origin) {
  const t0 = Date.now();
  try { const r = await fetch(u, { headers: { "user-agent": UA, ...(origin ? { origin } : {}) }, redirect: "follow", signal: AbortSignal.timeout(15000) });
    const t = await r.text(); return { s: r.status, n: t.length, ms: Date.now() - t0, t, acao: r.headers.get("access-control-allow-origin") }; }
  catch (e) { return { s: "ERR " + (e.cause?.code || e.name), n: 0, ms: Date.now() - t0, t: "" }; }
}
function extract(html, url) {
  try { const dom = new JSDOM(html, { url }); const a = new Readability(dom.window.document, { charThreshold: 300 }).parse();
    const txt = (a?.textContent || "").replace(/\s+/g, " ").trim(); return `${txt.length} zn. „${txt.slice(0, 90)}…”`; } catch (e) { return "błąd " + e.message; }
}
const feeds = (await (await fetch("https://raw.githubusercontent.com/kowalewskiwitek-code/Guitar-TUNER/newsy-data/feeds.json")).json()).feeds;
for (const [feed, f] of Object.entries(feeds)) {
  if (!f.ok) continue;
  for (const it of f.items.slice(0, 2)) {
    const d = await get(it.link);
    console.log(`\nART ${new URL(feed).hostname} ${it.link}\n  direct: [${d.s}] ${d.n}B ${d.ms}ms CORS=${d.acao || "-"} → ${d.n ? extract(d.t, it.link) : ""}`);
  }
  const link = f.items[0].link;
  for (const [name, fn] of Object.entries(PROX)) {
    if (name === "direct") continue;
    const d = await get(fn(link), "https://kowalewskiwitek-code.github.io");
    console.log(`  ${name}: [${d.s}] ${d.n}B ${d.ms}ms CORS=${d.acao || "-"} ${d.n < 300 ? JSON.stringify(d.t.slice(0, 160)) : ""}`);
  }
}
