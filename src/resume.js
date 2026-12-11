// Save-and-resume: one compact snapshot per case (up to 5) in localStorage ("rd_resume_v2"; old single slot "rd_resume_v1" migrates).
// Pure helpers (snapshot / validate / restore) so they unit test; storage access is wrapped in try/catch.
// A snapshot holds only ids and counters, never case text, and is checked against the current case data on
// restore: an older version, an unknown case id or any id that no longer exists in the case reads as "nothing saved".
import { createGame } from "./engine.js";
import { createScene, sceneFor } from "./scene.js";
import { pinsSnapshot, restorePins } from "./pins.js";   // player notes (src/pins.js)
import { validColdOpen } from "./coldopen.js";   // [coldopen] optional scene walk: visited station ids
import { withSecondLook, hasSecondLook, mainCount, SECOND_STATES } from "./secondlook.js";   // [secondlook] optional second cross-examination

export const RESUME_KEY = "rd_resume_v1";
export const RESUME_VERSION = 1;

const isInt = (n, lo = 0, hi = Infinity) => Number.isInteger(n) && n >= lo && n <= hi;
const isObj = o => !!o && typeof o === "object" && !Array.isArray(o);
const idList = (xs, ok) => Array.isArray(xs) && xs.every(x => typeof x === "string" && ok.has(x));
const flagMap = (m, ok) => isObj(m) && Object.entries(m).every(([k, v]) => ok.has(k) && v === true);
const countMap = (m, ok) => isObj(m) && Object.entries(m).every(([k, v]) => ok.has(k) && isInt(v, 1, 9999));

// A case is in progress (worth saving) during testimony, at the verdict, or after a mistrial (Retry is open).
export const isResumable = g => !!g && (g.phase === "testimony" || g.phase === "verdict" || (g.phase === "lost" && !g.verdict));
// Finished: won, or a verdict was chosen. Finishing clears the snapshot.
export const isFinished = g => !!g && (g.phase === "won" || (g.phase === "lost" && !!g.verdict));

// The engine state that matters for a restore (everything except caseData). Also used by tests to compare games.
export function engineState(g) {
  const c = g.cass;
  return {
    mode: typeof g.mode === "string" ? g.mode : null,
    steady: !!g.steady, steadyUsed: !!g.steadyUsed,   // [steady]
    secondLook: typeof g.secondLook === "string" ? g.secondLook : null,   // [secondlook] "pending" | "active" | "done" | "skipped" | "failed" | null (case has none)
    secondStart: Number.isInteger(g.secondStart) ? g.secondStart : null,   // [W44-A] hearts lost before the second look began
    coldOpen: g.coldOpen && Array.isArray(g.coldOpen.visited) ? [...g.coldOpen.visited] : null,   // [coldopen] visited station ids (null = never opened); never in the save code
    foundBy: { ...(g.foundBy || {}) },   // [replay] which exhibit broke each statement
    hints: g.hints ? { total: g.hints.total, by: { ...g.hints.by }, log: g.hints.log.map(x => ({ ...x })) } : null,   // [replay] hint use (src/hints.js)
    witnessIdx: g.witnessIdx, stmtIdx: g.stmtIdx, penalties: g.penalties, phase: g.phase,
    found: [...g.found], unlocked: [...g.unlocked], wrongOn: { ...g.wrongOn },
    checkpoint: { witnessIdx: g.checkpoint.witnessIdx, found: [...g.checkpoint.found] },
    cass: { uses: { bark: c.uses.bark, fetch: c.uses.fetch }, eyes: { ...c.eyes }, eyesUnlocked: { ...c.eyesUnlocked }, fetchCount: c.fetchCount },
    aideReviews: g.aideReviews ? { total: g.aideReviews.total, by: { ...g.aideReviews.by } } : null,
    aideOffered: { ...(g.aideOffered || {}) }, aideOfferBase: { ...(g.aideOfferBase || {}) },   // MD's offer: per witness index, so a resume does not re-offer
  };
}

