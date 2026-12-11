// [onboard] W51-C First-minute helpers for a first-time player. Pure (no DOM); the only storage access is the try/catch'd flag.
// Everything here is optional, local-only and collects nothing. See docs/ONBOARDING.md.
//   1. "How this works" card (shown once after the 18+ gate, reachable later from How to play).
//   2. Session-length line per case (formula below, no wall-clock measurement).
//   3. "What you did not try" cue on the end screen (neutral, no tallies, no win/lose words).
import { esc } from "./view.js";
import { isChildCase, hitTopics } from "./detail.js";
import { hasRoles, roleMembers, roleLabelOf } from "./roles.js";
import { hasSecondLook } from "./secondlook.js";
import { isSoberRecord } from "./recap.js";

// Seen flag. Deliberately NOT in src/savecode.js SETTING_KEYS: a save code never carries it (test/onboard.test.js).
export const ONBOARD_KEY = "rd_onboard_v1";
export function onboardSeen(store) { try { return !!store && store.getItem(ONBOARD_KEY) === "1"; } catch (e) { return false; } }
export function markOnboardSeen(store) { try { if (store) store.setItem(ONBOARD_KEY, "1"); } catch (e) { /* storage blocked: the card shows again next visit */ } }

export const ONBOARD_TITLE = "How this works";
export const ONBOARD_LINES = [
  ["Hearts", "A wrong Present costs one heart. Lose them all and you can retry from the last witness."],
  ["Hint", "Stuck? Tap Hint (or press H). A Hint is free and never costs a heart."],
  ["Notebook", "The Notebook is in the case file. Your notes stay on this device only."],
  ["Save and Continue", "Your place is saved as you play. Choose Menu, then Save and exit. Pick Continue on the main menu later."],
  ["Steady mode", "Steady mode is under Text size and speed, and in the Menu during a case. It makes wrong Presents free. You still see why they were wrong."],
  ["Skip", "Intros and comics can be skipped at any time."],
];
export const ONBOARD_LIVE_OPEN = "How this works. Six short notes. Got it closes this.";
export const ONBOARD_LIVE_CLOSE = "How this works closed";

// The dialog body (the overlay and focus handling are main.js's shared dialog code: Escape and Got it both close it, focus returns).
export function onboardHtml() {
  return `<h2 id="onboard-title" tabindex="-1">${esc(ONBOARD_TITLE)}</h2><p class="note">Optional. You can read this again from How to play.</p>`
    + `<dl class="onboard-list">${ONBOARD_LINES.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`
    + `<div class="row"><button data-help-close data-onboard-got class="primary">Got it</button></div>`;
}
// Button shown inside the How to play dialog.
export const onboardButtonHtml = () => `<button data-onboard-open>${esc(ONBOARD_TITLE)}</button>`;

// ---- 2. Session length -------------------------------------------------------------------------------------------
// FORMULA (documented in docs/ONBOARDING.md): with S = statements and K = contradictions to expose across the case's main
// witnesses (the optional second look is not counted), minutes = S + K (about one minute to read or press each statement and one
// more to find each contradiction), rounded to the nearest 5, never below 5 and never above 60. No clock is read anywhere.
export function caseCounts(c) {
  const ws = ((c && c.witnesses) || []).filter(w => w && !w.secondLook);
  let S = 0, K = 0;
  for (const w of ws) for (const s of w.statements || []) { S++; if (s && s.contradictedBy) K++; }
  return { S, K };
}
export function sessionMinutes(c) {
  const { S, K } = caseCounts(c);
  return Math.max(5, Math.min(60, Math.round((S + K) / 5) * 5));
}
// Plain, neutral wording for every case alike (child-victim and sober cases included).
// A rough guide only: it ignores intro comics, the scene, the cold open and the second look.
export function sessionLine(c) { return `Roughly ${sessionMinutes(c)} minutes. Save and exit any time.`; }
// For a role group the cases differ a little: show the longest of its roles.
export function sessionLineFor(cases, i) {
  const ms = hasRoles(cases[i]) ? roleMembers(cases, i) : [i];
  const m = Math.max(...ms.map(k => sessionMinutes(cases[k])));
  return `Roughly ${m} minutes. Save and exit any time.`;
}
export const sessionHtml = line => `<div class="session-line note">${esc(line)}</div>`;

// ---- 3. What you did not try -------------------------------------------------------------------------------------
// g = the finished game, cases = registry, progress = { caseId: result } (src/progress.js; the current run is already recorded).
// Only two kinds of line: "Another role: X" and "The second look". Nothing about hints or Steady mode (that would rank how you played).
// Child-victim cases, cases with an avoided topic and sober (real-case) records get role mentions only (src/recap.js isSoberRecord).
export const NOT_TRIED_HEADING = "What you did not try";
export function notTriedLines(g, cases, progress = {}, off = []) {
  const c = g && g.caseData; if (!c || !Array.isArray(cases)) return [];
  const out = [];
  const base = cases.find(x => x && x.id === c.id) || c;   // g.caseData may be the second-look copy; roles come from the registry
  if (hasRoles(base)) {
    const i = cases.indexOf(base);
    for (const k of roleMembers(cases, i)) {
      const m = cases[k];
      if (m.id !== base.id && !(progress && progress[m.id])) out.push(`Another role: ${roleLabelOf(m)}`);
    }
  }
  if (isChildCase(c) || hitTopics(c, off || []).length > 0 || isSoberRecord(c)) return out;
  if (hasSecondLook(base) && g.secondLook === "skipped") out.push("The second look");
  return out;
}
export function notTriedHtml(g, cases, progress, off) {
  const lines = notTriedLines(g, cases, progress, off);
  if (!lines.length) return "";
  return `<section class="not-tried"><h2>${NOT_TRIED_HEADING}</h2><p class="note">Optional ideas for another time. Nothing here is needed.</p>`
    + `<ul class="not-tried-list">${lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul></section>`;
}
