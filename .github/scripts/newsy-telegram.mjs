// Bot Telegrama „Prasówka”: nowe artykuły z zajawką i przyciskami, wydania o 7:00/12:00/17:00/19:30,
// polecenia /start /stop /teraz. Działa przy każdym odświeżeniu newsów (co ok. 10 min, bez stałego serwera).
// Token bota jest w sekrecie TELEGRAM_TOKEN. Stan (zapisani, ostatnie wydanie, offset poleceń) — telegram.json na gałęzi newsy-data.
// Użycie: TELEGRAM_TOKEN=... node newsy-telegram.mjs <push.json> <poprzedni-telegram.json> <nowy-telegram.json> <naglowki.txt>
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const [pushFile, stateIn, stateOut, digestFile] = process.argv.slice(2);
const token = (process.env.TELEGRAM_TOKEN || "").trim();
const readJson = (f, d) => { try { return f && existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : d; } catch { return d; } };
const state = Object.assign({ offset: 0, chats: [], lastDigest: "", menu: false, bot: "" }, readJson(stateIn, {}));
const save = () => { if (stateOut) writeFileSync(stateOut, JSON.stringify(state)); };
if (!token) { console.log("Brak sekretu TELEGRAM_TOKEN — bot wyłączony."); save(); process.exit(0); }

const APP = "https://kowalewskiwitek-code.github.io/Guitar-TUNER/newsy/";
const NO_READER = /(^|\.)(tvn24\.pl|wyborcza\.pl)$/;
const SLOTS = ["07:00", "12:00", "17:00", "19:30"];
const MAX = 8;
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function api(method, body) {
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify(body || {}), signal: AbortSignal.timeout(20000) });
    const j = await r.json().catch(() => ({}));
    if (!j.ok) console.log(`Telegram ${method}: ${j.error_code || r.status} ${j.description || ""}`);
    return j;
  } catch (e) { console.log(`Telegram ${method}: ${e.message}`); return {}; }
}
async function send(chat, text, buttons) {
  const j = await api("sendMessage", { chat_id: chat, text, parse_mode: "HTML", link_preview_options: { is_disabled: true },
    ...(buttons ? { reply_markup: { inline_keyboard: buttons } } : {}) });
  // Użytkownik zablokował bota albo usunął czat → wypisz.
  if (j.error_code === 403 || (j.error_code === 400 && /chat not found/i.test(j.description || ""))) state.chats = state.chats.filter(c => c !== chat);
  await sleep(350);
  return j.ok;
}
// Klikalny tytuł: link do Mini App bota (zarejestrowanej w @BotFather /newapp pod krótką nazwą APP_NAME),
// który od razu otwiera czytnik; adres artykułu w parametrze startapp (base64url, maks. 512 znaków).
const APP_NAME = "prasowka";
const titleLink = i => {
  if (!state.bot || !/^https?:/.test(i.link || "")) return "";
  const p = Buffer.from(i.link, "utf8").toString("base64url");
  return p.length <= 512 ? `https://t.me/${state.bot}/${APP_NAME}?startapp=${p}` : "";
};
const titleHtml = i => { const l = titleLink(i); return l ? `<a href="${esc(l)}">${esc(i.title)}</a>` : esc(i.title); };
const readerUrl = i => APP + "?" + new URLSearchParams({ czytaj: i.link, t: i.title, zr: i.source, d: String(i.t || "") });
function articleButtons(i) {
  let host = ""; try { host = new URL(i.link).hostname; } catch {}
  if (!/^https?:/.test(i.link || "")) return null;
  return NO_READER.test(host) ? [[{ text: "🌐 Otwórz artykuł", url: i.link }]]
    : [[{ text: "📖 Czytaj", web_app: { url: readerUrl(i) } }]]; // oryginał jest w czytniku pod „Oryginał ↗”
}
function teaser(i) {
  let d = (i.desc || "").replace(/\s+/g, " ").trim();
  if (!d || d === i.title || d.length < 20) return "";
  if (d.startsWith(i.title) && /^[.:!?–-]/.test(d.slice(i.title.length).trim())) d = d.slice(i.title.length).replace(/^[\s.:!?–-]+/, "");
  if (d.length > 300) { const cut = d.slice(0, 300); const end = cut.lastIndexOf(". "); d = end > 120 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, "") + "…"; }
  return "\n\n" + esc(d);
}
const digestText = () => {
  const raw = digestFile && existsSync(digestFile) ? readFileSync(digestFile, "utf8").trim() : "";
  if (!raw) return "";
  const [head, ...lines] = raw.split("\n");
  return `🗞 <b>${esc(head)}</b>\n\n` + lines.map(esc).join("\n");
};
const appButton = [[{ text: "📰 Otwórz Prasówkę", web_app: { url: APP } }]];
async function sendDigest(chat) { const t = digestText(); if (t) await send(chat, t, appButton); }
const HELP = "Polecenia:\n/teraz — wydanie z najnowszymi nagłówkami\n/stop — wypisz się\n/start — zapisz się ponownie\n\nPrzycisk „📖 Czytaj” otwiera artykuł w czytniku Prasówki bez reklam, wewnątrz Telegrama (stronę portalu otworzysz tam przyciskiem „Oryginał ↗”). Bot sprawdza nowości co ok. 10 minut, więc odpowiedź na polecenie może chwilę potrwać.";

