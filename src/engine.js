// Pure game logic (no DOM) so it can be unit tested with `npm test`.
// A "case" is plain data (see cases/borden.js). The engine walks the player
// through witness testimony: PRESS a statement for detail, or PRESENT evidence
// that contradicts it. Wrong presentations cost a penalty; too many = game over.
// Cass's abilities live in cass.js; the engine only hooks into them.
import { initCass, initialUnlocked, useBark, useFetch, usePuppyEyes, extraPressLines } from "./cass.js";
import { withSecondLook, hasSecondLook, mainCount, inSecondLook, advanceSecondLook, failSecondLook } from "./secondlook.js";   // [secondlook] optional second cross-examination (src/secondlook.js)

export function createGame(rawCase) {
  const caseData = withSecondLook(rawCase);   // [secondlook] the very same object for every case without a second look
  const g = {
    caseData,
    witnessIdx: 0,
    stmtIdx: 0,
    penalties: 0,
    found: [],          // ids of statements already successfully contradicted
    phase: "testimony", // "testimony" | "verdict" | "won" | "lost"
    verdict: null,      // chosen verdictOptions entry (3-way cases)
    unlocked: initialUnlocked(caseData),
    cass: initCass(caseData),
    wrongOn: {},        // statement id -> wrong presents on it (drives the free hint)
    steady: false,      // [steady] assist: wrong presents cost no hearts (src/steady.js)
    steadyUsed: false,  // Steady was on at some point in this case
    foundBy: {},        // [fairplay] statement id -> the exhibit id the player used to break it
  };
  g.checkpoint = { witnessIdx: 0, found: [] };
  if (hasSecondLook(caseData)) g.secondLook = "pending";   // [secondlook] offered at the verdict screen
  return g;
}

export function currentWitness(g) { return g.caseData.witnesses[g.witnessIdx]; }
export function currentStatement(g) { return currentWitness(g).statements[g.stmtIdx]; }
export function barksLeft(g) { return g.cass.uses.bark; }
// Evidence in the court record (locked items appear once Fetch finds them).
export function courtRecord(g) { return g.caseData.evidence.filter(e => g.unlocked.includes(e.id)); }

// Statements the player must expose to win.
export function requiredContradictions(caseData) {
  return caseData.witnesses.filter(w => !w.secondLook /* [secondlook] the optional pass never gates the win */).flatMap(w => w.statements.filter(s => s.contradictedBy).map(s => s.id));
}

// [fairplay] Every exhibit that breaks statement `s`: its contradictedBy plus any alsoBy ids.
export function acceptedEvidence(s) {
  if (!s || !s.contradictedBy) return [];
  return [s.contradictedBy, ...(Array.isArray(s.alsoBy) ? s.alsoBy : [])];
}

// [fairplay] Short "why that was wrong" line for a wrong exhibit. s.whyNot is either one generic string or a
// map { evidenceId: line }; record-based only. Returns "" when the case gives none.
export function whyNotFor(s, evidenceId) {
  const w = s && s.whyNot;
  if (typeof w === "string") return w;
  return (w && typeof w === "object" && typeof w[evidenceId] === "string") ? w[evidenceId] : "";
}

// Move to the next/previous statement, wrapping inside the current witness.
export function step(g, dir) {
  if (g.phase !== "testimony") return g;
  const n = currentWitness(g).statements.length;
  g.stmtIdx = (g.stmtIdx + dir + n) % n;
  return g;
}

// Press = ask for more detail. Returns the lines the witness answers with.
export function press(g) {
  if (g.phase !== "testimony") return { lines: [] };
  const s = currentStatement(g);
  const base = s.press && s.press.length ? s.press : ["I have nothing more to add."];
  return { lines: [...base, ...extraPressLines(g, currentWitness(g), s)] };
}

// Present evidence against the current statement.
export function present(g, evidenceId) {
  if (g.phase !== "testimony") return { correct: false, text: "" };
  const s = currentStatement(g);
  const known = g.caseData.evidence.some(e => e.id === evidenceId);
  if (!known) throw new Error(`Unknown evidence: ${evidenceId}`);
  if (!g.unlocked.includes(evidenceId)) throw new Error(`Evidence not in court record yet: ${evidenceId}`);

  if (acceptedEvidence(s).includes(evidenceId)) {
    if (!g.found.includes(s.id)) { g.found.push(s.id); if (g.foundBy) g.foundBy[s.id] = evidenceId; }
    if (inSecondLook(g)) advanceSecondLook(g);   // [secondlook] next recalled witness, or back to the verdict
    else {
      const done = requiredContradictions(g.caseData).every(id => g.found.includes(id));
      advanceWitnessIfDone(g);
      if (done) g.phase = g.caseData.verdictOptions ? "verdict" : "won";
    }
    return { correct: true, text: s.explain, phase: g.phase };
  }
  if (!g.steady) g.penalties += 1;   // [steady] still counts toward hints below
  g.wrongOn[s.id] = (g.wrongOn[s.id] || 0) + 1;
  if (g.penalties >= g.caseData.maxPenalties) { if (inSecondLook(g)) failSecondLook(g); else g.phase = "lost"; }   // [secondlook] W44-A: out of hearts inside the optional pass returns to the verdict, no mistrial
  const why = whyNotFor(s, evidenceId);
  return {
    correct: false, text: (s.wrong || "That does not contradict this statement.") + (why ? " " + why : "") + missingRecordNote(g, s), phase: g.phase,
    heartsLeft: Math.max(0, g.caseData.maxPenalties - g.penalties),
    hint: hintFor(g),
  };
}