// Screen state worth keeping (main.js): the pending "Continue" after a broken statement (hold: the witness and the
// statement just broken) and the first-case guide (statements read, Court Record opened, first contradiction found).
export function uiState({ holdWitnessId = null, holdStmtId = null, seen = [], recordOpened = false, guideSolved = false } = {}) {
  return { hold: holdWitnessId && holdStmtId ? { witnessId: holdWitnessId, stmtId: holdStmtId } : null,
    seen: [...new Set(seen)].filter(n => Number.isInteger(n)).sort((a, b) => a - b), recordOpened: !!recordOpened, guideSolved: !!guideSolved };
}

// Game (+ optional scene state, ui state) -> plain snapshot object. place: "play" (court) or "scene".
export function snapshotGame(g, sceneState = null, place = "play", ui = null) {
  const snap = { v: RESUME_VERSION, caseId: g.caseData.id, place: place === "scene" && sceneState ? "scene" : "play", game: engineState(g), scene: null, ui: ui ? uiState(ui) : null, pins: pinsSnapshot(g) };
  if (sceneState) snap.scene = { found: [...sceneState.found], revealed: [...sceneState.revealed], sniffs: sceneState.sniffs, sniffCount: sceneState.sniffCount };
  return snap;
}

// [secondlook] The saved second-look state: absent/null on a case without one (an old save of a case that has one reads as
// "pending"); otherwise one of the four states, and the witness on the stand must agree with it (recalled witness iff "active").
function validSecondLook(s, caseData) {
  const has = hasSecondLook(caseData), v = s.secondLook;
  if (!has) return v === undefined || v === null;
  const st = v === undefined || v === null ? "pending" : v;
  if (!SECOND_STATES.includes(st)) return false;
  const inside = Number.isInteger(s.witnessIdx) && s.witnessIdx >= mainCount(withSecondLook(caseData));
  if ((st === "active") !== inside) return false;
  if (st === "active" && s.phase === "verdict") return false;
  if (s.secondStart !== undefined && s.secondStart !== null && !(Number.isInteger(s.secondStart) && s.secondStart >= 0 && s.secondStart < caseData.maxPenalties)) return false;
  return true;
}

