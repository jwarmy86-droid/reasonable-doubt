// [coldopen] W45-B The HTML and wording for the optional Cold Open scene walk (rules live in src/coldopen.js). Pure strings, no DOM.
// All plain buttons (keyboard and touch), no new gestures, no animation (so nothing to switch off under reduced motion).
import { esc } from "./view.js";
import { sceneDiagram, diagramLegend } from "./diagram.js";
import { exhibitCardHtml } from "./exhibit.js";
import { hasColdOpen, stationsOf, COLD_START, COLD_SKIP } from "./coldopen.js";

export const COLD_FOCUS = "#co-title";   // the station heading takes focus on every station change (never a button that skips)
// What render() gets as the "control the user was on": on a station screen the app root, so restoreFocus uses returnSel (the heading)
// and not the clicked Next/Previous button (keyboard Enter would otherwise run through every station). Elsewhere the button.
export const coldFocusFrom = (screen, button, appRoot) => (screen === "coldopen" ? appRoot : button);
export const COLD_TRIAL_LIVE = "Scene walk finished. The trial begins.";

// The offer button on the case start screen ("" when the case has no Cold Open).
export const coldOfferHtml = c => (hasColdOpen(c)
  ? `<button data-coldopen-start aria-label="Look around the scene first (optional)">${esc(COLD_START)}</button>` : "");

function diagramHtml(d, idx) {
  if (d && d.kind === "card") {
    return `<div class="ex-list co-card" role="list" aria-label="Card for this station">${exhibitCardHtml(d.card, "summary")}</div>`;
  }
  const spec = (d && d.spec) || {};
  return `<figure class="adult-fig co-fig"><figcaption>${esc(spec.title || "Schematic")}</figcaption>`
    + `<div class="dg-scroll" tabindex="0" role="group" aria-label="Diagram, scrolls sideways on narrow screens">${sceneDiagram(spec)}</div>`
    + `<details class="adult-textalt"><summary>Text version of this diagram</summary>${diagramLegend(spec, "scene")}</details></figure>`;
}

// One station screen. idx = 0-based station number.
export function coldScreenHtml(g, idx) {
  const list = stationsOf(g.caseData), n = list.length, i = Math.max(0, Math.min(n - 1, idx | 0)), s = list[i], last = i === n - 1;
  return `<div class="screen coldopen-screen"><header class="co-head"><h1 id="co-title" tabindex="-1">Scene walk, station ${i + 1} of ${n}: ${esc(s.title)}</h1>`
    + `<p class="note">Optional. Nothing here is needed to win, costs no hearts, and you can skip it at any time.</p></header>`
    + `<div class="scroll">${diagramHtml(s.diagram, i)}`
    + `<section class="panel co-lines" aria-label="What Jeri sees">${s.lines.map(l => `<p>${esc(l)}</p>`).join("")}</section>`
    + `<section class="panel co-note" aria-label="Observation"><h2>Observation</h2><p>${esc(s.note)}</p><p class="note">Added to the Timeline tab of your Case file.</p></section></div>`
    // Order: the irreversible "start the trial" button is always LAST, so a missed tap on Next can never start it (and Next/Previous keep their slots).
    + `<footer class="row co-foot"><button data-coldopen-prev${i === 0 ? " disabled" : ""}>Previous station</button>`
    // On the last station Next stays in its slot, inert, so a double tap on Next can never land on "Back to the notice" (which drops the walk).
    + (last ? `<button data-coldopen-next disabled aria-disabled="true">Next station</button>` : `<button data-coldopen-next class="primary">Next station</button>`)
    + `<button data-coldopen-back>Back to the notice</button>`
    + (last ? `<button data-coldopen-trial class="primary">Go to the trial</button>` : `<button data-coldopen-trial>${esc(COLD_SKIP)}</button>`)
    + `</footer></div>`;
}

export function coldStationLive(g, idx) {
  const list = stationsOf(g.caseData), s = list[Math.max(0, Math.min(list.length - 1, idx | 0))];
  return `Scene walk, station ${idx + 1} of ${list.length}: ${s.title}. ${s.lines.join(" ")} Observation, added to your notebook: ${s.note}`;
}
