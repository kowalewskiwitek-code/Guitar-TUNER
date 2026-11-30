// Tymczasowe: testuje drogi pobierania artykułów z wnętrza przeglądarki na adresie Prasówki (prawdziwe zasady CORS).
import { chromium, devices } from "playwright";
const b = await chromium.launch();
const p = await (await b.newContext({ ...devices["iPhone 15"] })).newPage();
p.on("console", m => { if (m.type() === "error" && /CORS/.test(m.text())) console.log("CORSMSG", m.text().replace(/'https:[^']*'/, "URL").slice(0, 400)); });
await p.goto("https://kowalewskiwitek-code.github.io/Guitar-TUNER/newsy/?probe=" + Date.now());
await p.waitForTimeout(3000);
const feeds = await (await fetch("https://raw.githubusercontent.com/kowalewskiwitek-code/Guitar-TUNER/newsy-data/feeds.json")).json();
const links = ["https://oko.press/feed", "https://www.polsatnews.pl/rss/wszystkie.xml", "https://wiadomosci.onet.pl/kraj.feed", "https://tvn24.pl/najnowsze.xml", "https://wiadomosci.gazeta.pl/pub/rss/wiadomosci.xml"].map(f => feeds.feeds[f]?.items?.[0]?.link).filter(Boolean);
const routes = {
  "cors.lol": "https://api.cors.lol/?url=",
  "jina": "https://r.jina.ai/",
  "jina-enc": "J",
  "allorigins-get": "https://api.allorigins.win/get?url=",
  "codetabs": "https://api.codetabs.com/v1/proxy/?quest=",
  "corsproxy.io": "https://corsproxy.io/?url=",
};
for (const [name, pre] of Object.entries(routes)) {
  const res = await p.evaluate(async ({ links, pre, name }) => {
    const out = [];
    for (const l of links) {
      const url = name === "jina" ? pre + l : name === "jina-enc" ? "https://r.jina.ai/" + l : pre + encodeURIComponent(l);
      const t0 = performance.now();
      try {
        const r = await fetch(url, { signal: AbortSignal.timeout(12000), headers: name === "jina-enc" ? { "x-return-format": "html" } : {} });
        const t = await r.text(); out.push(`${r.status}/${Math.round(t.length / 1024)}k/${Math.round(performance.now() - t0)}ms`);
      } catch (e) { out.push(`ERR ${e.name}/${Math.round(performance.now() - t0)}ms`); }
    }
    return out.join(" | ");
  }, { links, pre, name });
  console.log(`ROUTE ${name}: ${res}`);
}
// nagłówki odpowiedzi cors.lol widziane spoza przeglądarki
const r = await fetch("https://api.cors.lol/?url=" + encodeURIComponent(links[0]), { headers: { origin: "https://kowalewskiwitek-code.github.io" } });
console.log("CORSLOL-HEADERS", JSON.stringify([...r.headers].filter(([k]) => /access-control|vary|content-type/.test(k))));
await b.close();
