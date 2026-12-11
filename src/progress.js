// Light progress memory: the best result reached per case (win > partial > lose), kept in localStorage.
// Pure helpers (parse / validate / merge) so they unit test; storage access is wrapped in try/catch and
// any corrupt or unexpected data simply reads as "nothing played yet".
export const PROGRESS_KEY = "rd_progress_v1";
export const PROGRESS_VERSION = 1;
const RANK = { lose: 1, reviewed: 2, partial: 3, win: 4 };   // [history] "reviewed": a Case review played to the real verdict
export const RESULTS = Object.keys(RANK);
const ID = /^[\w.-]{1,64}$/;   // case ids look like "borden-1893"

export const isResult = r => typeof r === "string" && Object.prototype.hasOwnProperty.call(RANK, r);

// Keep the better of two results; unknown values count as "not played".
export function mergeBest(a, b) {
  const ra = isResult(a) ? RANK[a] : 0, rb = isResult(b) ? RANK[b] : 0;
  if (!ra && !rb) return null;
  return ra >= rb ? a : b;
}

// Only well-formed entries survive: {caseId: "win" | "partial" | "lose"}.
export function validateProgress(obj) {
  const out = {};
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
  for (const [id, r] of Object.entries(obj)) if (ID.test(id) && isResult(r)) out[id] = r;
  return out;
}

// Stored text -> map. Never throws: wrong version, bad JSON or wrong shape all give {}.
export function parseProgress(raw) {
  if (typeof raw !== "string" || !raw) return {};
  let data;
  try { data = JSON.parse(raw); } catch (e) { return {}; }
  if (!data || typeof data !== "object" || data.v !== PROGRESS_VERSION) return {};
  return validateProgress(data.best);
}

// [history] modes: optional {caseId: "review" | "free"} kept beside "best" in the same stored object.
const MODE_VALUES = ["review", "free"];
export function validateModes(obj) {
  const out = {};
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
  for (const [id, m] of Object.entries(obj)) if (ID.test(id) && MODE_VALUES.includes(m)) out[id] = m;
  return out;
}
export function parseModes(raw) {
  if (typeof raw !== "string" || !raw) return {};
  let data;
  try { data = JSON.parse(raw); } catch (e) { return {}; }
  if (!data || typeof data !== "object" || data.v !== PROGRESS_VERSION) return {};
  return validateModes(data.mode);
}

// [introflow] intro: optional {caseId: true} = the comic intro was seen (a replay then offers "Skip intro" first).
export function validateIntroSeen(obj) {
  const out = {};
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
  for (const [id, v] of Object.entries(obj)) if (ID.test(id) && v === true) out[id] = true;
  return out;
}
export function parseIntroSeen(raw) {
  if (typeof raw !== "string" || !raw) return {};
  let data;
  try { data = JSON.parse(raw); } catch (e) { return {}; }
  if (!data || typeof data !== "object" || data.v !== PROGRESS_VERSION) return {};
  return validateIntroSeen(data.intro);
}

// [steady] steady: optional {caseId: true} = the best result was reached with Steady mode on (neutral "Solved (Steady)" badge).
export const validateSteady = validateIntroSeen;
export function parseSteady(raw) {
  if (typeof raw !== "string" || !raw) return {};
  let data;
  try { data = JSON.parse(raw); } catch (e) { return {}; }
  if (!data || typeof data !== "object" || data.v !== PROGRESS_VERSION) return {};
  return validateSteady(data.steady);
}

// [replay] rec: optional {caseId: {result, steady, hints, hearts, max}} = the most recent finished run of each case (neutral record line).
const isCount = n => Number.isInteger(n) && n >= 0 && n <= 9999;
export function validateRecord(r) {
  if (!r || typeof r !== "object" || Array.isArray(r) || !isResult(r.result) || typeof r.steady !== "boolean") return null;
  if (!isCount(r.hints) || !isCount(r.hearts) || !isCount(r.max) || r.hearts > r.max) return null;
  return { result: r.result, steady: r.steady, hints: r.hints, hearts: r.hearts, max: r.max };
}
export function validateRecords(obj) {
  const out = {};
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
  for (const [id, r] of Object.entries(obj)) { const v = ID.test(id) && validateRecord(r); if (v) out[id] = v; }
  return out;
}
export function parseRecords(raw) {
  if (typeof raw !== "string" || !raw) return {};
  let data;
  try { data = JSON.parse(raw); } catch (e) { return {}; }
  if (!data || typeof data !== "object" || data.v !== PROGRESS_VERSION) return {};
  return validateRecords(data.rec);
}
export const serializeProgress = (map, modes, intro, steady, rec) => {
  const mode = validateModes(modes), seen = validateIntroSeen(intro), st = validateSteady(steady), rc = validateRecords(rec), out = { v: PROGRESS_VERSION, best: validateProgress(map) };
  if (Object.keys(rc).length) out.rec = rc;
  if (Object.keys(mode).length) out.mode = mode;
  if (Object.keys(seen).length) out.intro = seen;
  if (Object.keys(st).length) out.steady = st;
  return JSON.stringify(out);
};

