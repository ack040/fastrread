/* ══════════════════════════  Fast Reads  ══════════════════════════
 *
 * An RSVP reader: words are flashed one at a time in a fixed spot, so the
 * eyes never move. The engine lives here; the texts live in texts.js.
 *
 *   buildDoc()     text  →  words tagged with sentence / paragraph
 *   buildChunks()  words →  groups of 1–3 shown together
 *   beatsFor()     chunk →  how long to hold it, in multiples of 60000/wpm
 *
 * Holding times are stored as speed-independent "beats" so the whole
 * schedule survives a change of wpm mid-sentence without recomputing.
 */

const VERSION = "1.1.0";
const $ = (id) => document.getElementById(id);

/* ─────────────────────────  storage  ───────────────────────── */
/* Any localStorage call can throw (private mode, quota, blocked cookies), so
   everything goes through here and falls back to an in-memory map. */
const mem = new Map();
let storageBroken = false;
const store = {
  get(key) {
    try { const v = localStorage.getItem(key); return v != null ? v : (mem.get(key) ?? null); }
    catch { return mem.get(key) ?? null; }
  },
  set(key, value) {
    mem.set(key, value);
    try { localStorage.setItem(key, value); } catch { storageBroken = true; }
  },
  del(key) {
    mem.delete(key);
    try { localStorage.removeItem(key); } catch { /* ignore */ }
  },
};
const readJSON = (key, fallback) => {
  try { const v = store.get(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
};
const writeJSON = (key, value) => store.set(key, JSON.stringify(value));

const K_SETTINGS = "fr:settings";
const K_POS      = "fr:pos";
const K_CUSTOM   = "fr:custom";

/* ─────────────────────────  settings  ───────────────────────── */

const DEFAULTS = {
  wpm: 300,
  chunk: 1,
  size: "m",
  font: "sans",
  theme: "auto",
  pivot: true,
  punct: true,
  ease: true,
  context: "paused",   // "always" | "paused" | "never"
};
const S = Object.assign({}, DEFAULTS, readJSON(K_SETTINGS, {}));
const saveSettings = () => writeJSON(K_SETTINGS, S);

const FONT_STACKS = {
  sans:  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
  serif: 'Georgia, "Iowan Old Style", "Times New Roman", serif',
  mono:  'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
};
const SIZES = { s: "2rem", m: "2.6rem", l: "3.2rem", xl: "3.9rem" };

function applySettings() {
  const root = document.documentElement;
  root.style.setProperty("--reader-fs", SIZES[S.size] || SIZES.m);
  root.style.setProperty("--reader-ff", FONT_STACKS[S.font] || FONT_STACKS.sans);
  if (S.theme === "auto") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", S.theme);
  document.body.classList.toggle("no-pivot", !S.pivot);
  invalidateFit();
  $("lib-speed").value = S.wpm;
  $("read-speed").value = S.wpm;
  $("lib-wpm").textContent = S.wpm;
  $("read-wpm").textContent = S.wpm;
  markPresets();
}

/* ─────────────────────────  text model  ───────────────────────── */

/* Tokens that end in a full stop but do not end a sentence. */
const ABBR = new Set([
  "bijv.", "bv.", "enz.", "etc.", "dhr.", "mevr.", "mw.", "dr.", "drs.", "ir.", "ing.",
  "mr.", "prof.", "nr.", "blz.", "ca.", "jl.", "d.w.z.", "m.a.w.", "o.a.", "a.u.b.",
  "z.o.z.", "e.d.", "incl.", "excl.", "st.", "vs.", "i.e.", "e.g.", "no.", "fig.",
  "approx.", "mrs.", "jan.", "feb.", "mrt.", "apr.", "jun.", "jul.", "aug.",
  "sep.", "sept.", "okt.", "oct.", "nov.", "dec.",
  // Turkish. Nothing here may contain I or İ: JavaScript's toLowerCase is
  // locale-blind and would not fold them the way Turkish does.
  "vb.", "vd.", "bkz.", "örn.", "sf.", "yy.", "m.ö.", "m.s.", "sn.", "doç.",
  "yak.", "age.", "bkz.", "yrd.", "böl.",
]);

const CLOSERS = '["\'»”’)\\]]*';
const RE_END      = new RegExp("[.!?…]" + CLOSERS + "$");
const RE_SOFT_END = new RegExp("[:;]"   + CLOSERS + "$");
const RE_COMMA    = new RegExp("[,–—]"  + CLOSERS + "$");

function isSentenceEnd(t) {
  if (!RE_END.test(t)) return false;
  const low = t.toLowerCase();
  if (ABBR.has(low)) return false;
  if (/^\p{L}\.$/u.test(t)) return false;   // an initial, e.g. "J."
  if (/^\d+\.$/.test(t)) return false;      // "31." in a date or a list
  return true;
}

/* Split raw text into words carrying their paragraph and sentence number. */
function buildDoc(body) {
  const paras = String(body).replace(/\r/g, "").split(/\n{2,}/)
    .map((p) => p.replace(/\s+/g, " ").trim()).filter(Boolean);
  const words = [];
  let sent = 0;
  paras.forEach((p, pi) => {
    const toks = p.split(" ").filter(Boolean);
    toks.forEach((t, ti) => {
      const w = { t, p: pi, s: sent, i: words.length };
      words.push(w);
      if (ti === toks.length - 1) w.eop = true;
      if (isSentenceEnd(t) || w.eop) { w.eos = true; sent++; }
    });
  });
  return { words, paras: paras.length };
}

/* Group words into the units that get flashed together. A group never runs
   past the end of a sentence — a chunk straddling a full stop reads badly. */
function buildChunks(words, size) {
  const chunks = [];
  let cur = [];
  for (const w of words) {
    cur.push(w);
    if (cur.length >= size || w.eos) { chunks.push(cur); cur = []; }
  }
  if (cur.length) chunks.push(cur);
  return chunks;
}

/* How long to hold a chunk, in multiples of the base word time. */
function beatsFor(chunk, punct) {
  let b = chunk.length;
  let letters = 0;
  for (const w of chunk) letters += w.t.replace(/[^\p{L}\p{N}]/gu, "").length;
  const avg = letters / chunk.length;
  if (avg > 6) b *= 1 + Math.min((avg - 6) * 0.05, 0.5);
  else if (avg <= 2.5) b *= 0.9;

  if (punct) {
    const last = chunk[chunk.length - 1];
    if (last.eos && RE_END.test(last.t)) b *= 1.9;
    else if (RE_SOFT_END.test(last.t)) b *= 1.6;
    else if (RE_COMMA.test(last.t)) b *= 1.4;
    if (last.eop) b *= 1.4;
  }
  return b;
}

/* The letter the eye should land on — a little left of the middle. */
function pivotIndex(s) {
  const n = s.length;
  let k = n <= 1 ? 0 : n <= 5 ? 1 : n <= 9 ? 2 : n <= 13 ? 3 : 4;
  while (k < n - 1 && s[k] === " ") k++;   // never land on a space
  return k;
}

const countWords = (body) => (String(body).trim().match(/\S+/g) || []).length;

/* ─────────────────────────  library data  ───────────────────────── */

let customTexts = readJSON(K_CUSTOM, []);
let positions = readJSON(K_POS, {});
let filter = "all";

function allTexts() {
  const built = (window.TEXTS || []).map((t) => Object.assign({}, t, { custom: false }));
  const mine = customTexts.map((t) => Object.assign({}, t, { custom: true }));
  return built.concat(mine).map((t) => Object.assign(t, { words: t.words || countWords(t.body) }));
}
const findText = (id) => allTexts().find((t) => t.id === id);

const LANG_NAME = { nl: "Nederlands", en: "English", tr: "Türkçe", other: "Text" };
const LANG_ORDER = ["nl", "en", "tr", "other"];

function estMinutes(words) {
  const m = words / S.wpm;
  return m < 1 ? "<1 min" : Math.round(m) + " min";
}
function fmtTime(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60);
  return m + ":" + String(sec % 60).padStart(2, "0");
}

/* ─────────────────────────  screens  ───────────────────────── */

const screens = {
  library: $("screen-library"),
  reader: $("screen-reader"),
  done: $("screen-done"),
  fulltext: $("screen-fulltext"),
  add: $("screen-add"),
  settings: $("screen-settings"),
};
let current = "library";

/* mode: "push" for drilling down, "replace" to swap the current screen out,
   "none" when the browser already moved us (popstate). */
function show(name, mode = "push") {
  if (current === "reader" && name !== "reader") pause();
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[name].classList.add("active");
  current = name;
  window.scrollTo(0, 0);
  const focusable = screens[name].querySelector("[data-focus]");
  if (focusable) focusable.focus({ preventScroll: true });
  try {
    const depth = (history.state && history.state.d) || 0;
    if (mode === "push") history.pushState({ screen: name, d: depth + 1 }, "");
    else if (mode === "replace") history.replaceState({ screen: name, d: depth }, "");
  } catch { /* history unavailable — navigation still works via the buttons */ }
}

/* One back step, whether it came from the on-screen ← or the device button. */
function goBack() {
  pause();
  if ((history.state && history.state.d) > 0) history.back();
  else { show("library", "replace"); renderLibrary(); }
}

window.addEventListener("popstate", (e) => {
  const name = (e.state && e.state.screen) || "library";
  show(screens[name] ? name : "library", "none");
  if (current === "library") renderLibrary();
});

let snackTimer = null;
function snack(msg, actionLabel, onAction) {
  const bar = $("snackbar"), btn = $("snackbar-action");
  $("snackbar-msg").textContent = msg;
  bar.classList.remove("gone");
  btn.classList.toggle("gone", !actionLabel);
  if (actionLabel) {
    btn.textContent = actionLabel;
    btn.onclick = () => { bar.classList.add("gone"); onAction && onAction(); };
  }
  clearTimeout(snackTimer);
  snackTimer = setTimeout(() => bar.classList.add("gone"), 5000);
}
const announce = (msg) => { $("sr-status").textContent = msg; };

/* ─────────────────────────  library screen  ───────────────────────── */

const PRESETS = [
  { wpm: 200, label: "200" },
  { wpm: 300, label: "300" },
  { wpm: 400, label: "400" },
  { wpm: 550, label: "550" },
];

function buildPresets() {
  const host = $("speed-presets");
  host.innerHTML = "";
  PRESETS.forEach((p) => {
    const b = document.createElement("button");
    b.className = "preset";
    b.type = "button";
    b.dataset.wpm = p.wpm;
    b.textContent = p.label;
    b.setAttribute("aria-label", p.wpm + " words per minute");
    b.onclick = () => setWpm(p.wpm);
    host.appendChild(b);
  });
}
function markPresets() {
  document.querySelectorAll(".preset").forEach((b) => {
    b.classList.toggle("on", Number(b.dataset.wpm) === S.wpm);
  });
}

function setWpm(v) {
  S.wpm = Math.max(100, Math.min(1000, Math.round(v / 25) * 25));
  saveSettings();
  $("lib-speed").value = S.wpm;
  $("read-speed").value = S.wpm;
  $("lib-wpm").textContent = S.wpm;
  $("read-wpm").textContent = S.wpm;
  markPresets();
  if (current === "library") renderLibrary();
  if (current === "reader") renderProgress();
}

function buildFilters() {
  const host = $("filters");
  host.innerHTML = "";
  const langs = new Set(allTexts().map((t) => t.lang));
  const opts = [{ id: "all", label: "All texts" }];
  LANG_ORDER.forEach((l) => {
    if (langs.has(l)) opts.push({ id: l, label: LANG_NAME[l] });
  });
  if (customTexts.length) opts.push({ id: "mine", label: "My texts" });
  if (opts.length === 2) { host.classList.add("gone"); return; }
  host.classList.remove("gone");
  opts.forEach((o) => {
    const b = document.createElement("button");
    b.className = "chip" + (filter === o.id ? " on" : "");
    b.type = "button";
    b.textContent = o.label;
    b.onclick = () => { filter = o.id; buildFilters(); renderLibrary(); };
    host.appendChild(b);
  });
}

function renderLibrary() {
  const host = $("text-list");
  host.innerHTML = "";
  const list = allTexts().filter((t) =>
    filter === "all" ? true : filter === "mine" ? t.custom : t.lang === filter);

  if (!list.length) {
    const p = document.createElement("p");
    p.className = "empty-note";
    p.textContent = "Nothing here yet. Paste a text below to get started.";
    host.appendChild(p);
  }

  let headed = false;
  list.forEach((t, idx) => {
    if (t.custom && !headed && filter !== "mine") {
      const h = document.createElement("p");
      h.className = "list-head";
      h.textContent = "My texts";
      host.appendChild(h);
      headed = true;
    }
    host.appendChild(textCard(t, idx));
  });

  const total = allTexts().reduce((n, t) => n + t.words, 0);
  $("lib-foot").textContent =
    allTexts().length + " texts · " + total.toLocaleString() + " words · v" + VERSION;
}

function textCard(t) {
  const card = document.createElement("button");
  card.className = "text-card";
  card.type = "button";
  card.onclick = () => openText(t.id);

  const title = document.createElement("p");
  title.className = "tc-title";
  title.textContent = t.title;
  card.appendChild(title);

  if (t.tag) {
    const tag = document.createElement("p");
    tag.className = "tc-tag";
    tag.textContent = t.tag;
    card.appendChild(tag);
  }

  const meta = document.createElement("div");
  meta.className = "tc-meta";
  const lang = document.createElement("span");
  lang.className = "badge badge-lang";
  lang.textContent = LANG_NAME[t.lang] || "Text";
  meta.appendChild(lang);
  if (t.level) {
    const lv = document.createElement("span");
    lv.className = "badge";
    lv.textContent = t.level;
    meta.appendChild(lv);
  }
  const pos = positions[t.id];
  if (pos && pos.d) {
    const done = document.createElement("span");
    done.className = "badge badge-done";
    done.textContent = "✓ read";
    meta.appendChild(done);
  }
  const num = document.createElement("span");
  num.className = "tc-num";
  num.textContent = t.words.toLocaleString() + " words · " + estMinutes(t.words);
  meta.appendChild(num);
  card.appendChild(meta);

  if (pos && pos.w > 0 && !pos.d) {
    const bar = document.createElement("div");
    bar.className = "tc-bar";
    const fill = document.createElement("i");
    fill.style.width = Math.min(100, (pos.w / t.words) * 100) + "%";
    bar.appendChild(fill);
    card.appendChild(bar);
    const num2 = document.createElement("span");
    num2.className = "tc-num";
    num2.textContent = "Resumes at " + Math.round((pos.w / t.words) * 100) + "%";
    meta.appendChild(num2);
  }

  if (t.custom) {
    const del = document.createElement("button");
    del.className = "tc-del";
    del.type = "button";
    del.textContent = "🗑";
    del.setAttribute("aria-label", "Delete " + t.title);
    del.onclick = (e) => { e.stopPropagation(); deleteCustom(t.id); };
    card.appendChild(del);
  }
  return card;
}

function deleteCustom(id) {
  const idx = customTexts.findIndex((t) => t.id === id);
  if (idx < 0) return;
  const removed = customTexts[idx];
  customTexts.splice(idx, 1);
  writeJSON(K_CUSTOM, customTexts);
  buildFilters();
  renderLibrary();
  snack("Deleted “" + removed.title + "”", "Undo", () => {
    customTexts.splice(idx, 0, removed);
    writeJSON(K_CUSTOM, customTexts);
    buildFilters();
    renderLibrary();
  });
}

/* ─────────────────────────  the reader  ───────────────────────── */

const R = {
  text: null,
  words: [],
  chunks: [],
  chunkOf: [],      // word index → chunk index
  beats: [],
  prefix: [],       // beats elapsed before chunk k
  totalBeats: 0,
  i: 0,             // current chunk
  playing: false,
  timer: null,
  playStart: 0,
  due: 0,           // absolute time the current word is meant to end
  readMs: 0,
  shown: 0,
  eased: 99,
};

let wakeLock = null;
async function keepAwake(on) {
  try {
    if (on && "wakeLock" in navigator && !wakeLock) {
      wakeLock = await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release", () => { wakeLock = null; });
    } else if (!on && wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch { /* not supported, or denied — reading still works */ }
}

function prepare(text) {
  const doc = buildDoc(text.body);
  R.text = text;
  R.words = doc.words;
  R.chunks = buildChunks(R.words, S.chunk);
  R.chunkOf = new Array(R.words.length);
  R.chunks.forEach((c, k) => c.forEach((w) => { R.chunkOf[w.i] = k; }));
  R.beats = R.chunks.map((c) => beatsFor(c, S.punct));
  R.prefix = new Array(R.chunks.length);
  let acc = 0;
  for (let k = 0; k < R.chunks.length; k++) { R.prefix[k] = acc; acc += R.beats[k]; }
  R.totalBeats = acc;
  /* Pauses are paid for out of the budget rather than added on top, so a text
     set to 400 wpm really does average 400 — the pauses only redistribute the
     time towards the ends of sentences. */
  R.scale = R.words.length / (acc || 1);
  R.readMs = 0;
  R.shown = 0;
}

/* Milliseconds per beat at the current speed. */
const beatMs = () => (60000 / S.wpm) * R.scale;

function openText(id) {
  const t = findText(id);
  if (!t) return;
  prepare(t);
  const pos = positions[id];
  const startWord = pos && !pos.d ? Math.min(pos.w || 0, R.words.length - 1) : 0;
  R.i = R.chunkOf[startWord] || 0;
  $("reader-title").textContent = t.title;
  $("stage-hint").textContent = R.i > 0 ? "Tap to continue" : "Tap to start";
  $("stage-hint").classList.remove("gone");
  // Replacing when already reading keeps one reader entry in the history, so
  // "back" always returns to the library rather than to the previous text.
  show("reader", current === "reader" ? "replace" : "push");
  // The row has to be on screen before its width can be measured.
  renderChunk();
  renderProgress();
}

/* The pivot has to stay dead centre, so the row needs room for twice its
   longer side. Anything wider than the stage is scaled down rather than
   clipped — measured on a canvas, which does not touch layout. */
const measurer = document.createElement("canvas").getContext("2d");
let rowFont = "", rowWidth = 0, rowScale = "";

/* getComputedStyle and clientWidth both force a style recalc, which is too
   expensive to repeat 16 times a second. They only change when the font
   settings or the window do. */
function invalidateFit() { rowFont = ""; rowWidth = 0; }
window.addEventListener("resize", invalidateFit);

function fitRow(pre, orp, post) {
  const row = $("word-row");
  if (!rowWidth) {
    rowWidth = row.clientWidth;
    if (!rowWidth) return;                    // screen still hidden
    const cs = getComputedStyle(row);
    rowFont = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
  }
  measurer.font = rowFont;
  const need = 2 * Math.max(measurer.measureText(pre).width, measurer.measureText(post).width)
             + measurer.measureText(orp).width;
  const want = need > rowWidth ? "scale(" + (rowWidth / need).toFixed(3) + ")" : "";
  if (want !== rowScale) { row.style.transform = want; rowScale = want; }
}

function renderChunk() {
  const chunk = R.chunks[R.i];
  if (!chunk) return;
  const s = chunk.map((w) => w.t).join(" ");
  const k = pivotIndex(s);
  const pre = s.slice(0, k), orp = s[k] || "", post = s.slice(k + 1);
  $("w-pre").textContent = pre;
  $("w-orp").textContent = orp;
  $("w-post").textContent = post;
  fitRow(pre, orp, post);
  renderContext();
}

function renderContext() {
  const line = $("context-line");
  const showIt = S.context === "always" || (S.context === "paused" && !R.playing);
  const chunk = R.chunks[R.i];
  if (!showIt || !chunk) {
    if (line.firstChild) line.textContent = "";   // no needless DOM churn per word
    return;
  }
  const sent = chunk[0].s;
  const inSent = R.words.filter((w) => w.s === sent);
  const first = chunk[0].i, last = chunk[chunk.length - 1].i;

  // Long sentences get windowed around the current position.
  let list = inSent;
  if (inSent.length > 30) {
    const at = inSent.findIndex((w) => w.i === first);
    list = inSent.slice(Math.max(0, at - 12), Math.max(0, at - 12) + 26);
  }
  line.innerHTML = "";
  list.forEach((w, n) => {
    if (n) line.appendChild(document.createTextNode(" "));
    if (w.i >= first && w.i <= last) {
      const b = document.createElement("b");
      b.textContent = w.t;
      line.appendChild(b);
    } else {
      line.appendChild(document.createTextNode(w.t));
    }
  });
}

function renderProgress() {
  const chunk = R.chunks[R.i];
  if (!chunk) return;
  const doneWords = chunk[chunk.length - 1].i + 1;
  const pct = (doneWords / R.words.length) * 100;
  $("progress-fill").style.width = pct + "%";
  $("reader-pos").textContent = doneWords + " / " + R.words.length + " words";
  const msLeft = (R.totalBeats - R.prefix[R.i]) * beatMs();
  $("reader-left").textContent = fmtTime(msLeft / 1000) + " left";
}

function tick() {
  renderChunk();
  renderProgress();
  R.shown += R.chunks[R.i].length;

  let ms = R.beats[R.i] * beatMs();
  if (S.ease && R.eased < 4) { ms *= 1 + 0.5 * (1 - R.eased / 4); R.eased++; }

  /* Schedule against an absolute clock, not a relative delay: a callback that
     fires a few milliseconds late shortens the next wait instead of pushing
     every remaining word back. Without this the text runs slow at high speeds,
     where the per-word interval is close to the timer's own overhead. */
  const now = performance.now();
  if (now - R.due > 500) R.due = now;      // fell badly behind — start fresh
  R.due += ms;
  R.timer = setTimeout(() => {
    if (R.i + 1 >= R.chunks.length) { finish(); return; }
    R.i++;
    tick();
  }, Math.max(0, R.due - now));
}

function play() {
  if (R.playing || !R.chunks.length) return;
  R.playing = true;
  R.eased = S.ease ? 0 : 99;
  R.playStart = R.due = performance.now();
  $("play-icon").textContent = "❚❚";
  $("btn-play").classList.add("playing");
  $("btn-play").setAttribute("aria-label", "Pause");
  $("stage-hint").classList.add("gone");
  renderContext();
  keepAwake(true);
  tick();
}

function pause() {
  if (!R.playing) return;
  R.playing = false;
  clearTimeout(R.timer);
  R.timer = null;
  R.readMs += performance.now() - R.playStart;
  $("play-icon").textContent = "▶";
  $("btn-play").classList.remove("playing");
  $("btn-play").setAttribute("aria-label", "Play");
  $("stage-hint").textContent = "Tap to continue";
  $("stage-hint").classList.remove("gone");
  renderContext();
  keepAwake(false);
  savePosition();
}

const toggle = () => (R.playing ? pause() : play());

function savePosition(done) {
  if (!R.text) return;
  const chunk = R.chunks[R.i];
  const w = done ? 0 : (chunk ? chunk[0].i : 0);
  positions[R.text.id] = { w, d: done ? 1 : 0 };
  writeJSON(K_POS, positions);
}

function goTo(chunkIdx, keepPlaying) {
  R.i = Math.max(0, Math.min(R.chunks.length - 1, chunkIdx));
  if (R.playing && !keepPlaying) {
    clearTimeout(R.timer);
    R.eased = S.ease ? 1 : 99;
    R.due = performance.now();
    tick();
  } else {
    renderChunk();
    renderProgress();
  }
}

function step(dir) {
  const wasPlaying = R.playing;
  if (wasPlaying) { clearTimeout(R.timer); }
  R.i = Math.max(0, Math.min(R.chunks.length - 1, R.i + dir));
  if (wasPlaying) { R.eased = 99; R.due = performance.now(); tick(); }
  else { renderChunk(); renderProgress(); }
}

function jumpSentence(dir) {
  const cur = R.chunks[R.i];
  if (!cur) return;
  const s = cur[0].s;
  let target;
  if (dir > 0) {
    target = R.chunks.length - 1;
    for (let k = R.i + 1; k < R.chunks.length; k++) {
      if (R.chunks[k][0].s > s) { target = k; break; }
    }
  } else {
    let start = R.i;
    while (start > 0 && R.chunks[start - 1][0].s === s) start--;
    if (start < R.i) target = start;            // rewind to the start of this sentence
    else if (start === 0) target = 0;
    else {
      let prev = start - 1;
      const ps = R.chunks[prev][0].s;
      while (prev > 0 && R.chunks[prev - 1][0].s === ps) prev--;
      target = prev;
    }
  }
  const wasPlaying = R.playing;
  if (wasPlaying) clearTimeout(R.timer);
  R.i = target;
  if (wasPlaying) { R.eased = S.ease ? 2 : 99; R.due = performance.now(); tick(); }
  else { renderChunk(); renderProgress(); }
}

function finish() {
  if (R.playing) R.readMs += performance.now() - R.playStart;
  R.playing = false;
  clearTimeout(R.timer);
  R.timer = null;
  $("play-icon").textContent = "▶";
  $("btn-play").classList.remove("playing");
  keepAwake(false);
  savePosition(true);
  renderLibrary();

  const mins = R.readMs / 60000;
  const wpm = mins > 0.02 ? Math.round(R.shown / mins) : S.wpm;
  $("done-title").textContent = "Finished";
  $("done-text").textContent = "“" + R.text.title + "”";
  $("done-stats").innerHTML = "";
  [
    [R.shown.toLocaleString(), "words"],
    [fmtTime(R.readMs / 1000), "time"],
    [wpm.toLocaleString(), "avg wpm"],
  ].forEach(([num, lbl]) => {
    const d = document.createElement("div");
    d.className = "stat";
    const n = document.createElement("p");
    n.className = "stat-num";
    n.textContent = num;
    const l = document.createElement("p");
    l.className = "stat-lbl";
    l.textContent = lbl;
    d.appendChild(n); d.appendChild(l);
    $("done-stats").appendChild(d);
  });

  const NORMAL = 250;   // a comfortable ordinary reading pace
  const saved = (R.shown / NORMAL - R.shown / Math.max(wpm, 1)) * 60;
  $("done-compare").textContent =
    R.shown < 25
      ? "Too short a stretch for the numbers to mean much — they settle down over a longer read."
      : wpm > NORMAL + 15
        ? "At an ordinary " + NORMAL + " wpm the same words would have taken about " +
          fmtTime(R.shown / NORMAL * 60) + ", so this saved you roughly " + fmtTime(saved) + "."
        : "That is about the pace of comfortable ordinary reading. Try nudging the speed up by 25 next time.";
  show("done", "replace");   // so "back" from here lands on the library, not mid-text
}

/* ─────────────────────────  full text view  ───────────────────────── */

let fullTextFrom = "reader";

function openFullText() {
  if (!R.text) return;
  fullTextFrom = current;
  $("fulltext-title").textContent = R.text.title;
  const host = $("fulltext-body");
  host.innerHTML = "";
  const chunk = R.chunks[R.i];
  const at = chunk ? chunk[0].i : 0;

  let para = null, lastP = -1;
  R.words.forEach((w) => {
    if (w.p !== lastP) {
      para = document.createElement("p");
      host.appendChild(para);
      lastP = w.p;
    } else {
      para.appendChild(document.createTextNode(" "));
    }
    const el = document.createElement("w");
    el.textContent = w.t;
    el.dataset.i = w.i;
    if (w.i < at) el.className = "read";
    else if (w.i === at) el.className = "now";
    para.appendChild(el);
  });

  host.onclick = (e) => {
    const el = e.target.closest("w");
    if (!el) return;
    goTo(R.chunkOf[Number(el.dataset.i)] || 0);
    $("stage-hint").textContent = "Tap to start";
    $("stage-hint").classList.remove("gone");
    // Popping back to the reader we came from keeps one reader entry in the
    // history; arriving from the finish screen there is none to pop back to.
    if (fullTextFrom === "reader") history.back();
    else show("reader", "replace");
  };
  show("fulltext");
  const now = host.querySelector("w.now");
  if (now) now.scrollIntoView({ block: "center" });
}

/* ─────────────────────────  add your own text  ───────────────────────── */

function refreshAddState() {
  const words = countWords($("add-body").value);
  $("add-count").textContent = words
    ? words.toLocaleString() + " words · about " + estMinutes(words) + " at " + S.wpm + " wpm"
    : "0 words";
  $("btn-add-save").disabled = words < 5;
}

function saveCustom() {
  const body = $("add-body").value.trim();
  if (countWords(body) < 5) return;
  const title = ($("add-title").value.trim() || body.split(/\s+/).slice(0, 6).join(" ") + "…").slice(0, 80);
  const text = {
    id: "my-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6),
    title,
    lang: $("add-lang").value,
    level: "Yours",
    tag: "",
    body,
  };
  customTexts.push(text);
  try {
    writeJSON(K_CUSTOM, customTexts);
  } catch {
    customTexts.pop();
    snack("That text is too big to save on this device.");
    return;
  }
  if (storageBroken) snack("Saved for now — this browser is blocking storage, so it won't survive a reload.");
  $("add-title").value = "";
  $("add-body").value = "";
  refreshAddState();
  filter = "all";
  buildFilters();
  renderLibrary();
  show("library");
  snack("Added “" + text.title + "”");
}

/* ─────────────────────────  settings screen  ───────────────────────── */

const SEGMENTS = [
  { host: "opt-chunk",   key: "chunk",   opts: [[1, "1"], [2, "2"], [3, "3"]], num: true },
  { host: "opt-context", key: "context", opts: [["always", "Always"], ["paused", "When paused"], ["never", "Off"]] },
  { host: "opt-size",    key: "size",    opts: [["s", "S"], ["m", "M"], ["l", "L"], ["xl", "XL"]] },
  { host: "opt-font",    key: "font",    opts: [["sans", "Sans"], ["serif", "Serif"], ["mono", "Mono"]] },
  { host: "opt-theme",   key: "theme",   opts: [["auto", "Auto"], ["light", "Light"], ["dark", "Dark"]] },
];

function buildSegments() {
  SEGMENTS.forEach((seg) => {
    const host = $(seg.host);
    host.innerHTML = "";
    seg.opts.forEach(([value, label]) => {
      const b = document.createElement("button");
      b.className = "seg-btn";
      b.type = "button";
      b.textContent = label;
      b.dataset.value = value;
      b.onclick = () => {
        S[seg.key] = seg.num ? Number(value) : value;
        saveSettings();
        applySettings();
        markSegments();
        if (seg.key === "chunk" || seg.key === "punct") reprepare();
        if (seg.key === "context") renderContext();
      };
      host.appendChild(b);
    });
  });
  markSegments();
}
function markSegments() {
  SEGMENTS.forEach((seg) => {
    $(seg.host).querySelectorAll(".seg-btn").forEach((b) => {
      const v = seg.num ? Number(b.dataset.value) : b.dataset.value;
      b.classList.toggle("on", v === S[seg.key]);
    });
  });
}

/* Chunk size or punctuation changed — rebuild the schedule but stay put. */
function reprepare() {
  if (!R.text) return;
  const chunk = R.chunks[R.i];
  const at = chunk ? chunk[0].i : 0;
  const wasPlaying = R.playing;
  if (wasPlaying) pause();
  const keepMs = R.readMs, keepShown = R.shown;
  prepare(R.text);
  R.readMs = keepMs;
  R.shown = keepShown;
  R.i = R.chunkOf[at] || 0;
  renderChunk();
  renderProgress();
  if (wasPlaying) play();
}

function bindSwitch(id, key, after) {
  const el = $(id);
  el.checked = !!S[key];
  el.onchange = () => {
    S[key] = el.checked;
    saveSettings();
    applySettings();
    after && after();
  };
}

/* ─────────────────────────  input  ───────────────────────── */

function bindControls() {
  $("lib-speed").oninput = (e) => setWpm(Number(e.target.value));
  $("read-speed").oninput = (e) => setWpm(Number(e.target.value));
  $("btn-slower").onclick = () => setWpm(S.wpm - 25);
  $("btn-faster").onclick = () => setWpm(S.wpm + 25);

  $("btn-play").onclick = toggle;
  $("stage").onclick = toggle;
  $("btn-prev-word").onclick = () => step(-1);
  $("btn-next-word").onclick = () => step(1);
  $("btn-prev-sent").onclick = () => jumpSentence(-1);
  $("btn-next-sent").onclick = () => jumpSentence(1);
  $("btn-fulltext").onclick = openFullText;
  $("btn-reader-back").onclick = goBack;
  $("btn-fulltext-back").onclick = goBack;

  $("btn-done-again").onclick = () => {
    R.i = 0; R.readMs = 0; R.shown = 0;
    renderChunk(); renderProgress();
    $("stage-hint").textContent = "Tap to start";
    $("stage-hint").classList.remove("gone");
    show("reader", "replace");
  };
  $("btn-done-text").onclick = openFullText;
  $("btn-done-home").onclick = goBack;

  $("btn-add-text").onclick = () => { refreshAddState(); show("add"); };
  $("btn-add-back").onclick = goBack;
  $("add-body").oninput = refreshAddState;
  $("btn-add-save").onclick = saveCustom;

  $("btn-settings").onclick = () => show("settings");
  $("btn-settings-back").onclick = goBack;
  $("btn-reset-progress").onclick = () => {
    const old = positions;
    positions = {};
    writeJSON(K_POS, positions);
    renderLibrary();
    snack("Reading positions cleared", "Undo", () => {
      positions = old;
      writeJSON(K_POS, positions);
      renderLibrary();
    });
  };

  bindSwitch("opt-pivot", "pivot");
  bindSwitch("opt-punct", "punct", reprepare);
  bindSwitch("opt-ease", "ease");

  // Swipe across the stage: left/right skips a sentence.
  let sx = 0, sy = 0, moved = false;
  const stage = $("stage");
  stage.addEventListener("touchstart", (e) => {
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; moved = false;
  }, { passive: true });
  stage.addEventListener("touchmove", (e) => {
    if (Math.abs(e.touches[0].clientX - sx) > 40) moved = true;
  }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (!moved) return;            // a plain tap — let the click handler play/pause
    e.preventDefault();            // a drag is never a play/pause
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) jumpSentence(dx < 0 ? 1 : -1);
  });

  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
    if (typing && e.key !== "Escape") return;
    if (current !== "reader") {
      if (e.key === "Escape" && current !== "library") { e.preventDefault(); goBack(); }
      return;
    }
    switch (e.key) {
      case " ": case "k": case "K": e.preventDefault(); toggle(); break;
      case "ArrowLeft":  e.preventDefault(); e.shiftKey ? jumpSentence(-1) : step(-1); break;
      case "ArrowRight": e.preventDefault(); e.shiftKey ? jumpSentence(1) : step(1); break;
      case "ArrowUp":    e.preventDefault(); setWpm(S.wpm + 25); break;
      case "ArrowDown":  e.preventDefault(); setWpm(S.wpm - 25); break;
      case "r": case "R": goTo(0); break;
      case "Escape": goBack(); break;
      default: break;
    }
  });

  // Leaving the tab mid-sentence would otherwise burn through the text.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && R.playing) { pause(); }
    else if (!document.hidden && R.playing) keepAwake(true);
  });
  window.addEventListener("pagehide", () => { if (R.playing) pause(); });
}

/* ─────────────────────────  start  ───────────────────────── */

function init() {
  applySettings();
  buildPresets();
  buildSegments();
  buildFilters();
  renderLibrary();
  bindControls();
  markPresets();
  $("settings-version").textContent = "Fast Reads v" + VERSION;
  try { history.replaceState({ screen: "library", d: 0 }, ""); } catch { /* ignore */ }
  if (storageBroken) {
    snack("This browser is blocking storage — reading works, but nothing is remembered.");
  }
}

init();