// Is this snapshot valid for this case data? (Every id must exist; every counter must be in range.)
export function validSnapshot(snap, caseData) {
  if (!isObj(snap) || snap.v !== RESUME_VERSION || !caseData || snap.caseId !== caseData.id) return false;
  const s = snap.game, ws = withSecondLook(caseData).witnesses || [];   // [secondlook] recalled witnesses count as witnesses here
  if (!isObj(s) || !isObj(s.cass) || !isObj(s.cass.uses) || !isObj(s.checkpoint)) return false;
  if (!validSecondLook(s, caseData)) return false;
  if (!validColdOpen(s.coldOpen, caseData)) return false;   // [coldopen]
  const stmtIds = new Set(ws.flatMap(w => w.statements.map(x => x.id)));
  const evIds = new Set(caseData.evidence.map(e => e.id)), wIds = new Set(ws.map(w => w.id));
  if (!isInt(s.witnessIdx, 0, ws.length - 1) || !isInt(s.stmtIdx, 0, ws[s.witnessIdx].statements.length - 1)) return false;
  if (!isInt(s.penalties, 0, caseData.maxPenalties)) return false;
  if (!["testimony", "verdict", "lost"].includes(s.phase) || (s.phase === "verdict" && !caseData.verdictOptions)) return false;
  if (s.phase === "lost" && s.penalties < caseData.maxPenalties) return false;
  if (s.phase === "testimony" && s.penalties >= caseData.maxPenalties) return false;
  if (!idList(s.found, stmtIds) || !idList(s.unlocked, evIds) || !countMap(s.wrongOn, stmtIds)) return false;
  if (!caseData.evidence.filter(e => !e.locked).every(e => s.unlocked.includes(e.id))) return false;
  if (!isInt(s.checkpoint.witnessIdx, 0, ws.length - 1) || !idList(s.checkpoint.found, stmtIds)) return false;
  const u = s.cass.uses;
  if (!isInt(u.bark, 0, 99) || !isInt(u.fetch, 0, 99) || !isInt(s.cass.fetchCount, 0, 99)) return false;
  if (!flagMap(s.cass.eyes, wIds) || !flagMap(s.cass.eyesUnlocked, wIds)) return false;
  if (s.mode !== null && s.mode !== undefined && typeof s.mode !== "string") return false;
  for (const k of ["steady", "steadyUsed"]) if (s[k] !== undefined && typeof s[k] !== "boolean") return false;   // [steady]
  if (s.foundBy !== undefined && !(isObj(s.foundBy) && Object.entries(s.foundBy).every(([k, v]) => stmtIds.has(k) && typeof v === "string" && evIds.has(v)))) return false;   // [replay] optional
  if (s.hints !== undefined && s.hints !== null) {   // [replay] optional (older saves lack it)
    const h = s.hints;
    if (!isObj(h) || !isInt(h.total, 0, 9999) || !isObj(h.by) || !Object.entries(h.by).every(([k, v]) => stmtIds.has(k) && isInt(v, 1, 3))) return false;
    if (!Array.isArray(h.log) || h.log.length > 9999 || !h.log.every(x => isObj(x) && stmtIds.has(x.stmt) && isInt(x.witness, 0, ws.length - 1) && isInt(x.level, 1, 3))) return false;
  }
  if (s.aideReviews !== null && s.aideReviews !== undefined) {
    const a = s.aideReviews;
    if (!isObj(a) || !isInt(a.total, 0, 9999) || !countMap(a.by, new Set([...stmtIds, "_done"]))) return false;
  }
  for (const k of ["aideOffered", "aideOfferBase"]) {   // optional (older saves lack them): {witnessIdx: n}
    const m = s[k];
    if (m === undefined || m === null) continue;
    if (!isObj(m) || !Object.entries(m).every(([i, v]) => isInt(+i, 0, ws.length - 1) && String(+i) === i && isInt(v, 1, 9999))) return false;
  }
  if (snap.place !== "play" && snap.place !== "scene") return false;
  if (snap.ui !== null && snap.ui !== undefined) {
    const u = snap.ui, w0 = ws[0].statements.length;
    if (!isObj(u) || typeof u.recordOpened !== "boolean" || typeof u.guideSolved !== "boolean") return false;
    if (!Array.isArray(u.seen) || !u.seen.every(n => isInt(n, 0, w0 - 1))) return false;
    if (u.hold !== null) {
      const hw = isObj(u.hold) && ws.find(w => w.id === u.hold.witnessId && w.statements.some(x => x.id === u.hold.stmtId));   // [secondlook] a recalled witness shares its id
      if (!hw || !hw.statements.some(x => x.id === u.hold.stmtId && x.contradictedBy) || !s.found.includes(u.hold.stmtId)) return false;
    }
  }
  if (snap.scene !== null && snap.scene !== undefined) {
    const sc = sceneFor(caseData.id), x = snap.scene;
    if (!sc || !isObj(x)) return false;
    const hIds = new Set(sc.hotspots.map(h => h.id));
    if (!idList(x.found, hIds) || !idList(x.revealed, hIds) || !isInt(x.sniffs, 0, 99) || !isInt(x.sniffCount, 0, 99)) return false;
  } else if (snap.place === "scene") return false;
  return true;
}

