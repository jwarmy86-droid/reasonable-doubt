// Courtroom drama helpers: tension level, screen shake and a witness "break" reaction line.
// Pure and DOM-light: everything except applyShake is plain logic; applyShake is guarded for no DOM (node tests).
import { tensionFromPenalties } from "./audio.js";
import { requiredContradictions } from "./engine.js";

export const SHAKE_CLASS = "shake";
export const SHAKE_MS = 350;

const clamp01 = x => (Number.isFinite(x) ? Math.min(1, Math.max(0, x)) : 0);

// Progress through the case: share of required contradictions already exposed (0..1).
export function progressFor(game) {
  if (!game || !game.caseData) return 0;
  let need = [];
  try { need = requiredContradictions(game.caseData); } catch (e) { return 0; }
  if (!need.length) return 0;
  const found = new Set(game.found || []);
  return need.filter(id => found.has(id)).length / need.length;
}

// Tension 0..1 for the drone: mostly penalty pressure, plus a little build-up as the case nears its end.
// Calm (0) outside testimony except a loss, which is full pressure.
export function tensionFor(game) {
  if (!game || !game.caseData) return 0;
  if (game.phase === "lost") return 1;
  if (game.phase && game.phase !== "testimony") return 0;
  const pressure = tensionFromPenalties(game.penalties, game.caseData.maxPenalties);
  return clamp01(Math.max(pressure, 0.75 * pressure + 0.3 * progressFor(game)));
}

// Class to add for a shake; '' when the player prefers reduced motion.
export const shakeClass = reducedMotion => (reducedMotion ? "" : SHAKE_CLASS);

// Generic witness break reactions (no historical claims). A case or statement may supply its own
// breakLines / breakLine to override these.
export const BREAK_LINES = [
  "...!",
  "That... that is not what I meant.",
  "I... I must have been mistaken.",
  "N-no! That cannot be right...",
  "I... I need a moment.",
  "Wait... let me think about that again.",
  "...I may have spoken too quickly.",
];

// Stable small hash so the same statement always gets the same line (no randomness = testable).
function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

export function breakLine(caseData, statement) {
  if (statement && typeof statement.breakLine === "string" && statement.breakLine) return statement.breakLine;
  const pool = caseData && Array.isArray(caseData.breakLines) && caseData.breakLines.length ? caseData.breakLines : BREAK_LINES;
  const key = `${(caseData && caseData.id) || ""}/${(statement && statement.id) || ""}`;
  return pool[hash(key) % pool.length];
}

// Add the shake class for SHAKE_MS, then remove it. Restarts cleanly if called again mid-shake.
// Returns true when a shake was started. Guarded: no element / no classList / reduced motion -> false.
export function applyShake(el, { reducedMotion = false, ms = SHAKE_MS, setTimer = (f, t) => setTimeout(f, t) } = {}) {
  const cls = shakeClass(reducedMotion);
  if (!cls || !el || !el.classList) return false;
  try {
    el.classList.remove(cls);
    void el.offsetWidth;   // force reflow so the animation restarts
    el.classList.add(cls);
    setTimer(() => { try { el.classList.remove(cls); } catch (e) { /* element gone */ } }, ms);
    return true;
  } catch (e) { return false; }
}
