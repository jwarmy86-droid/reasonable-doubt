// [history] Play modes for historical cases and the "What really happened" screen. Pure logic + HTML (no DOM).
// Real-event cases (track "historical", the default, or "modern") are archived cases Jeri & Cass reopen; the courtroom
// is a reconstruction. The player picks a mode on the content notice:
//   "review": Case review (history) - the archived record; the verdict is locked to history.realVerdict.
//   "free":   Your way - a live courtroom; which verdicts can be argued depends on how the player did.
// Fiction cases have no modes and no What-really-happened screen.
// case.history = { framing, realVerdict, headline, outcome, whatHappened: [..], sources: [..] }
import { esc, trackKey } from "./view.js";
import { requiredContradictions } from "./engine.js";
import { hasComic, comicHtml, comicProblems, artResolver, comicSteps, comicDone } from "./comic.js";
import { endCardHtml } from "./endcard.js";   // [endcard] optional help-line card after the account
export { comicProblems };

export const MODE_IDS = ["review", "free"];
export const MODES = {
  review: { label: "Case review (history)", short: "Case review",
    note: "Review the archived record with Cass. The verdict is locked to what really happened." },
  free: { label: "Your way", short: "Your way",
    note: "A live courtroom: how well you argue decides which verdicts you can reach." },
};
export const REVIEW_HEADER = "Case review - the archived record";
export const FROM_RECORD = "From the record";
export const WHAT_WE_KNOW = "What we know now";
export const REVIEW_LOCK_NOTE = "Case review: the real court's verdict";
export const REVIEW_LOCKED_NOTE = "Locked in Case review: not the real court's verdict.";
export const FREE_LOCK_NOTE = "Expose every contradiction to make this argument.";
export const HALF_LOCK_NOTE = "Expose at least half of the contradictions to make this argument.";
export const ARGUE_EARLY_LABEL = "Make your closing argument now";
export const NO_HISTORY_NOTE = "History notes coming soon";

// "Historical" here means real events: the 1890s-1920s cases AND the modern track (Bundy, Wright, Dahmer, Sutcliffe).
// Both get the play modes, the framing and What really happened; only fiction does not. The menu heading is trackLabel.
export const isHistorical = c => !!c && trackKey(c) !== "fiction";
export const isMode = m => typeof m === "string" && MODE_IDS.includes(m);
const str = v => typeof v === "string" && v.trim() !== "";
const strList = v => Array.isArray(v) && v.length > 0 && v.every(str);

// Problems with case.history, as short messages ([] = fine). Used by tools/check.mjs [history-shape].
export function historyProblems(c) {
  const h = c && c.history, out = [];
  if (!h || typeof h !== "object" || Array.isArray(h)) return ["history must be an object"];
  for (const k of ["framing", "realVerdict", "headline", "outcome"]) if (!str(h[k])) out.push(`history.${k} must be a non-empty string`);
  for (const k of ["whatHappened", "sources"]) if (!strList(h[k])) out.push(`history.${k} must be a non-empty array of strings`);
  const opts = Array.isArray(c.verdictOptions) ? c.verdictOptions : [];
  if (str(h.realVerdict) && !opts.some(o => o.id === h.realVerdict))
    out.push(`history.realVerdict "${h.realVerdict}" matches no verdictOptions id`);
  return out;
}

// Usable history: a historical case whose history passes the shape check.
export const hasHistory = c => isHistorical(c) && !!c.history && historyProblems(c).length === 0;

// Mode buttons for the content notice ([] for fiction). Case review is disabled until history notes exist.
export function modeOptions(c) {
  if (!isHistorical(c)) return [];
  const ok = hasHistory(c) && Array.isArray(c.verdictOptions) && c.verdictOptions.length > 0;
  return [
    { id: "review", ...MODES.review, disabled: !ok, disabledNote: ok ? "" : NO_HISTORY_NOTE },
    { id: "free", ...MODES.free, disabled: false, disabledNote: "" },
  ];
}

