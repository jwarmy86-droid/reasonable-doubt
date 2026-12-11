// Player notes: pin a statement or a piece of evidence and add a short note (140 characters at most).
// Pure helpers, no DOM, so they unit test. Pins live on the game object (game.pins) and are saved inside the
// resume snapshot (src/resume.js) as { v: 1, items: [{ k: "s"|"e", id, note }] }. A bad or old pin list is
// ignored (the save itself still loads). A snapshot holds ids and the player's own words, never case text.
import { esc } from "./view.js";
import { isChildCase, hitTopics } from "./detail.js";   // [notebook] child-victim cases: no quoted text, no note box

export const PINS_VERSION = 1;
export const NOTE_MAX = 140;
export const PINS_MAX = 40;

const isObj = o => !!o && typeof o === "object" && !Array.isArray(o);
// Plain note text: a string, control characters dropped, capped at NOTE_MAX.
export const cleanNote = t => (typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f]/g, " ").slice(0, NOTE_MAX) : "");

// Ids the case really has: statements ("s") and evidence ("e").
function caseIds(caseData) {
  const s = new Map(), e = new Map();
  for (const w of (caseData && caseData.witnesses) || []) for (const x of w.statements || []) s.set(x.id, { text: x.text, who: w.name });
  for (const x of (caseData && caseData.evidence) || []) e.set(x.id, { text: x.desc || "", who: x.name });
  return { s, e };
}

export const pinsOf = g => (g && Array.isArray(g.pins) ? g.pins : []);
export const isPinned = (g, k, id) => pinsOf(g).some(p => p.k === k && p.id === id);

// Toggle a pin. Returns true when pinned afterwards. Unknown ids and a full list are refused (returns false, no change).
export function togglePin(g, k, id) {
  if (!g || (k !== "s" && k !== "e")) return false;
  if (!Array.isArray(g.pins)) g.pins = [];
  const at = g.pins.findIndex(p => p.k === k && p.id === id);
  if (at >= 0) { g.pins.splice(at, 1); return false; }
  if (g.pins.length >= PINS_MAX || !caseIds(g.caseData)[k].has(id)) return false;
  g.pins.push({ k, id, note: "" });
  return true;
}
export function setNote(g, k, id, text) {
  const p = pinsOf(g).find(x => x.k === k && x.id === id);
  if (p) p.note = cleanNote(text);
  return !!p;
}

// Game pins -> plain snapshot value, or null when there are none.
export function pinsSnapshot(g) {
  const items = pinsOf(g).map(p => ({ k: p.k, id: p.id, note: cleanNote(p.note) }));
  return items.length ? { v: PINS_VERSION, items } : null;
}
// Snapshot value -> clean pin list for this case. Anything wrong (version, shape, unknown id) is dropped. Never throws.
export function restorePins(raw, caseData) {
  if (!isObj(raw) || raw.v !== PINS_VERSION || !Array.isArray(raw.items)) return [];
  const ids = caseIds(caseData), out = [];
  for (const p of raw.items) {
    if (!isObj(p) || (p.k !== "s" && p.k !== "e") || typeof p.id !== "string" || !ids[p.k].has(p.id)) continue;
    if (out.some(q => q.k === p.k && q.id === p.id) || out.length >= PINS_MAX) continue;
    out.push({ k: p.k, id: p.id, note: cleanNote(p.note) });
  }
  return out;
}

// Rows for the Case file: [{ k, id, who, text, note }] in pin order.
export function pinRows(g) {
  const ids = caseIds(g && g.caseData);
  return pinsOf(g).filter(p => ids[p.k].has(p.id)).map(p => ({ ...p, who: ids[p.k].get(p.id).who, text: ids[p.k].get(p.id).text }));
}

// The Pin toggle (aria-pressed). Label: "Pin" / "Pinned"; in the Case file (unpin: true) it reads "Unpin".
export const pinButtonHtml = (g, k, id, cls = "", unpin = false) => {
  const on = isPinned(g, k, id);
  return `<button data-pin="${k}:${esc(id)}" class="pin-btn${cls ? " " + cls : ""}" aria-pressed="${on}"><span aria-hidden="true">&#128204;</span> ${unpin ? "Unpin" : on ? "Pinned" : "Pin"}</button>`;
};

// "Your pins" section at the top of the Case file; "" when nothing is pinned.
export function pinsHtml(g, off = []) {
  const rows = pinRows(g);
  if (!rows.length) return "";
  const child = isChildCase(g.caseData) || hitTopics(g.caseData, off).length > 0;   // [notebook] child-victim or opted-out topic: names only, no quote, no note box
  return `<section class="panel cf-pins" aria-labelledby="cf-pins-h"><h2 id="cf-pins-h">Your pins</h2><ul class="cf-pinlist">${rows.map(r => {
    const key = `${r.k}:${r.id}`, shown = r.k === "s" ? `“${r.text}”` : r.text;
    return `<li class="cf-pin"><p class="cf-pin-what"><strong>${esc(r.who)}</strong>${shown && !child ? ": " + esc(shown) : ""}</p>${child ? "" : `
      <label class="cf-pin-label" for="note-${esc(key)}">Note (up to ${NOTE_MAX} characters)</label>
      <input type="text" id="note-${esc(key)}" class="cf-note" data-note="${esc(key)}" maxlength="${NOTE_MAX}" value="${esc(r.note)}" autocomplete="off">`}
      ${pinButtonHtml(g, r.k, r.id, "", true)}</li>`;
  }).join("")}</ul></section>`;
}