// Honest Fetch note: only when statement `s` (default: the one on screen) is broken by a record that is still locked
// and unfetched, Cass can still fetch, and the statement's own `wrong` text does not already mention Fetch.
export function missingRecordNote(g, s = currentStatement(g)) {
  if (!s || !s.contradictedBy || g.cass.uses.fetch <= 0) return "";
  const ev = g.caseData.evidence.find(e => e.id === s.contradictedBy);
  if (!ev || !ev.locked || g.unlocked.includes(ev.id)) return "";
  if (/fetch/i.test(s.wrong || "")) return "";
  return " Perhaps a record is missing from your Court Record: Cass may be able to find it with Fetch.";
}

// Sober cases (modern real crimes and other grave cases set `tone: "sober"` in their data): no slapstick lines.
export const isSober = g => !!(g && g.caseData && g.caseData.tone === "sober");

// Free hint (no penalty): after 2 wrong presents on the same statement, name the statement of
// this witness that still hides a contradiction. It names the statement, never the evidence.
export function hintFor(g) {
  if (g.phase !== "testimony") return null;
  if ((g.wrongOn[currentStatement(g).id] || 0) < 2) return null;
  const list = currentWitness(g).statements;
  const idx = list.findIndex(s => s.contradictedBy && !g.found.includes(s.id));
  if (idx < 0) return null;
  const here = idx === g.stmtIdx;
  return `Free hint: ${here ? "this statement is the one that does not hold up" : `look closely at statement ${idx + 1}`}. "${list[idx].text}"`;
}

function advanceWitnessIfDone(g) {
  const w = currentWitness(g);
  const need = w.statements.filter(s => s.contradictedBy).map(s => s.id);
  if (need.every(id => g.found.includes(id)) && g.witnessIdx < mainCount(g.caseData) - 1) {   // [secondlook] never walk into the optional pass
    g.witnessIdx += 1;
    g.stmtIdx = 0;
    g.checkpoint = { witnessIdx: g.witnessIdx, found: [...g.found] };
  }
}

// Three-way verdict: player picks one of case.verdictOptions
// ({ id, label, result: "win" | "partial" | "lose", text }).
export function chooseVerdict(g, optionId) {
  if (g.phase !== "verdict") throw new Error("Not at the verdict stage");
  const opt = g.caseData.verdictOptions.find(o => o.id === optionId);
  if (!opt) throw new Error(`Unknown verdict option: ${optionId}`);
  g.verdict = opt;
  g.phase = opt.result === "lose" ? "lost" : "won";
  return opt;
}

// After a loss: go back to the start of the last witness reached, clear penalties.
export function retryFromWitness(g) {
  if (g.phase !== "lost") return g;
  g.witnessIdx = g.checkpoint.witnessIdx;
  g.found = [...g.checkpoint.found];
  if (g.foundBy) for (const k of Object.keys(g.foundBy)) if (!g.found.includes(k)) delete g.foundBy[k];
  g.stmtIdx = 0;
  g.penalties = 0;
  g.wrongOn = {};
  g.aideOffered = {}; g.aideOfferBase = {};   // [aide] MD's offer to talk it through starts fresh
  g.verdict = null;
  g.phase = "testimony";
  return g;
}

// --- Cass hooks (logic in cass.js) ---
// Alert Bark: hints whether the current statement hides a contradiction.
// Goofy twist: when there is nothing wrong she still barks (at a squirrel).
export function bark(g) {
  if (g.phase !== "testimony") return { text: "" };
  const u = useBark(g);
  if (!u.ok) return { text: u.text };
  const s = currentStatement(g);
  if (s.contradictedBy && !g.found.includes(s.id)) {
    return { text: "Cass growls at this statement. Something here does not add up!" };
  }
  if (isSober(g)) return { text: "Cass sniffs at this statement and stays quiet. This statement seems fine." };
  return { text: "Cass barks wildly... at a squirrel outside the window. This statement seems fine." };
}

export function fetchEvidence(g) {
  if (g.phase !== "testimony") return { text: "" };
  return useFetch(g, currentStatement(g).contradictedBy);
}

export function puppyEyes(g) {
  if (g.phase !== "testimony") return { text: "" };
  return usePuppyEyes(g, currentWitness(g));
}