// The mode actually in force: null for fiction; review only when it can be played; otherwise free.
export function effectiveMode(c, mode) {
  if (!isHistorical(c)) return null;
  const review = modeOptions(c).find(o => o.id === "review");
  return mode === "review" && review && !review.disabled ? "review" : "free";
}

// How the player did, from a game (or a plain {found, required} object).
export function performance(g) {
  if (!g || !g.caseData) return { found: 0, required: 0, all: false };
  const req = requiredContradictions(g.caseData);
  const found = req.filter(id => (g.found || []).includes(id)).length;
  return { found, required: req.length, all: found === req.length };
}

// Why each verdict option is locked: { optionId: note } (no entry = selectable).
//   review: every option except history.realVerdict.
//   free (and fiction, which plays the same way): "win" options need every contradiction exposed,
//   "partial" options need at least half; "lose" options are always open. If that would leave nothing
//   to choose (a case without a lose option), the lowest tier present opens so the player is never stuck.
export function verdictLocks(c, mode, perf = { all: true }) {
  const opts = (c && Array.isArray(c.verdictOptions)) ? c.verdictOptions : [];
  const out = {};
  if (effectiveMode(c, mode) === "review") {
    for (const o of opts) if (o.id !== c.history.realVerdict) out[o.id] = REVIEW_LOCKED_NOTE;
    return out;
  }
  const all = !perf || !!perf.all;
  const half = all || (perf.required > 0 ? perf.found * 2 >= perf.required : true);
  for (const o of opts) {
    if (o.result === "win" && !all) out[o.id] = FREE_LOCK_NOTE;
    else if (o.result === "partial" && !half) out[o.id] = HALF_LOCK_NOTE;
  }
  if (opts.length && opts.every(o => out[o.id])) {
    const tier = opts.some(o => o.result === "partial") ? "partial" : "win";
    for (const o of opts) if (o.result === tier) delete out[o.id];
  }
  return out;
}

// [history] Your way only: close the case early. Available during testimony once at least one contradiction
// is exposed; Case review follows the record and never argues early.
export function canArgueEarly(g, mode) {
  if (!g || !g.caseData || g.phase !== "testimony" || !Array.isArray(g.caseData.verdictOptions) || !g.caseData.verdictOptions.length) return false;
  if (effectiveMode(g.caseData, mode) !== "free") return false;
  return performance(g).found >= 1;
}
// Moves the game straight to the verdict stage (the engine's chooseVerdict then works as usual). true if it did.
export function argueEarly(g, mode) {
  if (!canArgueEarly(g, mode)) return false;
  g.phase = "verdict"; g.arguedEarly = true;
  return true;
}
// One line for the verdict screen when the player closed early ("" otherwise).
export function earlyNote(g) {
  const p = performance(g);
  return p.all ? "" : `You closed early: ${p.found} of ${p.required} contradictions exposed. Stronger arguments need more.`;
}

// Result recorded for a finished case: a Case review always counts as "reviewed" (it follows the record).
export const finishedResult = (c, mode, verdictResult) => effectiveMode(c, mode) === "review" ? "reviewed" : verdictResult;

// Case review may only end on the real verdict: true when a game (fresh, saved or retried) breaks that rule.
export function reviewViolation(g, mode) {
  if (!g || !g.caseData || effectiveMode(g.caseData, mode) !== "review" || !g.verdict) return false;
  return g.verdict.id !== g.caseData.history.realVerdict;
}

// Ids of the verdict options the player may choose.
export function allowedVerdicts(c, mode, perf) {
  const locks = verdictLocks(c, mode, perf);
  return ((c && c.verdictOptions) || []).map(o => o.id).filter(id => !locks[id]);
}

// Shown on the content notice above the mode chooser.
export function framingHtml(c) {
  if (!isHistorical(c)) return "";
  const f = c.history && str(c.history.framing) ? c.history.framing
    : "Archived case: Jeri and Cass reopen the real record. What follows is a reconstruction.";
  return `<p class="framing">${esc(f)}</p>`;
}

