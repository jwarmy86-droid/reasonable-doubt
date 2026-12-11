// [savecode] W27-A Save code: export and import of the player's OWN progress as a short text code (or a small file).
// LOCAL ONLY: no network, no account, nothing is uploaded. The code holds results, modes, seen intros, records and
// preference settings. It NEVER holds notes text, pins, resume snapshots or anything the player typed, and it NEVER
// holds the 18+ confirmation (rd_ageok_v1): a loaded code cannot skip the age gate.
// Format: "LM1." + base64url(compact JSON) + "." + 8 hex checksum (FNV-1a of the body). Pure helpers unit test in
// test/savecode.test.js; the dialog HTML and click handler at the bottom are used by small hooks in src/main.js.
import { PROGRESS_KEY, parseProgress, parseModes, parseIntroSeen, parseSteady, parseRecords, validateProgress, validateModes, validateIntroSeen, validateSteady, validateRecords, serializeProgress } from "./progress.js";
import { SIZE_KEY, SPACING_KEY, READALOUD_KEY, SIZES } from "./textsize.js";
import { SPEED_KEY, SPEEDS } from "./textspeed.js";
import { DETAIL_KEY, TOPICS_KEY, LEVELS } from "./detail.js";
import { STEADY_KEY } from "./steady.js";
import { STORAGE_KEY as SOUND_KEY, VOLUME_KEY, CAPTIONS_KEY, VOLUME_STEPS } from "./audio.js";
import { MOTION_KEY } from "./motion.js";
import { GUIDE_KEY } from "./guide.js";
import { esc } from "./view.js";

export const CODE_PREFIX = "LM1";
export const CODE_VERSION = 1;
export const MAX_CODE_CHARS = 20000;
export const FILE_NAME = "law-and-murder-save.txt";
const ONOFF = ["on", "off"];

// The ONLY settings a code may carry. Each validator returns a clean stored string, or null to drop the value.
// (rd_ageok_v1, notes, pins, resume snapshots and menu filters are deliberately absent.)
const oneOf = list => v => (typeof v === "string" && list.includes(v) ? v : null);
export const SETTING_KEYS = {
  [SIZE_KEY]: oneOf(SIZES),
  [SPACING_KEY]: oneOf(["wide", "normal"]),
  [READALOUD_KEY]: oneOf(ONOFF),
  [SPEED_KEY]: oneOf(SPEEDS),
  [DETAIL_KEY]: oneOf(LEVELS),
  [STEADY_KEY]: oneOf(ONOFF),
  [SOUND_KEY]: oneOf(ONOFF),
  [CAPTIONS_KEY]: oneOf(ONOFF),
  [MOTION_KEY]: oneOf(["on", "reduced"]),
  [GUIDE_KEY]: oneOf(["1"]),
  [VOLUME_KEY]: v => { const n = typeof v === "string" ? parseFloat(v) : NaN; return VOLUME_STEPS.includes(n) ? String(n) : null; },
  [TOPICS_KEY]: v => {   // topic phrases ticked in the Content dialog: a short list of short plain strings
    let a; try { a = JSON.parse(v); } catch (e) { return null; }
    if (!Array.isArray(a)) return null;
    const ok = [...new Set(a.filter(t => typeof t === "string" && t.length >= 1 && t.length <= 80 && !/[\u0000-\u001f<>]/.test(t)))].slice(0, 60);
    return JSON.stringify(ok);
  },
};
const SHORT = { lose: "l", reviewed: "r", partial: "p", win: "w" };
const LONG = Object.fromEntries(Object.entries(SHORT).map(([k, v]) => [v, k]));

