// Steady mode: an accessibility assist. Wrong presents still show their "why that was wrong" text and still count
// toward hints and the MD offer, but cost no hearts, so the case can never reach the "lost" phase.
// Saved as rd_steady ("on" / "off"); storage helpers swallow every error. Can be switched mid-case.
export const STEADY_KEY = "rd_steady";
export const STEADY_LABEL = "Steady";
export const STEADY_NOTE = "Steady mode is on: wrong presents cost no hearts.";

export function loadSteady(storage) {
  try { return !!storage && storage.getItem(STEADY_KEY) === "on"; } catch (e) { return false; }
}
export function saveSteady(storage, on) {
  try { if (storage) storage.setItem(STEADY_KEY, on ? "on" : "off"); return true; } catch (e) { return false; }
}

// Turn Steady on/off for a game. steadyUsed stays true once it was on at any point (the result is tagged from it).
export function setSteady(g, on) {
  if (!g) return g;
  g.steady = !!on;
  if (on) g.steadyUsed = true;
  return g;
}

// Hearts strip with the dimmed look + small label (view.js heartsHtml stays the default).
export function steadyHeartsHtml(max, used) {
  const left = Math.max(0, max - used);
  return `<div class="hearts steady" role="img" aria-label="${left} of ${max} penalty hearts left. ${STEADY_NOTE}">${"♥".repeat(left)}${"♡".repeat(max - left)}<span class="steady-tag" aria-hidden="true">${STEADY_LABEL}</span></div>`;
}

export const steadyButtonHtml = on =>
  `<button data-steady aria-pressed="${!!on}" title="Wrong presents cost no hearts. You still see why they were wrong.">Steady mode: ${on ? "On" : "Off"}</button>`;
