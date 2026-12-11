// [secondlook] W39-A "Second look": an OPTIONAL second cross-examination pass (docs/SECOND_LOOK.md). PILOT: two FICTION cases.
// After the first examination is complete (every required contradiction found, phase "verdict") a case may declare
//   secondLook: [{ witness: "<witness id>", offer?: "<one line>", statements: [ ...ordinary statements... ] }]
// and the player may recall that witness with revised statements (the witness has "adjusted" the story). It is skippable.
// How it works (kept simple on purpose): withSecondLook() builds, once per case, a COPY of the case whose `witnesses` list ends
// with the recalled witnesses (flag `secondLook: true`, same id as the base witness so art and voice carry over). The game
// uses that copy, so Press / Present / Hint / Cass / the notebook / pins / save-resume all work with no special code.
// g.secondLook is the whole state: "pending" (offered at the verdict screen) | "active" | "done" | "skipped" | "failed" (hearts ran out inside it; W44-A).
// No imports here (engine.js imports this file), no DOM. The HTML pieces live in src/secondlookview.js.

const cache = new WeakMap();
export const SECOND_STATES = ["pending", "active", "done", "skipped", "failed"];

// A second look only exists on a FICTION case that is not a child-victim case and has a verdict screen (defence in depth:
// tools/check.mjs [secondlook-shape] rejects anything else, so real-person cases can never carry one).
export const hasSecondLook = c => !!c && Array.isArray(c.secondLook) && c.secondLook.length > 0 && c.track === "fiction" && c.fiction === true && !c.childVictims && c.tone !== "sober" && Array.isArray(c.verdictOptions);

// The case as the game plays it: witnesses + recalled witnesses. Same object back for a case without a second look.
export function withSecondLook(c) {
  if (!hasSecondLook(c)) return c;
  if (cache.has(c)) return cache.get(c);
  const main = (c.witnesses || []).filter(w => !w.secondLook), extra = [];
  for (const d of c.secondLook) {
    const base = d && main.find(w => w.id === d.witness);
    if (!base || !Array.isArray(d.statements) || !d.statements.length) continue;
    extra.push({ id: base.id, name: base.name, role: `${base.role || "Witness"} (recalled)`, likesDogs: base.likesDogs === true, secondLook: true, offer: typeof d.offer === "string" ? d.offer : "", statements: d.statements });
  }
  const out = { ...c, witnesses: [...main, ...extra] };
  cache.set(c, out);
  return out;
}

export const mainCount = c => ((c && c.witnesses) || []).filter(w => !w.secondLook).length;
export const secondIds = c => new Set(((c && c.witnesses) || []).filter(w => w.secondLook).flatMap(w => w.statements.map(s => s.id)));
export const isSecondWitness = w => !!w && w.secondLook === true;

export const inSecondLook = g => !!g && g.secondLook === "active";
// The offer shows on the verdict screen until the player takes or skips it.
export const secondOffered = g => !!g && g.phase === "verdict" && g.secondLook === "pending";
// Skippable at the offer, or while questioning (not after a mistrial: Retry comes first).
export const canSkipSecond = g => secondOffered(g) || (inSecondLook(g) && g.phase === "testimony");
// The witness to recall first (for the offer text).
export function secondWitness(g) {
  const ws = (g && g.caseData && g.caseData.witnesses) || [];
  return ws.find(w => w.secondLook) || null;
}
export const secondOfferLine = g => {
  const w = secondWitness(g);
  return w ? (w.offer || `${w.name} asks to correct the testimony.`) : "";
};

// Put the checkpoint back on the last ordinary witness (what a mistrial retry would use at the verdict).
function backToVerdict(g) {
  const n = mainCount(g.caseData), ids = secondIds(g.caseData);
  g.witnessIdx = Math.max(0, n - 1); g.stmtIdx = 0; g.phase = "verdict";
  // The same checkpoint the engine set on entering the last witness: everything found EXCEPT that witness's own statements, so a
  // Retry after a losing verdict replays that witness exactly like a normal mistrial (nothing is stuck, no free pass).
  const last = new Set(((g.caseData.witnesses[g.witnessIdx] || {}).statements || []).map(s => s.id));
  g.checkpoint = { witnessIdx: g.witnessIdx, found: g.found.filter(id => !ids.has(id) && !last.has(id)) };
}

// Take the second look: the recalled witness takes the stand. Hearts and Cass uses carry on as they were.
export function startSecondLook(g) {
  if (!secondOffered(g)) return false;
  g.secondLook = "active";
  g.secondStart = g.penalties | 0;   // [W44-A] hearts as they stood at the verdict: restored if the hearts run out inside the second look
  g.witnessIdx = mainCount(g.caseData); g.stmtIdx = 0; g.phase = "testimony";
  g.checkpoint = { witnessIdx: g.witnessIdx, found: [...g.found] };   // a mistrial inside the second look retries from here
  return true;
}

export function skipSecondLook(g) {
  if (!canSkipSecond(g)) return false;
  const was = g.secondLook;
  g.secondLook = "skipped";
  if (was === "active") backToVerdict(g);
  return true;
}

// Called by engine.present() after a CORRECT present while the second look is active: next recalled witness, or back to the verdict.
export function advanceSecondLook(g) {
  const w = g.caseData.witnesses[g.witnessIdx];
  if (!w || !w.secondLook) return;
  if (!w.statements.filter(s => s.contradictedBy).every(s => g.found.includes(s.id))) return;
  if (g.witnessIdx < g.caseData.witnesses.length - 1) {
    g.witnessIdx += 1; g.stmtIdx = 0;
    g.checkpoint = { witnessIdx: g.witnessIdx, found: [...g.found] };
  } else { g.secondLook = "done"; backToVerdict(g); }
}

// [W44-A] Hearts ran out INSIDE the optional second look: it ends ("failed"), the verdict screen comes back with the first
// examination intact and the hearts as they were when it began. NOT a mistrial: phase never becomes "lost", so no loss is recorded.
export function failSecondLook(g) {
  const ids = secondIds(g.caseData);
  g.secondLook = "failed";
  const max = g.caseData.maxPenalties | 0, start = Number.isInteger(g.secondStart) ? g.secondStart : 0;
  g.penalties = Math.max(0, Math.min(start, max - 1));
  if (g.wrongOn) for (const id of ids) delete g.wrongOn[id];
  backToVerdict(g);
}
export const secondFailed = g => !!g && g.secondLook === "failed" && g.phase === "verdict";

// How many recalled statements the player broke / there are.
export function secondProgress(g) {
  const ws = ((g && g.caseData && g.caseData.witnesses) || []).filter(w => w.secondLook);
  const need = ws.flatMap(w => w.statements.filter(s => s.contradictedBy).map(s => s.id));
  return { broke: need.filter(id => ((g && g.found) || []).includes(id)).length, total: need.length };
}

// One plain line for the end record ("" when the case has no second look or it was never opened).
export function secondLookLine(g) {
  if (!g || !g.caseData || !hasSecondLook(g.caseData) || !g.secondLook || g.secondLook === "pending") return "";
  const p = secondProgress(g);
  if (g.secondLook === "failed") return `Second look: ${p.broke} of ${p.total} revised statements broken (then it ended).`;
  return g.secondLook === "skipped" && !p.broke ? "Second look: skipped." : `Second look: ${p.broke} of ${p.total} revised statements broken${g.secondLook === "skipped" ? " (then skipped)" : ""}.`;
}