// --- checksum and base64url (no Buffer: runs in the browser and in node) ---
export function checksum(str) {   // FNV-1a, 32 bit, 8 hex digits
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, "0");
}
const toB64u = text => { const bytes = new TextEncoder().encode(text); let s = ""; for (const b of bytes) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const fromB64u = b64 => { const s = atob(b64.replace(/-/g, "+").replace(/_/g, "/")); const bytes = Uint8Array.from(s, c => c.charCodeAt(0)); return new TextDecoder("utf-8", { fatal: true }).decode(bytes); };

// --- collect: storage -> payload (validated, nothing else is ever read) ---
export function collect(storage) {
  const get = k => { try { return storage ? storage.getItem(k) : null; } catch (e) { return null; } };
  const raw = get(PROGRESS_KEY);
  const settings = {};
  for (const [k, ok] of Object.entries(SETTING_KEYS)) { const v = ok(get(k)); if (v !== null) settings[k] = v; }
  return { best: parseProgress(raw), mode: parseModes(raw), intro: parseIntroSeen(raw), steady: parseSteady(raw), rec: parseRecords(raw), settings };
}

// --- encode: payload -> code text ---
export function encode(payload) {
  const p = payload || {};
  const best = validateProgress(p.best), mode = validateModes(p.mode), intro = validateIntroSeen(p.intro), steady = validateSteady(p.steady), rec = validateRecords(p.rec);
  const s = {};
  for (const [k, ok] of Object.entries(SETTING_KEYS)) { const v = p.settings ? ok(p.settings[k]) : null; if (v !== null) s[k] = v; }
  const o = { v: CODE_VERSION };
  if (Object.keys(best).length) o.b = Object.fromEntries(Object.entries(best).map(([id, r]) => [id, SHORT[r]]));
  if (Object.keys(mode).length) o.m = mode;
  if (Object.keys(intro).length) o.i = Object.keys(intro);
  if (Object.keys(steady).length) o.s = Object.keys(steady);
  if (Object.keys(rec).length) o.r = Object.fromEntries(Object.entries(rec).map(([id, r]) => [id, [SHORT[r.result], r.steady ? 1 : 0, r.hints, r.hearts, r.max]]));
  if (Object.keys(s).length) o.t = s;
  const body = toB64u(JSON.stringify(o));
  return `${CODE_PREFIX}.${body}.${checksum(body)}`;
}

const fail = error => ({ ok: false, error });
const isObj = x => !!x && typeof x === "object" && !Array.isArray(x);

// --- decode: pasted text -> {ok:true, payload, counts} | {ok:false, error}. Never throws. ---
export function decode(text) {
  try {
    if (typeof text !== "string" || !text.trim()) return fail("Paste a save code first.");
    if (text.length > MAX_CODE_CHARS * 2) return fail("That text is too long to be a save code.");
    const m = /LM(\d+)\.([A-Za-z0-9_-]+)\.([0-9a-f]{8})/.exec(text.replace(/\s+/g, ""));
    if (!m) return fail("That does not look like a save code. A save code starts with LM1.");
    if (+m[1] !== CODE_VERSION) return fail("This save code is from a different version of the game and cannot be read.");
    if (m[2].length > MAX_CODE_CHARS) return fail("That save code is too long.");
    if (checksum(m[2]) !== m[3]) return fail("The code looks damaged: the check did not match. Copy it again, in full.");
    let o; try { o = JSON.parse(fromB64u(m[2])); } catch (e) { return fail("The code could not be read. Copy it again, in full."); }
    if (!isObj(o) || o.v !== CODE_VERSION) return fail("This save code is from a different version of the game and cannot be read.");
    const best = {}, rec = {};
    for (const [id, c] of Object.entries(isObj(o.b) ? o.b : {})) if (LONG[c]) best[id] = LONG[c];
    for (const [id, a] of Object.entries(isObj(o.r) ? o.r : {})) if (Array.isArray(a)) rec[id] = { result: LONG[a[0]], steady: a[1] === 1, hints: a[2], hearts: a[3], max: a[4] };
    const flags = x => Object.fromEntries((Array.isArray(x) ? x : []).filter(id => typeof id === "string").map(id => [id, true]));
    const settings = {};
    for (const [k, ok] of Object.entries(SETTING_KEYS)) { const v = isObj(o.t) && Object.prototype.hasOwnProperty.call(o.t, k) ? ok(o.t[k]) : null; if (v !== null) settings[k] = v; }
    const payload = { best: validateProgress(best), mode: validateModes(isObj(o.m) ? o.m : {}), intro: validateIntroSeen(flags(o.i)), steady: validateSteady(flags(o.s)), rec: validateRecords(rec), settings };
    return { ok: true, payload, counts: summarize(payload) };
  } catch (e) { return fail("The code could not be read."); }
}

export const summarize = p => ({ cases: Object.keys(p.best || {}).length, solved: Object.values(p.best || {}).filter(r => r === "win").length, settings: Object.keys(p.settings || {}).length });
export function previewText(counts) {
  const c = counts || { cases: 0, solved: 0, settings: 0 };
  const cases = `${c.cases} ${c.cases === 1 ? "case" : "cases"}${c.cases ? ` (${c.solved} solved)` : ""}`;
  return `This code has ${cases} and ${c.settings} ${c.settings === 1 ? "setting" : "settings"}.`;
}

// --- apply: replace the saved progress and write the settings the code carries. Resume snapshots, notes, pins and the 18+ confirmation are never touched. ---
export function apply(storage, payload) {
  try {
    if (!storage || !payload) return false;
    storage.setItem(PROGRESS_KEY, serializeProgress(payload.best, payload.mode, payload.intro, payload.steady, payload.rec));
    for (const [k, ok] of Object.entries(SETTING_KEYS)) { const v = payload.settings ? ok(payload.settings[k]) : null; if (v !== null) storage.setItem(k, v); }
    return true;
  } catch (e) { return false; }
}

// ---------- the dialog (state + HTML + click handling), used by the [savecode] hooks in src/main.js ----------
export const sc = { out: "", input: "", preview: null, error: "", msg: "" };
export const resetState = () => { sc.out = ""; sc.input = ""; sc.preview = null; sc.error = ""; sc.msg = ""; };
// [bugfix] W28-A: reopening the dialog (after Escape or Close) clears results and messages but KEEPS what the player pasted.
export const reopenState = () => { sc.out = ""; sc.preview = null; sc.error = ""; sc.msg = ""; };

export function dialogHtml() {
  const out = sc.out ? `<label class="sc-label" for="sc-out">Your save code</label>
      <textarea id="sc-out" class="sc-box" readonly rows="4" spellcheck="false">${esc(sc.out)}</textarea>
      <div class="speed-opts"><button data-sc="copy">Copy code</button><button data-sc="download">Save as a file</button></div>` : "";
  const prev = sc.preview ? `<p class="note sc-preview">${esc(previewText(sc.preview.counts))} Loading it replaces your results and settings on this device. Your notes and the 18+ confirmation are not changed.</p>
      <div class="speed-opts"><button data-sc="confirm" class="primary">Replace my progress</button><button data-sc="cancel">Cancel</button></div>` : "";
  return `<h2 id="sc-title">Save and load progress</h2>
    <p class="note">A save code holds your results and settings only, never your notes. It stays on this device until you copy it.</p>
    <div class="speed" role="group" aria-labelledby="sc-save-label"><span class="speed-label" id="sc-save-label">Save my progress</span>
      <div class="speed-opts"><button data-sc="make">Make a save code</button></div>${out}</div>
    <div class="speed" role="group" aria-labelledby="sc-load-label"><span class="speed-label" id="sc-load-label">Load a code</span>
      <label class="sc-label" for="sc-in">Paste a save code</label>
      <textarea id="sc-in" class="sc-box" data-sc-input rows="3" spellcheck="false" autocomplete="off" aria-describedby="sc-msg">${esc(sc.input)}</textarea>
      <div class="speed-opts"><button data-sc="check">Check code</button></div>
      <label class="sc-label" for="sc-file">Or choose a saved file</label>
      <input id="sc-file" class="sc-file" type="file" accept=".txt,text/plain" data-sc-file>
      <p class="note ${sc.error ? "warn" : ""}" id="sc-msg" role="status">${esc(sc.error || sc.msg)}</p>${prev}</div>
    <div class="row"><button data-help-close class="primary">Close</button></div>`;
}

// Check pasted text: sets the preview or the error. Returns the spoken line.
export function check(text) {
  if (typeof text === "string") sc.input = text;
  const r = decode(sc.input);
  if (r.ok) { sc.preview = r; sc.error = ""; sc.msg = ""; return `Code accepted. ${previewText(r.counts)} Choose Replace my progress to load it, or Cancel.`; }
  sc.preview = null; sc.error = r.error; return r.error;
}

async function copyText(text, doc) {
  try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text); return true; } } catch (e) { /* fall through to the selection fallback */ }
  try { const el = doc.getElementById("sc-out"); if (!el) return false; el.focus(); el.select(); return !!doc.execCommand("copy"); } catch (e) { return false; }
}
function downloadText(text, doc) {
  try {
    const url = URL.createObjectURL(new Blob([text + "\n"], { type: "text/plain" }));
    const a = doc.createElement("a"); a.href = url; a.download = FILE_NAME; doc.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000); return true;
  } catch (e) { return false; }
}