// New map with the result merged in (the input is not changed).
export function recordResult(map, caseId, result) {
  const out = validateProgress(map);
  if (!ID.test(String(caseId)) || !isResult(result)) return out;
  out[caseId] = mergeBest(out[caseId], result);
  return out;
}

// --- storage wrappers (storage may be null, blocked or full) ---
export function loadProgress(storage) {
  try { return storage ? parseProgress(storage.getItem(PROGRESS_KEY)) : {}; } catch (e) { return {}; }
}
export function saveProgress(storage, map, steady) {   // keeps any saved modes and seen intros; steady (map) replaces the tags when given
  try { if (storage) { const raw = storage.getItem(PROGRESS_KEY); storage.setItem(PROGRESS_KEY, serializeProgress(map, parseModes(raw), parseIntroSeen(raw), steady === undefined ? parseSteady(raw) : steady, parseRecords(raw))); } return true; } catch (e) { return false; }
}
export function loadSteadyTags(storage) {
  try { return storage ? parseSteady(storage.getItem(PROGRESS_KEY)) : {}; } catch (e) { return {}; }
}
// New steady-tag map after a result: an improved best takes this run's tag; an equal result keeps the tag only if
// that run was also Steady; a worse result changes nothing. prev/next = best-result maps before/after recordResult.
export function updateSteadyTags(tags, prev, next, caseId, result, steady) {
  const out = validateSteady(tags), id = String(caseId);
  if (!ID.test(id) || !isResult(result)) return out;
  if (next[id] !== prev[id]) { if (steady) out[id] = true; else delete out[id]; }
  else if (next[id] === result && !steady) delete out[id];
  return out;
}
export function loadRecords(storage) {
  try { return storage ? parseRecords(storage.getItem(PROGRESS_KEY)) : {}; } catch (e) { return {}; }
}
// [replay] Keep the latest record for a case beside the best results (local storage only; false when storage refuses).
export function saveRecord(storage, caseId, record) {
  try {
    const v = validateRecord(record);
    if (!storage || !ID.test(String(caseId)) || !v) return false;
    const raw = storage.getItem(PROGRESS_KEY), cur = parseRecords(raw);
    if (JSON.stringify(cur[caseId]) === JSON.stringify(v)) return true;
    storage.setItem(PROGRESS_KEY, serializeProgress(parseProgress(raw), parseModes(raw), parseIntroSeen(raw), parseSteady(raw), { ...cur, [caseId]: v }));
    return true;
  } catch (e) { return false; }
}
export function loadModes(storage) {
  try { return storage ? parseModes(storage.getItem(PROGRESS_KEY)) : {}; } catch (e) { return {}; }
}
// Remember the mode last chosen for a case (keeps the best results).
export function saveMode(storage, caseId, mode) {
  try {
    if (!storage || !ID.test(String(caseId)) || !MODE_VALUES.includes(mode)) return false;
    const raw = storage.getItem(PROGRESS_KEY);
    storage.setItem(PROGRESS_KEY, serializeProgress(parseProgress(raw), { ...parseModes(raw), [caseId]: mode }, parseIntroSeen(raw), parseSteady(raw), parseRecords(raw)));
    return true;
  } catch (e) { return false; }
}
// [introflow] Seen intros: {caseId: true}. markIntroSeen keeps the best results and modes.
export function loadIntroSeen(storage) {
  try { return storage ? parseIntroSeen(storage.getItem(PROGRESS_KEY)) : {}; } catch (e) { return {}; }
}
export function markIntroSeen(storage, caseId) {
  try {
    if (!storage || !ID.test(String(caseId))) return false;
    const raw = storage.getItem(PROGRESS_KEY);
    storage.setItem(PROGRESS_KEY, serializeProgress(parseProgress(raw), parseModes(raw), { ...parseIntroSeen(raw), [caseId]: true }, parseSteady(raw), parseRecords(raw)));
    return true;
  } catch (e) { return false; }
}
export function clearProgress(storage) {
  try { if (storage) storage.removeItem(PROGRESS_KEY); return true; } catch (e) { return false; }
}

// Save-and-resume of the case in progress (one snapshot, key "rd_resume_v1"): logic lives in src/resume.js.
export { RESUME_KEY, SAVES_KEY, MAX_SAVES, listResumes, latestResume, loadResume, saveResume, clearResume, snapshotGame, restoreGame, findResume, isResumable, isFinished, resumeSummary } from "./resume.js";

// Menu badge for a best result; "" when never played.
export const PROGRESS_LABELS = { win: "Solved", partial: "Doubt", lose: "Lost", reviewed: "Reviewed" };
// [W44-A] framed = a real-case role whose real verdict stands: "Doubt" would be wrong, so a partial reads "Partial".
export function progressBadgeHtml(result, steady = false, framed = false) {
  if (!isResult(result)) return "";
  const label = (framed && result === "partial" ? "Partial" : PROGRESS_LABELS[result]) + (steady ? " (Steady)" : "");   // [steady] neutral wording
  return `<span class="progress-badge ${result}" title="Best result: ${label}" aria-label="Best result: ${label}">${label}</span>`;
}
