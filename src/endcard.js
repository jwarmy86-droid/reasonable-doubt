// [endcard] An optional sober card shown at the very end of a case: on the end screen and after What really happened.
// Added for cases where no one died, so there is no remembrance card (owner decision for the Bobbitt draft,
// docs/ROADMAP.md 2026-11-13): instead the case ends with a short help-line card. Remembrance cards (introComic.cards,
// kind "remembrance") are a separate thing and are not changed by this module.
// Pure HTML builders, no DOM, so it unit tests (test/endcard.test.js). Checked by tools/check.mjs [end-card].
//
// Data: case.endCard = {
//   kind: "help",                       // the only kind for now
//   title: "Help is available",        // short heading
//   text: "One or two plain sentences.",
//   lines: [{ label: "United States", text: "National Domestic Violence Hotline ...", href?: "tel:..." | "sms:..." | "https://...", aria?: "spoken label" }],
// }
// Links: only https:, tel: and sms: hrefs are drawn as links (https links open in a new tab, no referrer; tel: and sms: open the phone app, never a tab); anything else is text.
import { esc } from "./view.js";

export const END_CARD_KINDS = ["help"];
const str = v => typeof v === "string" && v.trim() !== "";
const SAFE_HREF = /^(https:\/\/|tel:|sms:)[^\s"'<>]+$/i;
export const safeHref = h => str(h) && SAFE_HREF.test(h.trim());

// Problems with case.endCard ([] = fine, or the case has none).
export function endCardProblems(c) {
  const e = c && c.endCard;
  if (e === undefined) return [];
  if (!e || typeof e !== "object" || Array.isArray(e)) return ["endCard must be an object { kind, title, text, lines }"];
  const out = [];
  if (!END_CARD_KINDS.includes(e.kind)) out.push(`endCard.kind must be one of ${END_CARD_KINDS.join(", ")}`);
  if (!str(e.title)) out.push("endCard.title must be a non-empty string");
  if (!str(e.text)) out.push("endCard.text must be a non-empty string");
  if (e.lines !== undefined) {
    if (!Array.isArray(e.lines)) out.push("endCard.lines must be an array");
    else e.lines.forEach((l, k) => {
      if (!l || !str(l.label) || !str(l.text)) out.push(`endCard.lines[${k}] needs a label and a text`);
      if (l && l.href !== undefined && !safeHref(l.href)) out.push(`endCard.lines[${k}].href must start with https://, tel: or sms:`);
    });
  }
  return out;
}

export const hasEndCard = c => !!(c && c.endCard) && endCardProblems(c).length === 0;

// The card as HTML ("" when the case has no valid end card).
export function endCardHtml(c) {
  if (!hasEndCard(c)) return "";
  const e = c.endCard;
  const lines = (e.lines || []).map(l => {
    const t = esc(l.text);
    if (!safeHref(l.href)) return `<li><strong>${esc(l.label)}:</strong> ${t}</li>`;
    const h = l.href.trim();
    const attrs = /^https:/i.test(h) ? ' target="_blank" rel="noopener noreferrer"' : "";
    const aria = str(l.aria) ? ` aria-label="${esc(l.aria)}"` : "";
    return `<li><a class="end-link" href="${esc(h)}"${aria}${attrs}><strong>${esc(l.label)}:</strong> ${t}</a></li>`;
  }).join("");
  return `<section class="panel end-help kind-${esc(e.kind)}" role="note" aria-label="${esc(e.title)}"><h2>${esc(e.title)}</h2>`
    + `<p>${esc(e.text)}</p>${lines ? `<ul class="end-help-lines">${lines}</ul>` : ""}</section>`;
}