// Handle one [data-sc] button. Returns {live, reload?, done?}; `done` is a promise of a follow-up live line.
export function click(b, store, doc = document) {
  const a = b.dataset.sc;
  if (a === "make") { sc.out = encode(collect(store)); sc.error = ""; sc.msg = "Save code made. Copy it or save it as a file."; return { live: sc.msg }; }
  if (a === "check") { const el = doc.getElementById("sc-in"); return { live: check(el ? el.value : sc.input) }; }
  if (a === "cancel") { sc.preview = null; sc.msg = "Cancelled. Nothing was changed."; return { live: sc.msg }; }
  if (a === "confirm") {
    if (!sc.preview) return { live: "Check a code first." };
    if (!apply(store, sc.preview.payload)) { sc.error = "This browser could not save the progress."; sc.preview = null; return { live: sc.error }; }
    resetState(); sc.msg = "Loaded. Reloading the game with your progress."; return { live: sc.msg, reload: true };
  }
  if (a === "copy") return { live: "", done: copyText(sc.out, doc).then(ok => { sc.msg = ok ? "Save code copied." : "Could not copy. Select the code and copy it by hand."; return sc.msg; }) };
  if (a === "download") { sc.msg = downloadText(sc.out, doc) ? "Save file downloaded." : "Could not make a file. Copy the code instead."; return { live: sc.msg }; }
  return { live: "" };
}

// Choose-a-file import: read the file as text (size capped), then check it like pasted text.
export function readFile(file) {
  return new Promise(resolve => {
    const bad = msg => { sc.preview = null; sc.error = msg; resolve(msg); };
    try {
      if (!file) return resolve("No file chosen.");
      if (file.size > MAX_CODE_CHARS * 2) return bad("That file is too big to be a save file.");
      const fr = new FileReader();
      fr.onerror = () => bad("That file could not be read.");
      fr.onload = () => resolve(check(String(fr.result || "")));
      fr.readAsText(file);
    } catch (e) { bad("That file could not be read."); }
  });
}
