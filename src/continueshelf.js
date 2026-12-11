// [menu] W29-A Continue shelf and menu comfort links. Pure HTML helpers (no DOM, no storage), unit tested in test/continueshelf.test.js.
// The shelf lists the player's OWN saved games (src/resume.js keeps up to 5), newest save first. It never ranks or recommends a case.
import { esc } from "./view.js";
import { resumeSummary } from "./resume.js";
import { isChildCase, hitTopics } from "./detail.js";
import { titleWithRole } from "./roles.js";

export const SHELF_MAX = 5;
export const SHELF_HEADING = "Continue";
export const DISCARD_LABEL = "Discard";
export const DISCARD_ARMED_LABEL = "Tap again to discard";

// resumes: [{ snap, idx, caseData }] (src/resume.js findResume shape), newest first. armedId: the case id whose Discard was tapped once.
// off: topics the player avoids. A child-victim case or a case with an avoided topic shows its title only (no witness, statement or hearts line).
export function shelfHtml(resumes, armedId = null, off = []) {
  const list = (resumes || []).filter(r => r && r.snap && r.caseData).slice(0, SHELF_MAX);
  if (!list.length) return "";
  const rows = list.map((r, k) => {
    const id = esc(r.snap.caseId), title = esc(r.caseData.title), role = r.caseData.roleLabel ? esc(r.caseData.roleLabel) : "";
    const armed = armedId === r.snap.caseId, quiet = isChildCase(r.caseData) || hitTopics(r.caseData, off || []).length > 0;
    return `<li class="shelf-item"><div class="shelf-text"><span class="shelf-title">${title}</span>${role ? ` <span class="shelf-role">Role: ${role}</span>` : ""}`
      + `${quiet ? "" : `<span class="note shelf-sub" id="shelf-sub-${k}">${esc(resumeSummary(r.snap, r.caseData))}</span>`}</div>`
      + `<div class="shelf-actions"><button class="primary" data-resume="${id}" aria-label="Continue: ${esc(titleWithRole(r.caseData))}"${quiet ? "" : ` aria-describedby="shelf-sub-${k}"`}>Continue</button>`
      + `<button data-resume-discard="${id}" aria-label="${armed ? "Tap again to discard" : "Discard saved case"}: ${esc(titleWithRole(r.caseData))}">${armed ? DISCARD_ARMED_LABEL : DISCARD_LABEL}</button></div></li>`;
  }).join("");
  return `<section class="panel resume-card continue-shelf" aria-label="Saved cases"><h2 class="shelf-head" tabindex="-1">${SHELF_HEADING}</h2><ul class="shelf-list">${rows}</ul></section>`;
}

// Links near the top of the menu to the two existing dialogs (same handlers as the footer buttons: no second dialog).
export function toolsHtml() {
  return `<nav class="menu-tools" aria-label="Settings and saves"><button class="chip" data-content-top>Content and settings</button><button class="chip" data-savecode-top>Save or load progress</button></nav>`;
}

// Count line for the menu and for the polite announcement. total = every case entry, hiddenByTopics = entries removed only by the topics chip.
export function countText(shown, total, hiddenByTopics = 0, topicsOn = false) {
  if (!total && !shown) return "No cases to show.";
  if (topicsOn) return hiddenByTopics > 0 ? `Showing ${shown} of ${total}, ${hiddenByTopics} hidden by topics you avoid` : `Showing ${shown} of ${total}, none hidden by topics you avoid`;
  return shown === total ? `Showing ${shown} ${shown === 1 ? "case" : "cases"}` : `Showing ${shown} of ${total}`;
}
export function announceText(chipOn, text) { return `Hide topics I avoid ${chipOn ? "on" : "off"}. ${text}.`; }