// Snapshot -> { game, sceneState, place } for this case, or null when it does not fit.
export function restoreGame(snap, caseData) {
  if (!validSnapshot(snap, caseData)) return null;
  const s = snap.game, g = createGame(caseData);
  if (s.mode) g.mode = s.mode;
  g.steady = s.steady === true; g.steadyUsed = s.steadyUsed === true || g.steady;   // [steady]
  if (Array.isArray(s.coldOpen)) g.coldOpen = { visited: [...s.coldOpen] };   // [coldopen]
  if (hasSecondLook(caseData)) { g.secondLook = s.secondLook || "pending"; if (Number.isInteger(s.secondStart)) g.secondStart = s.secondStart; }   // [secondlook]
  Object.assign(g, {
    witnessIdx: s.witnessIdx, stmtIdx: s.stmtIdx, penalties: s.penalties, phase: s.phase,
    found: [...s.found], unlocked: [...s.unlocked], wrongOn: { ...s.wrongOn },
    checkpoint: { witnessIdx: s.checkpoint.witnessIdx, found: [...s.checkpoint.found] },
  });
  g.cass = { uses: { bark: s.cass.uses.bark, fetch: s.cass.uses.fetch }, eyes: { ...s.cass.eyes }, eyesUnlocked: { ...s.cass.eyesUnlocked }, fetchCount: s.cass.fetchCount };
  if (s.foundBy) g.foundBy = { ...s.foundBy };   // [replay] old saves keep the engine's empty map
  if (s.hints) g.hints = { total: s.hints.total, by: { ...s.hints.by }, log: s.hints.log.map(x => ({ ...x })) };
  if (s.aideReviews) g.aideReviews = { total: s.aideReviews.total, by: { ...s.aideReviews.by } };
  g.pins = restorePins(snap.pins, g.caseData);   // [secondlook] g.caseData lists the recalled statements too   // optional, checked on its own: a bad list is dropped, the save still loads
  g.aideOffered = { ...(s.aideOffered || {}) }; g.aideOfferBase = { ...(s.aideOfferBase || {}) };
  let sceneState = null;
  if (snap.scene) {
    sceneState = createScene(sceneFor(caseData.id));
    Object.assign(sceneState, { found: [...snap.scene.found], revealed: [...snap.scene.revealed], sniffs: snap.scene.sniffs, sniffCount: snap.scene.sniffCount });
  }
  return { game: g, sceneState, place: snap.place === "scene" ? "scene" : "play", ui: snap.ui ? uiState({ holdWitnessId: snap.ui.hold && snap.ui.hold.witnessId, holdStmtId: snap.ui.hold && snap.ui.hold.stmtId, ...snap.ui }) : uiState() };
}

// One plain line for the menu and the live region: where the saved case stands.
export function resumeSummary(snap, caseData) {
  if (!validSnapshot(snap, caseData)) return "";
  const s = snap.game, ws = withSecondLook(caseData).witnesses, w = ws[s.witnessIdx], n = mainCount(withSecondLook(caseData));
  const hearts = `${Math.max(0, caseData.maxPenalties - s.penalties)} of ${caseData.maxPenalties} hearts left`;
  if (snap.place === "scene") return `Investigating the scene, ${snap.scene.found.length} spot${snap.scene.found.length === 1 ? "" : "s"} searched.`;
  if (s.phase === "verdict") return `Closing argument: choose your verdict. ${hearts}.`;
  if (s.phase === "lost") return `Mistrial: retry from ${ws[s.checkpoint.witnessIdx].name}.`;
  if (w.secondLook) return `Second look: ${w.name}, statement ${s.stmtIdx + 1} of ${w.statements.length}. ${hearts}.`;   // [secondlook]
  return `Witness ${s.witnessIdx + 1} of ${n}: ${w.name}, statement ${s.stmtIdx + 1} of ${w.statements.length}. ${hearts}.`;
}

// Stored text -> snapshot object (not yet checked against case data), or null. Never throws.
export function parseResume(raw) {
  if (typeof raw !== "string" || !raw) return null;
  let d;
  try { d = JSON.parse(raw); } catch (e) { return null; }
  return isObj(d) && d.v === RESUME_VERSION && typeof d.caseId === "string" ? d : null;
}

// The saved snapshot plus the index of its case in `cases`, or null (also null for an unknown case id or bad data).
export function findResume(snap, cases) {
  if (!snap) return null;
  const idx = cases.findIndex(c => c.id === snap.caseId);
  return idx >= 0 && validSnapshot(snap, cases[idx]) ? { snap, idx, caseData: cases[idx] } : null;
}

