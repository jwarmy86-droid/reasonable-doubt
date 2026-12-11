// Guided tutorial and "keep the statement on screen" helpers. Pure (no DOM) so they unit test.
import { esc } from "./view.js";

// The three guided steps for the first case. They advance as the player does each one.
export const GUIDE_STEPS = [
  "Tap Next to read all statements.",
  "Open Record to look at your evidence.",
  "Present on the one that clashes: find the statement your evidence contradicts, tap Present and choose it.",
];

// state: { seen: number (statements read), total: number, record: bool (Record opened), solved: bool }.
// Returns the index of the first step not done yet; GUIDE_STEPS.length means the guide is finished.
export function guideStep({ seen = 0, total = 1, record = false, solved = false } = {}) {
  if (solved) return GUIDE_STEPS.length;
  if (seen < total) return 0;
  if (!record) return 1;
  return 2;
}

// Text of the current step, with the reading count on step 1.
export function guideText(step, seen, total) {
  if (step >= GUIDE_STEPS.length) return "";
  const t = GUIDE_STEPS[step];
  return step === 0 ? `${t} (${Math.min(seen, total)} of ${total} read)` : t;
}

// Nudge under the dialogue until every statement of the first witness has been read.
export const NUDGE = "Tap Next to read every statement";
export function nudgeText(seen, total) {
  return seen < total ? `${NUDGE} (${seen} of ${total} read).` : "";
}

// Compact "Statement N of M" line shown above replies, so the statement never disappears.
export function statementLineHtml(idx, total, text) {
  return `<div class="stmt-line"><span class="stmt-n">Statement ${idx + 1} of ${total}:</span> &ldquo;${esc(text)}&rdquo;</div>`;
}

// ---------------------------------------------------------------------------------------------------------
// [guide] W26-B "Guided first trial": a short, skippable practice shown ONCE on the first fiction case a new
// player opens (never on a real case; the Case 0 tutorial has its own coach in src/tutorial.js and no Hint).
// It teaches Press, Hint (H), the Court Record, the hearts and Present, each step advancing as the player does it.
// Pure state and HTML here (unit tested in test/guide.test.js); src/main.js has the small [guide] hooks, and the
// note is drawn with the tutorial's helpers (placeCoach in src/tutorial.js), so text size and layout match.
// Dismissal (Skip guide, or finishing) is remembered in localStorage under GUIDE_KEY, every access in try/catch.
export const GUIDE_KEY = "rd_guided_trial_v1";
export const SKIP_GUIDE = "Skip guide";

// where: screen key -> selector (first visible match is outlined). on: the event that completes the step.
// "ack" steps cannot be detected (reading the hearts): the note has a "Got it" button.
export const PRACTICE_STEPS = [
  { id: "press", on: "press", where: { play: "[data-press]" },
    text: "Tap Press to make the witness say more. Pressing is free, so try it on any statement." },
  { id: "hint", on: "hint", where: { play: "[data-hint]" }, needs: "hint",
    text: "Stuck? Tap Hint, or press H. A Hint is free and never costs a heart. Each tap gives a little more help." },
  { id: "record", on: "record", where: { play: "[data-record]" },
    text: "Tap Record to open the Court Record: the evidence you hold. Look for an item that clashes with a statement." },
  { id: "hearts", on: "ack", where: { play: ".hearts" },
    text: "These are your hearts. A wrong Present costs one. Lose them all and the trial ends, but you can retry from the last witness." },
  { id: "present", on: "present", where: { play: "[data-evid]", present: "[data-present]" },
    text: "Find the statement your evidence contradicts, tap Present and choose the record that breaks it." },
];

export const createPractice = () => ({ seen: [], off: false, skipped: false, complete: false });
const done = (st, s) => st.seen.includes(s.on === "ack" ? "ack:" + s.id : s.on);
const add = (st, e) => { if (!st.seen.includes(e)) st.seen.push(e); };

// ctx.hint = whether the Hint button exists right now; a step that needs it is passed over while it does not.
export function practiceStep(st, ctx = {}) {
  if (!st || st.off) return null;
  return PRACTICE_STEPS.find(s => !done(st, s) && !(s.needs === "hint" && ctx.hint === false)) || null;
}
function finishIf(st, ctx) { if (!practiceStep(st, ctx)) { st.off = true; st.complete = true; } }

// What the player did: "press" | "hint" | "record" | "present" (any Present, right or wrong).
export function practiceEvent(st, e, ctx = {}) {
  if (!st || st.off || !e) return st;
  add(st, e); finishIf(st, ctx); return st;
}
// The game state: ctx { screen: "play" | "record" | "present" ..., hint: bool, presented: bool }.
export function practiceSync(st, ctx = {}) {
  if (!st || st.off) return st;
  if (ctx.screen === "record" || ctx.screen === "present") add(st, "record");
  if (ctx.presented) add(st, "present");
  finishIf(st, ctx); return st;
}
export function practiceAck(st, ctx = {}) {
  const s = practiceStep(st, ctx);
  if (s && s.on === "ack") add(st, "ack:" + s.id);
  finishIf(st, ctx); return st;
}
export function practiceSkip(st) { if (st) { st.off = true; st.skipped = true; } return st; }

// { step, n, total, label, text, selector, ack } for this screen, or null (no target here: nothing is drawn).
export function practiceTip(st, screenKey, ctx = {}) {
  const s = practiceStep(st, ctx);
  if (!s || !s.where[screenKey]) return null;
  const steps = PRACTICE_STEPS.filter(x => !(x.needs === "hint" && ctx.hint === false));
  const n = steps.indexOf(s) + 1;
  return { step: s, n, total: steps.length, label: `Practice: step ${n} of ${steps.length}`, text: s.text, selector: s.where[screenKey], ack: s.on === "ack" };
}
// Same markup shape as the tutorial note (class coach-tip), with its own Skip guide and Got it controls.
export function practiceTipHtml(tip) {
  return `<div class="coach-tip guide-tip" role="region" aria-label="${esc(tip.label)}" data-guide-step="${esc(tip.step.id)}">
    <p class="coach-n">${esc(tip.label)}</p><p class="coach-text" id="coach-text">${esc(tip.text)}</p>
    <div class="coach-row">${tip.ack ? `<button data-guide-ack class="primary">Got it</button>` : ""}<button data-guide-skip>${SKIP_GUIDE}</button></div></div>`;
}

// Should the practice start for this case? Fiction track only, never the tutorial or a real case, and only the
// case firstIdx (the tutorial's "first case", src/tutorial.js firstCaseIndex).
export function practiceEligible(c, firstIdx, idx) {
  return !!c && c.track === "fiction" && c.tutorial !== true && idx === firstIdx && firstIdx >= 0;
}

// Remembered dismissal (skip or finish). `store` is window.localStorage or null.
export function guideDismissed(store) { try { return !!store && store.getItem(GUIDE_KEY) === "1"; } catch (e) { return false; } }
export function dismissGuide(store) { try { if (store) store.setItem(GUIDE_KEY, "1"); } catch (e) { /* storage blocked: the guide shows again next visit */ } }