// Mode chooser: two case-file "cover" card buttons (label + note inside the button); a card starts the case.
// opts.scene: the case has an optional scene, shown as a small toggle ("Investigate the scene first") above the
// cards; opts.sceneFirst: that toggle is on. chosen: the mode played last time (marked "Last played"). "" for fiction.
export function modeChooserHtml(c, chosen, opts = {}) {
  const list = modeOptions(c);
  if (!list.length) return "";
  // Below the two cards, drawn as a checkbox (the box shows a tick when pressed); still a toggle button with aria-pressed.
  const toggle = opts.scene ? `<button class="scene-toggle" data-scene-first aria-pressed="${!!opts.sceneFirst}"><span class="st-box" aria-hidden="true">${opts.sceneFirst ? "&#10003;" : ""}</span>Investigate the scene first (optional)</button>` : "";
  return `<div class="mode-wrap"><div class="mode-chooser" role="group" aria-label="Choose how to play: each starts the case">${list.map(o => {
    const note = o.disabled ? o.disabledNote : o.note;
    return `<button class="mode-card mode-${o.id}" data-mode="${o.id}" ${o.disabled ? "disabled" : ""}><span class="mc-label">${esc(o.label)}</span>`
      + `<span class="mc-note">${esc(note)}</span>${chosen === o.id && !o.disabled ? `<span class="mc-last">Last played</span>` : ""}</button>`;
  }).join("")}</div>${toggle}</div>`;
}

export const playedLabel = mode => isMode(mode) ? `Played: ${MODES[mode].short}` : "";

// "Your verdict: X. The real court: Y." when the player's verdict differs from history, else "".
export function compareLine(c, playerVerdictId) {
  if (!hasHistory(c)) return "";
  const opts = c.verdictOptions || [];
  const mine = opts.find(o => o.id === playerVerdictId), real = opts.find(o => o.id === c.history.realVerdict);
  return mine && real && mine.id !== real.id ? `Your verdict: ${mine.label}. The real court: ${real.label}.` : "";
}

// What really happened screen body ("" when there is no usable history). playerVerdictId = option the player chose.
// With history.comic and a ctx (art urls, see src/comic.js) it is a comic-book recap; otherwise the text version.
// Comic steps for the What really happened stepper (0 when there is no comic).
export const wrhComicOpts = (c, ctx, cmp = "") => ({
  title: "WHAT REALLY HAPPENED", subtitle: c.history.headline, body: `${cmp}<p class="comic-outcome">${esc(c.history.outcome)}</p>`,
  resolveArt: ctx ? artResolver(c, ctx) : undefined, mode: "outro", cards: c.history.cards, label: `What really happened, comic recap: ${c.history.comic.length + 1} panels`,
});
export const wrhSteps = c => hasHistory(c) && hasComic(c) ? comicSteps(c.history.comic, wrhComicOpts(c, null)) : 0;

export function whatHappenedHtml(c, playerVerdictId, ctx = null, step) {
  if (!hasHistory(c)) return "";
  const h = c.history, line = compareLine(c, playerVerdictId);
  const cmp = line ? `<p class="wrh-compare">${esc(line)}</p>` : "";
  const sources = `<h3>Sources</h3><ul class="wrh-sources">${h.sources.map(s => `<li>${esc(s)}</li>`).join("")}</ul>`;
  const account = h.whatHappened.map(p => `<p class="wrh-p">${esc(p)}</p>`).join("");
  if (ctx && hasComic(c)) {
    const o = { ...wrhComicOpts(c, ctx, cmp), step };
    return comicHtml(h.comic, o) + (comicDone(h.comic, o) ? `<section class="panel wrh-card wrh-after"><details><summary>Read the full account</summary>${account}</details>${sources}</section>` + endCardHtml(c) : "");
  }
  return `<section class="panel wrh-card"><h2 class="wrh-headline">${esc(h.headline)}</h2>${cmp}<p class="wrh-outcome">${esc(h.outcome)}</p>`
    + account + sources + `</section>` + endCardHtml(c);
}