// --- storage wrappers (storage may be null, blocked or full) ---
// One save per case, at most MAX_SAVES, in one key: { v: 2, saves: { [caseId]: { at, snap } } }. The least recently
// saved case is dropped first. The old single-slot key (rd_resume_v1) is migrated into the store the first time it is read.
export const SAVES_KEY = "rd_resume_v2";
export const SAVES_VERSION = 2;
export const MAX_SAVES = 5;
let lastAt = 0;   // keeps "at" strictly increasing within a session so the order never ties

// Stored text -> { caseId: { at, snap } }; anything malformed is skipped. Never throws.
function parseSaves(raw) {
  const out = {};
  if (typeof raw !== "string" || !raw) return out;
  let d;
  try { d = JSON.parse(raw); } catch (e) { return out; }
  if (!isObj(d) || d.v !== SAVES_VERSION || !isObj(d.saves)) return out;
  for (const [id, e] of Object.entries(d.saves)) {
    if (isObj(e) && Number.isFinite(e.at) && isObj(e.snap) && e.snap.v === RESUME_VERSION && e.snap.caseId === id) out[id] = { at: e.at, snap: e.snap };
  }
  return out;
}
function writeSaves(storage, saves) {
  const keep = Object.entries(saves).sort((a, b) => b[1].at - a[1].at).slice(0, MAX_SAVES);
  storage.setItem(SAVES_KEY, JSON.stringify({ v: SAVES_VERSION, saves: Object.fromEntries(keep) }));
}
// Read the store, folding in a v1 save if one is still there (it only fills a case that has no newer save).
function readSaves(storage) {
  const saves = parseSaves(storage.getItem(SAVES_KEY));
  const raw1 = storage.getItem(RESUME_KEY);
  if (raw1 !== null) {
    const old = parseResume(raw1);
    try {
      if (old) { if (!saves[old.caseId]) saves[old.caseId] = { at: 0, snap: old }; writeSaves(storage, saves); }
      storage.removeItem(RESUME_KEY);   // migrated, or corrupt and dropped
    } catch (e) { /* keep v1 until a write works */ }
  }
  return saves;
}
// Every saved snapshot, most recently saved first (not yet checked against case data).
export function listResumes(storage) {
  try { return storage ? Object.values(readSaves(storage)).sort((a, b) => b.at - a.at).map(e => e.snap) : []; } catch (e) { return []; }
}
// The snapshot saved for one case, or (no caseId) the most recently saved one, or null.
export function loadResume(storage, caseId) {
  const all = listResumes(storage);
  return (caseId === undefined ? all[0] : all.find(s => s.caseId === caseId)) || null;
}
// The most recent save that is still valid for the current cases (optionally for one case id).
export function latestResume(storage, cases, caseId) {
  for (const s of listResumes(storage)) { if (caseId !== undefined && s.caseId !== caseId) continue; const r = findResume(s, cases); if (r) return r; }
  return null;
}
// true = written. false = storage missing or refused (the UI then warns that progress cannot be saved).
export function saveResume(storage, snap) {
  try {
    if (!storage || !isObj(snap) || typeof snap.caseId !== "string") return false;
    const saves = readSaves(storage);
    lastAt = Math.max(Date.now(), lastAt + 1, ...Object.values(saves).map(e => e.at + 1));
    saves[snap.caseId] = { at: lastAt, snap };
    writeSaves(storage, saves);
    return true;
  } catch (e) { return false; }
}
// Remove one case's save (caseId) or every save (no caseId).
export function clearResume(storage, caseId) {
  try {
    if (!storage) return true;
    if (caseId === undefined) { storage.removeItem(SAVES_KEY); storage.removeItem(RESUME_KEY); return true; }
    const saves = readSaves(storage);
    delete saves[caseId];
    writeSaves(storage, saves);
    return true;
  } catch (e) { return false; }
}
