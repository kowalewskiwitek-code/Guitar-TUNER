// Pobiera wszystkie kanały RSS z newsy/sources.js i zapisuje jeden plik feeds.json,
// który aplikacja Prasówka wczytuje jednym żądaniem (zamiast łączyć się z każdym portalem).
// Użycie: node .github/scripts/newsy-fetch.mjs <plik-wyjściowy> [poprzedni-feeds.json]
// Gdy portal chwilowo blokuje pobieranie, zostają jego ostatnie dobre newsy (do 12 godz.).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import vm from "node:vm";

const out = process.argv[2] || "feeds.json";
let prev = {};
try { if (process.argv[3] && existsSync(process.argv[3])) prev = JSON.parse(readFileSync(process.argv[3], "utf8")).feeds || {}; } catch {}
const ctx = {}; vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("../../newsy/sources.js", import.meta.url), "utf8"), ctx);
const urls = [...new Set([...ctx.CATALOG.filter(c => c.type === "rss").map(c => c.url),
  ...ctx.DEFAULT_SOURCES.filter(s => /^https?:/.test(s))])];

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", ndash: "–", mdash: "—",
  bdquo: "„", rdquo: "”", ldquo: "“", lsquo: "‘", rsquo: "’", laquo: "«", raquo: "»", oacute: "ó", Oacute: "Ó" };
const decodeEnt = s => s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) =>
  e[0] === "#" ? String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1)) : (ENT[e] ?? m));
const cdata = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
const text = s => decodeEnt(cdata(s || "")).replace(/<[^>]*>/g, " ").replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, m => decodeEnt(m)).replace(/\s+/g, " ").trim();
function tag(block, names) {
  for (const n of names) {
    const m = block.match(new RegExp(`<(?:[\\w-]+:)?${n}(?:\\s[^>]*)?>([\\s\\S]*?)</(?:[\\w-]+:)?${n}>`, "i"));
    if (m && m[1].trim()) return m[1];
  }
  return "";
}
const attr = (block, re) => (block.match(re) || [])[1] || "";

function parse(xml) {
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>|<entry[\s>][\s\S]*?<\/entry>/gi) || [];
  return blocks.slice(0, 20).map(b => {
    const title = text(tag(b, ["title"]));
    let link = attr(b, /<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)/i) || attr(b, /<link[^>]*href=["']([^"']+)/i)
      || text(tag(b, ["link"])) || text(tag(b, ["guid", "id"]));
    const t = Date.parse(text(tag(b, ["pubDate", "published", "updated", "date"]))) || 0;
    const rawDesc = decodeEnt(cdata(tag(b, ["description", "summary", "encoded", "content"])));
    const img = attr(b, /<enclosure[^>]*url=["']([^"']+)["'][^>]*type=["']image/i) || attr(b, /<enclosure[^>]*type=["']image[^"']*["'][^>]*url=["']([^"']+)/i)
      || attr(b, /<media:(?:thumbnail|content)[^>]*url=["']([^"']+)/i) || attr(rawDesc, /<img[^>]*src=["']([^"']+)/i);
    const desc = text(rawDesc).slice(0, 240);
    return { title, link: decodeEnt(link.trim()), t, desc, img: /^https?:/.test(img) ? decodeEnt(img) : "" };
  }).filter(i => i.title);
}

async function get(url) {
  const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 20000);
  try {
    const r = await fetch(url, { signal: ctl.signal, redirect: "follow",
      headers: { "user-agent": "Mozilla/5.0 (compatible; PrasowkaBot/1.0; RSS reader)", accept: "application/rss+xml, application/atom+xml, application/xml, text/xml, */*" } });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const buf = Buffer.from(await r.arrayBuffer());
    const head = buf.subarray(0, 300).toString("latin1");
    const enc = (head.match(/encoding=["']([\w-]+)["']/i) || [])[1] || ((r.headers.get("content-type") || "").match(/charset=([\w-]+)/i) || [])[1] || "utf-8";
    let xml; try { xml = new TextDecoder(enc.toLowerCase()).decode(buf); } catch { xml = buf.toString("utf8"); }
    if (!/<(rss|feed|rdf:RDF|channel)[\s>]/i.test(xml)) throw new Error("to nie jest kanał RSS");
    const items = parse(xml);
    if (!items.length) throw new Error("pusty kanał");
    return { ok: true, at: Date.now(), items };
  } catch (e) { return { ok: false, err: e.name === "AbortError" ? "przekroczony czas" : String(e.message || e) }; }
  finally { clearTimeout(tm); }
}

const feeds = {};
const queue = urls.slice();
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) { const u = queue.shift(); feeds[u] = await get(u); } }));
for (const [u, f] of Object.entries(feeds)) {
  const p = prev[u];
  if (!f.ok && p && p.ok && p.at && Date.now() - p.at < 12 * 3600e3) feeds[u] = { ...p, stale: f.err };
}
writeFileSync(out, JSON.stringify({ generatedAt: Date.now(), feeds }));

// Gotowe nagłówki dla najprostszego skrótu iOS (pobierz plik → pokaż powiadomienie → mów tekst).
const nameOf = u => (ctx.CATALOG.find(c => c.type === "rss" && c.url === u) || {}).name || new URL(u).hostname;
const when = new Intl.DateTimeFormat("pl-PL", { timeZone: "Europe/Warsaw", hour: "2-digit", minute: "2-digit" }).format(new Date());
const seenT = new Set(), lines = [];
for (const u of ctx.DEFAULT_SOURCES.filter(s => /^https?:/.test(s))) {
  const f = feeds[u]; if (!f || !f.ok) continue;
  const src = nameOf(u).replace(/ · (Najnowsze|Wszystkie|Wiadomości z kraju|Wiadomości)$/, "");
  const top = [...f.items].sort((a, b) => b.t - a.t).filter(i => !seenT.has(i.title)).slice(0, 2);
  for (const i of top) { seenT.add(i.title); lines.push(`• ${src}: ${i.title}`); }
}
writeFileSync(out.replace(/feeds\.json$/, "naglowki.txt"), `Prasówka ${when}\n${lines.join("\n")}\n`);
// Nowe artykuły do powiadomień push: te z PUSH_SOURCES, których nie było w poprzednim feeds.json.
// Bez poprzedniego pliku (pierwsze uruchomienie, nowe źródło) nic nie wysyłamy, żeby nie zasypać telefonu.
const pushOut = process.env.PUSH_OUT;
if (pushOut) {
  const fresh = [];
  for (const u of ctx.PUSH_SOURCES || []) {
    const f = feeds[u], p = prev[u];
    if (!f || !f.ok || f.stale || !p || !p.items) continue;
    const known = new Set(p.items.map(i => i.link || i.title));
    for (const i of f.items) {
      if (known.has(i.link || i.title)) continue;
      if (i.t && Date.now() - i.t > 12 * 3600e3) continue;
      fresh.push({ source: nameOf(u), title: i.title, link: i.link, t: i.t, desc: i.desc || "" });
    }
  }
  writeFileSync(pushOut, JSON.stringify(fresh));
  console.log(`Nowe artykuły do powiadomień: ${fresh.length}`);
}
const bad = Object.entries(feeds).filter(([, f]) => !f.ok || f.stale);
console.log(`OK ${urls.length - bad.length}/${urls.length}`);
for (const [u, f] of bad) console.log(f.stale ? `  ~ ${u} — ${f.stale} (zostają newsy z ${new Date(f.at).toISOString()})` : `  ✗ ${u} — ${f.err}`);
