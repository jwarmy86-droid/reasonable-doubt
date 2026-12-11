// [secondlook] W39-A The HTML and wording for the optional second look (rules live in src/secondlook.js). Pure strings, no DOM.
// The offer sits on the verdict screen; "Skip the second look" is also in the Menu while the recalled witness is on the stand.
import { esc } from "./view.js";
import { secondOffered, secondOfferLine, canSkipSecond, inSecondLook, secondFailed } from "./secondlook.js";

export const SECOND_START = "Take the second look";
export const SECOND_SKIP = "Skip the second look";

// The cost, in plain words: the same hearts as everywhere else, nothing extra.
export function secondCostLine(g) {
  const left = Math.max(0, g.caseData.maxPenalties - (g.penalties || 0));
  if (g.steady) return "Steady mode is on, so wrong presents cost no hearts here either.";
  return `A wrong present costs a heart, as always. You have ${left} of ${g.caseData.maxPenalties} hearts left. Skipping costs nothing.`;
}

// Panel for the verdict screen ("" unless the offer is open).
export function secondOfferHtml(g) {
  if (!secondOffered(g)) return "";
  return `<section class="panel second-offer" aria-labelledby="sl-title"><h2 id="sl-title">A second look</h2>
    <p>${esc(secondOfferLine(g))}</p>
    <p class="note sl-cost">Optional. <span class="sl-extra">It is not needed for any verdict. </span>${esc(secondCostLine(g))}</p>
    <div class="row"><button data-second-start class="primary">${SECOND_START}</button><button data-second-skip>${SECOND_SKIP}</button></div></section>`;
}

// [W44-A] Shown on the verdict screen after the hearts ran out inside the second look: plain words, not a mistrial.
export const SECOND_FAILED_LINE = "The second look ended: the hearts ran out. This is not a mistrial and nothing is lost. Your first examination stands and your hearts are as they were before it. Choose your verdict.";
export const secondFailedHtml = g => (secondFailed(g) ? `<section class="panel second-offer second-ended" aria-labelledby="sl-title"><h2 id="sl-title">The second look has ended</h2><p>${esc(SECOND_FAILED_LINE)}</p></section>` : "");

// Menu button while the second look is being questioned ("" otherwise).
export const secondSkipButtonHtml = g => (inSecondLook(g) && canSkipSecond(g) ? `<button data-second-skip>${SECOND_SKIP}</button>` : "");

export const secondStartLive = g => `Second look: ${g.caseData.witnesses[g.witnessIdx].name} is recalled. ${g.caseData.witnesses[g.witnessIdx].statements.length} revised statements. Skip the second look any time from the Menu.`;
export const secondSkipLive = "Second look skipped. Closing argument. Choose your verdict.";

// [secondlook] W40-A Focus targets (pure selectors, tested). Taking the second look lands where normal testimony does (Press);
// arriving at the closing argument (first pass or after the second look) lands on the offer Take button when offered, else the first enabled verdict.
export const SECOND_TAKE_FOCUS = "[data-press]";
export const VERDICT_FOCUS = "[data-verdict]:not([disabled])";
export const verdictArrivalFocus = g => (secondOffered(g) ? "[data-second-start]" : null);   // null = the old fallback (heading): a double-press after Continue must never land on a verdict button
