// Wysyła powiadomienia push o nowych artykułach przez ntfy.sh (aplikacja ntfy na iPhonie).
// Kanał (topic) jest w sekrecie repozytorium NTFY_TOPIC — działa jak hasło, więc nie trzymamy go w kodzie.
// Użycie: NTFY_TOPIC=... node .github/scripts/newsy-push.mjs <push.json>
import { readFileSync, existsSync } from "node:fs";

const topic = (process.env.NTFY_TOPIC || "").trim();
const file = process.argv[2];
if (!topic) { console.log("Brak sekretu NTFY_TOPIC — powiadomienia wyłączone."); process.exit(0); }
if (!file || !existsSync(file)) { console.log("Brak listy nowych artykułów."); process.exit(0); }
const items = JSON.parse(readFileSync(file, "utf8")).sort((a, b) => (a.t || 0) - (b.t || 0));
if (!items.length) { console.log("Brak nowych artykułów."); process.exit(0); }

const APP = "https://kowalewskiwitek-code.github.io/Guitar-TUNER/newsy/";
const MAX = 8; // więcej naraz → jedno zbiorcze powiadomienie zamiast serii
// Stuknięcie otwiera Prasówkę (w Safari) z artykułem od razu w czytniku bez reklam.
// TVN24 blokuje pobieranie, a Wyborcza jest płatna — dla nich link do oryginału.
const NO_READER = /(^|\.)(tvn24\.pl|wyborcza\.pl)$/;
function clickFor(i) {
  if (!/^https?:/.test(i.link || "")) return APP;
  let host = ""; try { host = new URL(i.link).hostname; } catch {}
  if (NO_READER.test(host)) return i.link;
  const q = new URLSearchParams({ czytaj: i.link, t: i.title, zr: i.source, d: String(i.t || "") });
  return APP + "#" + q.toString();
}
// Zajawka: opis z RSS (podawany przez portal), skrócony do pełnych zdań, ok. 300 znaków.
function teaser(i) {
  let d = (i.desc || "").replace(/\s+/g, " ").trim();
  if (!d || d === i.title || d.length < 20) return "";
  // Opis powtarzający tytuł jako osobne zdanie („Tytuł. Dalej…”) — tytuł usuwamy; zwykły początek zdania zostawiamy.
  if (d.startsWith(i.title) && /^[.:!?–-]/.test(d.slice(i.title.length).trim())) d = d.slice(i.title.length).replace(/^[\s.:!?–-]+/, "");
  if (d.length > 300) { const cut = d.slice(0, 300); const end = cut.lastIndexOf(". "); d = end > 120 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, "") + "…"; }
  return "\n\n" + d;
}
const SHORTCUT = "Czytaj";
const readWindow = i => /^https?:/.test(i.link || "")
  ? `shortcuts://run-shortcut?name=${encodeURIComponent(SHORTCUT)}&input=text&text=${encodeURIComponent(i.link)}` : "";
const messages = items.length <= MAX
  // Stuknięcie uruchamia skrót iOS „Czytaj” (jedna akcja: Pokaż widok WWW z trybem Reader) —
  // artykuł otwiera się w osobnym oknie bez reklam, bez nowych kart w Safari.
  // Zapasowo po przytrzymaniu: przycisk „Safari” (czytnik Prasówki albo oryginał).
  ? items.map(i => ({ title: i.source, message: i.title + teaser(i), tags: ["newspaper"],
      ...(readWindow(i) ? { click: readWindow(i) } : {}),
      actions: [{ action: "view", label: "Safari", url: clickFor(i), clear: true }] }))
  : [{ title: `Prasówka: ${items.length} nowych artykułów`, message: items.map(i => `• ${i.source}: ${i.title}`).join("\n").slice(0, 3500), tags: ["newspaper"] }];

let sent = 0;
for (const m of messages) {
  try {
    const r = await fetch("https://ntfy.sh/", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ topic, ...m }), signal: AbortSignal.timeout(15000) });
    if (r.ok) sent++; else console.log(`ntfy odpowiedział HTTP ${r.status}`);
  } catch (e) { console.log(`ntfy: ${e.message}`); }
}
console.log(`Wysłano ${sent}/${messages.length} powiadomień (${items.length} nowych artykułów).`);
