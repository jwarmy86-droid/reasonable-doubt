// [notebook] W23-A Case-file notebook (docs/NOTEBOOK.md). Pure helpers, no DOM access, so they unit test.
// Three things, all private to this device:
//   1. a short free note per case, kept in localStorage only (nothing is sent anywhere);
//   2. "Found so far": a list that fills itself from statements the player has really exposed and exhibits that are
//      really in the court record, using only the case's own words (no new facts, no guesses, no verdict wording);
//   3. which of those the player pinned (src/pins.js).
// Child-victim cases (childVictims: true) and cases with an opted-out topic show NO quoted text; child cases get NO note box.
import { esc } from "./view.js";
import { courtRecord } from "./engine.js";
import { shortText } from "./recap.js";
import { isChildCase, hitTopics, pickVariant, effectiveLevel } from "./detail.js";
import { isPinned } from "./pins.js";
import { coldNotes } from "./coldopen.js";   // [coldopen] observations from the optional scene walk

export const NOTE_KEY = "rd_notebook_v1:";   // + case id; the value is the player's own text
export const CASE_NOTE_MAX = 600;
export const cleanCaseNote = t => (typeof t === "string" ? t.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, " ").slice(0, CASE_NOTE_MAX) : "");

// The free note box is offered only when the case allows it: never in a child-victim case.
export const notesAllowed = c => !!c && !isChildCase(c);
// Quoted record text is shown only when it is safe: not a child-victim case, no opted-out topic hit.
export const textAllowed = (c, off = []) => !!c && !isChildCase(c) && hitTopics(c, off).length === 0;

export function loadCaseNote(storage, caseId) {
  try { return storage ? cleanCaseNote(storage.getItem(NOTE_KEY + caseId) || "") : ""; } catch (e) { return ""; }
}
// Saves (or removes, when empty) the note. Returns true when the browser accepted it.
export function saveCaseNote(storage, caseId, text) {
  try {
    if (!storage) return false;
    const t = cleanCaseNote(text);
    if (t.trim()) storage.setItem(NOTE_KEY + caseId, t); else storage.removeItem(NOTE_KEY + caseId);
    return true;
  } catch (e) { return false; }
}

// Rows [{ k: "s"|"e", id, who, text, pinned }] the player has actually found: statements first (in the order they
// were exposed, game.found) then exhibits in the court record. Text is "" when quoting is not allowed.
export function foundRows(game, off = [], level = "record") {
  const c = game && game.caseData;
  if (!c || !Array.isArray(c.witnesses)) return [];
  const quote = textAllowed(c, off), rows = [];
  level = effectiveLevel(c, level);   // child-victim cases: Summary only
  for (const id of game.found || []) {
    for (const w of c.witnesses) {
      const s = (w.statements || []).find(x => x.id === id && x.contradictedBy);
      if (s) { rows.push({ k: "s", id, who: w.secondLook ? `${w.name} (second look)` : w.name, text: quote ? shortText(pickVariant(s.text, level)) : "", pinned: isPinned(game, "s", id) }); break; }
    }
  }
  for (const e of courtRecord(game)) rows.push({ k: "e", id: e.id, who: e.name, text: quote ? shortText(pickVariant(e.desc, level), 110) : "", pinned: isPinned(game, "e", e.id) });
  return rows;
}

// Counts line, safe for every case: "2 statements exposed, 5 exhibits in your record".
export function foundCount(game) {
  const s = ((game && game.found) || []).length, e = game ? courtRecord(game).length : 0;
  return `${s} ${s === 1 ? "statement" : "statements"} exposed, ${e} ${e === 1 ? "exhibit" : "exhibits"} in your record`;
}

// "Found so far" for the Timeline tab: an ordered list built only from the case's own text.
// [coldopen] "From the scene walk": the observations of stations the player opened ("" when none; quoted text only when allowed).
export function coldNotesHtml(game, off = []) {
  const notes = coldNotes(game);
  if (!notes.length) return "";
  const c = game.caseData, body = textAllowed(c, off)
    ? `<ol class="cf-timeline nb-list">${notes.map(n => `<li class="nb-row"><span class="cf-when">Scene walk</span><span class="cf-what"><strong>${esc(n.title)}</strong>: ${esc(n.note)}</span></li>`).join("")}</ol>`
    : `<p class="note">Quoted text is hidden for this case.</p>`;
  return `<section class="nb-cold" aria-label="From the scene walk"><h3 class="cf-sub">From the scene walk</h3><p class="cf-count">${notes.length} ${notes.length === 1 ? "observation" : "observations"}</p>${body}</section>`;
}
export function foundHtml(game, off = [], level = "record") { return foundHtml0(game, off, level) + coldNotesHtml(game, off); }
function foundHtml0(game, off = [], level = "record") {
  const rows = foundRows(game, off, level), c = game.caseData;
  const lead = `<h3 class="cf-sub">Found so far</h3><p class="note">Fills in as you play, in the order you found things. Only the case record's own words.</p><p class="cf-count nb-count">${esc(foundCount(game))}</p>`;
  if (!textAllowed(c, off)) {
    return `<section class="nb-found" aria-label="Found so far">${lead}<p class="note">${isChildCase(c) ? "Summary only for this case: counts, no quoted text." : "Quoted text is hidden because of a topic you chose to avoid."}</p></section>`;
  }
  if (!rows.length) return `<section class="nb-found" aria-label="Found so far">${lead}<p>Nothing yet. Expose a statement or open an exhibit and it appears here.</p></section>`;
  return `<section class="nb-found" aria-label="Found so far">${lead}<ol class="cf-timeline nb-list">${rows.map(r =>
    `<li class="nb-row"><span class="cf-when">${r.k === "s" ? "Statement" : "Exhibit"}${r.pinned ? " (pinned)" : ""}</span><span class="cf-what"><strong>${esc(r.who)}</strong>${r.text ? ": " + esc(r.k === "s" ? `“${r.text}”` : r.text) : ""}</span></li>`).join("")}</ol></section>`;
}

// The private free-note box for the Notes tab. "" for a child-victim case.
// [polish] W24-B: true when the browser really lets us save (blocked storage throws on write).
export function storageWorks(storage) {
  try { if (!storage) return false; const k = NOTE_KEY + "__probe"; storage.setItem(k, "1"); storage.removeItem(k); return true; } catch (e) { return false; }
}
export const NOT_SAVED_LINE = "Not saved on this device";
export function noteBoxHtml(caseData, text, saves = true) {
  if (!notesAllowed(caseData)) return "";
  return `<section class="nb-note" aria-label="Your private note"><h3 class="cf-sub">Your note</h3>
    <label for="nb-note" class="nb-label">Private note for this case (up to ${CASE_NOTE_MAX} characters). It stays on this device.</label>
    <textarea id="nb-note" class="nb-text" data-nb-note maxlength="${CASE_NOTE_MAX}" rows="5" autocomplete="off">${esc(cleanCaseNote(text))}</textarea>
    ${saves ? "" : `<p class="note nb-unsaved" role="status">${NOT_SAVED_LINE}</p>`}
    <div class="row"><button data-nb-clear>Clear my note</button></div></section>`;
}

// What main.js adds under the Case file body: Timeline tab gets "Found so far", Notes tab gets the note box.
export function notebookHtml(game, tab, ctx = {}) {
  if (tab === "timeline") return foundHtml(game, ctx.off, ctx.level);
  if (tab === "notes") return noteBoxHtml(game.caseData, loadCaseNote(ctx.store, game.caseData.id), storageWorks(ctx.store));
  return "";
}