// 0) Login bota (do linków Mini App w tytułach)
if (!state.bot) { const me = await api("getMe"); if (me.ok && me.result?.username) state.bot = me.result.username; }

// 1) Polecenia od ostatniego razu
const upd = await api("getUpdates", { offset: state.offset, timeout: 0, allowed_updates: ["message"] });
for (const u of upd.result || []) {
  state.offset = u.update_id + 1;
  const m = u.message; if (!m || !m.chat || m.chat.type !== "private") continue;
  const chat = m.chat.id, cmd = (m.text || "").trim().split(/\s|@/)[0].toLowerCase();
  if (cmd === "/start") {
    if (!state.chats.includes(chat)) state.chats.push(chat);
    await send(chat, "👋 <b>Prasówka</b> — zapisano!\n\nBędziesz dostawać każdy nowy artykuł z TVN24, Polsat News, OKO.press, Fundacji Batorego, Gazety.pl, Wyborczej i Onetu oraz wydania o 7:00, 12:00, 17:00 i 19:30.\n\n" + esc(HELP));
    await sendDigest(chat);
  } else if (cmd === "/stop") {
    state.chats = state.chats.filter(c => c !== chat);
    await send(chat, "Wypisano. Napisz /start, żeby wrócić.");
  } else if (cmd === "/teraz") {
    await sendDigest(chat);
  } else {
    await send(chat, esc(HELP));
  }
}

// 2) Przycisk menu czatu otwierający Prasówkę w Telegramie (raz)
if (!state.menu) {
  const j = await api("setChatMenuButton", { menu_button: { type: "web_app", text: "Prasówka", web_app: { url: APP } } });
  if (j.ok) state.menu = true;
}

// 3) Nowe artykuły
const items = readJson(pushFile, []).sort((a, b) => (a.t || 0) - (b.t || 0));
let sent = 0;
if (items.length && state.chats.length) {
  for (const chat of [...state.chats]) {
    if (items.length <= MAX) {
      for (const i of items) if (await send(chat, `<b>${esc(i.source)}</b>\n${titleHtml(i)}${teaser(i)}`, articleButtons(i))) sent++;
    } else {
      const list = items.slice(0, 25).map(i => `• <b>${esc(i.source)}</b>: ${esc(i.title)}`).join("\n");
      if (await send(chat, `📰 <b>${items.length} nowych artykułów</b>\n\n${list}`, appButton)) sent++;
    }
  }
}

// 4) Wydania o stałych porach (czas polski); wysyłane przy pierwszym odświeżeniu po danej godzinie, do 60 min.
const now = new Date();
const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Warsaw", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false })
  .formatToParts(now).map(p => [p.type, p.value]));
const hm = `${parts.hour}:${parts.minute}`, today = `${parts.year}-${parts.month}-${parts.day}`;
const toMin = s => +s.slice(0, 2) * 60 + +s.slice(3);
const slot = SLOTS.filter(s => toMin(s) <= toMin(hm) && toMin(hm) - toMin(s) < 60).pop();
let digests = 0;
if (slot && state.lastDigest !== `${today} ${slot}`) {
  state.lastDigest = `${today} ${slot}`;
  for (const chat of [...state.chats]) { await sendDigest(chat); digests++; }
}

save();
console.log(`Telegram: zapisanych ${state.chats.length}, wiadomości o artykułach ${sent}, wydań ${digests}.`);
