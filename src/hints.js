// [hints] W22-B Hint ladder: a 3-step nudge the player opts into when stuck. Free, and it never changes hearts.
//   1  which statement of the witness on the stand to look at again
//   2  what KIND of exhibit breaks it (document, time, key, container, person, object)
//   3  narrows to the group of exhibits of that kind; never names the exact answer
// Uses only existing case data (statement text, evidence names and icons). A statement may carry optional
// `hints: { look, kind, group }` (plain strings, checked by tools/check.mjs [hints-shape]); otherwise generic wording.
// Child-victim cases (`childVictims: true`) get generic wording only: no quoted text, no exhibit kinds, no names.
// Every use is logged on g.hints.log for the later replay record. Nothing here touches g.penalties, g.wrongOn or Cass.
import { courtRecord, acceptedEvidence, missingRecordNote } from "./engine.js";
import { aideTarget } from "./aide.js";
import { evidenceIcon } from "./evidence.js";
import { isChildCase } from "./detail.js";
import { TUTORIAL_ID } from "../cases/tutorial.js";

export const HINT_BUTTON = "Hint";
export const HINT_KEY = "h";
export const HINT_MAX = 3;
export const HINT_KEYS = ["look", "kind", "group"];   // allowed fields of a statement's `hints`

export const KIND_WORDS = {
  document: "a written record or document",
  clock: "something about time or timing",
  key: "something about a key, a lock or a way in",
  bottle: "a container or a substance",
  person: "something about a person: a picture or a description",
  object: "a physical object",
};

export const GENERIC_HINTS = [
  "Look again at the statements you have not yet tested. Press each one: it is free.",
  "Think about what kind of record would show the witness is wrong, then read through your Court Record with that in mind.",
  "Go through your Court Record one item at a time. Ask of each: does it say something different from this witness?",
];

const andList = xs => xs.length < 2 ? (xs[0] || "") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
const custom = (s, k) => (s && s.hints && typeof s.hints[k] === "string" && s.hints[k].trim()) ? s.hints[k].trim() : "";

// The ladder state on the game: by = statement id -> steps shown; log = every use, in order (replay record).
export function hintState(g) { return g.hints || (g.hints = { total: 0, by: {}, log: [] }); }
export const hintCount = g => (g && g.hints ? g.hints.total : 0);
// [polish] W24-B: the tutorial case teaches Press / Present on its own, so it never shows Hint.
export const canHint = g => !!g && g.phase === "testimony" && !(g.caseData && (g.caseData.tutorial === true || g.caseData.id === TUTORIAL_ID)) && !!aideTarget(g);

// Pure: the wording of step `n` (1..3) for game `g`'s current target. null when there is nothing left to break.
export function hintText(g, n) {
  const t = aideTarget(g);
  if (!t) return null;
  const level = Math.max(1, Math.min(HINT_MAX, n));
  if (isChildCase(g.caseData)) return { level, text: GENERIC_HINTS[level - 1] };
  const s = t.statement, w = t.witness;
  if (level === 1) {
    const own = custom(s, "look");
    if (own) return { level, text: own };
    const here = w.statements[g.stmtIdx] === s;
    return { level, text: `${here ? "This statement" : `Statement ${t.idx + 1} of ${w.name}`} is worth another look: "${s.text}"` };
  }
  const ev = g.caseData.evidence.find(e => e.id === s.contradictedBy);
  if (level === 2) {
    const own = custom(s, "kind");
    if (own) return { level, text: own };
    return { level, text: ev ? `Think about ${KIND_WORDS[evidenceIcon(ev)] || KIND_WORDS.object}.` : GENERIC_HINTS[1] };
  }
  const own = custom(s, "group"), note = missingRecordNote(g, s).trim();
  if (own) return { level, text: own + (note ? " " + note : "") };
  if (!ev) return { level, text: GENERIC_HINTS[2] };
  const cat = evidenceIcon(ev), rec = courtRecord(g), ok = acceptedEvidence(s);
  const pool = rec.filter(e => evidenceIcon(e) === cat);
  if (!rec.some(e => ok.includes(e.id))) {
    return { level, text: `The exhibit you need is not in your Court Record yet.${note ? " Cass may be able to find it with Fetch." : ""}` };
  }
  // A pool of one would name the answer, so then point at the whole record instead.
  if (pool.length < 2) return { level, text: `Go through all ${rec.length} items in your Court Record again with ${KIND_WORDS[cat]} in mind.` };
  return { level, text: `It is one of these ${pool.length} items: ${andList(pool.map(e => e.name))}.` };
}

// Stateful step: the next rung for the current target (repeats the last rung once reached). Free: no hearts.
export function useHint(g) {
  const t = aideTarget(g);
  if (!t || g.phase !== "testimony") return null;
  const h = hintState(g), id = t.statement.id;
  const level = Math.min(HINT_MAX, (h.by[id] || 0) + 1);
  h.by[id] = level; h.total += 1;
  h.log.push({ stmt: id, witness: g.witnessIdx, level });
  return hintText(g, level);
}

export const hintButtonHtml = (g, cls = "") => {
  const n = hintCount(g);
  return `<button data-hint${cls ? ` class="${cls}"` : ""} aria-keyshortcuts="H" title="A free nudge, in three steps. Never costs a heart.">${HINT_BUTTON}${n ? ` (${n})` : ""}</button>`;
};
export const hintAnnouncement = r => `${HINT_BUTTON} ${r.level} of ${HINT_MAX}. ${r.text}`;

// Pure: a hint-use summary for the end card / replay record.
export const hintSummary = g => ({ total: hintCount(g), log: g && g.hints ? g.hints.log.map(x => ({ ...x })) : [] });
