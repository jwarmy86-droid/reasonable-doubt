// [menufilter] Main-menu filter chips and the "Suggested next" card. Pure logic first (unit tested in test/menufilter.test.js),
// then small HTML helpers and a localStorage wrapper (every read and write in try/catch). No DOM here.
// Role groups (src/roles.js) count as ONE entry: its lead case, played when any role has a result.
import { esc, trackKey, menuAgeTagHtml } from "./view.js";
import { hitTopics } from "./detail.js";
import { isResult } from "./progress.js";
import { countText } from "./continueshelf.js";   // [menu] W29-A
import { roleMembers, nextCaseIndex, hasRoles, groupSubtitle, CHOOSE_ROLE_BUTTON } from "./roles.js";

export const FILTER_KEY = "rd_menufilter_v1";   // {f: filter id, t: hide topics I avoid (boolean)}; an old stored {h:true} (Hide 18+, removed: the whole game is 18+) is ignored
export const FILTERS = [["all", "All"], ["new", "Not played"], ["historical", "Historical"], ["modern", "Modern"], ["fiction", "Fiction"]];
const IDS = FILTERS.map(f => f[0]);
export const DEFAULT_FILTER = { f: "all", t: false };
export const TOPICS_CHIP_LABEL = "Hide topics I avoid";
export const ALL_TOPICS_MSG = "All cases match a topic you chose to avoid. Change this in Content and settings.";

// Stored text -> {f, t}. Never throws; anything unexpected reads as the defaults.
export function parseFilter(raw) {
  try {
    const d = JSON.parse(raw);
    return { f: d && IDS.includes(d.f) ? d.f : "all", t: !!(d && d.t === true) };
  } catch (e) { return { ...DEFAULT_FILTER }; }
}
export function loadFilter(storage) { try { return storage ? parseFilter(storage.getItem(FILTER_KEY)) : { ...DEFAULT_FILTER }; } catch (e) { return { ...DEFAULT_FILTER }; } }
export function saveFilter(storage, sel) {
  try { if (!storage) return false; storage.setItem(FILTER_KEY, JSON.stringify({ f: IDS.includes(sel.f) ? sel.f : "all", t: !!sel.t })); return true; } catch (e) { return false; }
}

// Menu entries (lead index of each role group plus every ungrouped case), in registry order, skipping `skip` cases (the tutorial).
// Walks nextCaseIndex so the grouping rules stay in src/roles.js.
export function entries(cases, skip = () => false) {
  const out = [];
  for (let k = nextCaseIndex(cases, -1); k >= 0; k = nextCaseIndex(cases, k)) if (!skip(cases[k])) out.push(k);
  return out;
}
export const entryPlayed = (progress, cases, i) => roleMembers(cases, i).some(k => progress && isResult(progress[cases[k].id]));
// True when any role of the entry has a content topic the player chose to avoid (same matching as the "You chose to avoid" line: hitTopics in src/detail.js).
export const entryAvoided = (cases, i, off) => !!off && off.length > 0 && roleMembers(cases, i).some(k => hitTopics(cases[k], off).length > 0);

// The visible entries for a choice {f, t} and the player's topic opt-outs `off`: lead indexes in registry order.
export function filterEntries(cases, progress, sel, skip = () => false, off = []) {
  const { f, t } = { ...DEFAULT_FILTER, ...sel };
  return entries(cases, skip).filter(i => {
    if (t && entryAvoided(cases, i, off)) return false;
    if (f === "new") return !entryPlayed(progress, cases, i);
    if (f === "historical" || f === "modern" || f === "fiction") return trackKey(cases[i]) === f;
    return true;
  });
}

// Suggested next: the first unplayed, lighter case. Rank 0 non-sober fiction/historical, 1 sober fiction/historical,
// 2 modern. (No 18+ ranking: the whole game is 18+ behind the first-run gate.) Ties keep registry order. -1 when none.
// `exclude` is an entry index never suggested (main.js passes the "Play first" case while that card is on screen, so the two never match).
// It also honours the active chip and "Hide topics I avoid" with the opt-outs `off` (only entries the menu would list), so nothing is suggested that the list hides.
export function suggestNext(cases, progress, sel = DEFAULT_FILTER, skip = () => false, exclude = -1, off = []) {
  let best = -1, bestRank = 99;
  for (const i of filterEntries(cases, progress, sel, skip, off)) {
    if (i === exclude || entryPlayed(progress, cases, i)) continue;
    const rank = trackKey(cases[i]) === "modern" ? 2 : cases[i].tone === "sober" ? 1 : 0;
    if (rank < bestRank) { best = i; bestRank = rank; }
  }
  return best;
}

// [menu] W29-A counts for the count line: shown, total (all menu entries) and how many only the topics chip hides.
export function countInfo(cases, progress, sel, skip = () => false, off = []) {
  const s = { ...DEFAULT_FILTER, ...sel }, shown = filterEntries(cases, progress, s, skip, off).length;
  return { shown, total: entries(cases, skip).length, hidden: s.t ? filterEntries(cases, progress, { ...s, t: false }, skip, off).length - shown : 0 };
}

// --- HTML ---
// `allAvoided`: Hide topics is on and it would hide every case (main.js computes it): say so plainly and offer the settings dialog.
export function chipsHtml(sel, shown, allAvoided = false, info = null) {   // info {total, hidden}: [menu] W29-A "Showing 12 of 34, 22 hidden by topics you avoid"
  const { f, t } = { ...DEFAULT_FILTER, ...sel };
  return `<div class="menu-filters"><div class="chips" role="group" aria-label="Filter cases">${FILTERS.map(([id, label]) =>
    `<button class="chip" id="chip-${id}" data-menu-filter="${id}" aria-pressed="${f === id}">${esc(label)}</button>`).join("")}</div>`
    + `<button class="chip chip-hide" id="chip-topics" data-menu-topics aria-pressed="${t}">${TOPICS_CHIP_LABEL}</button>`
    + `<p class="filter-count">${allAvoided ? ALL_TOPICS_MSG : shown === 0 ? "No cases match. Choose All to see every case." : info ? countText(shown, info.total, info.hidden, t) : `Showing ${shown} ${shown === 1 ? "case" : "cases"}`}</p>`
    + (allAvoided ? `<button class="chip chip-settings" data-content>Content and settings</button>` : "") + `</div>`;
}
// One compact row (not a second hero): small title, plain button.
export function suggestedHtml(cases, i) {
  if (i < 0) return "";
  const c = cases[i], grouped = hasRoles(c), label = grouped ? CHOOSE_ROLE_BUTTON : "Begin";
  return `<section class="suggested-row" aria-label="Suggested next: ${esc(c.title)}"><div class="case-text"><span class="sug-tag">Suggested next</span>`
    + `<h3>${esc(c.title)} ${menuAgeTagHtml(c)}</h3></div>`
    + `<button data-start="${i}" aria-label="${esc(grouped ? CHOOSE_ROLE_BUTTON : "Begin case")}: ${esc(c.title)}">${esc(label)}</button></section>`;
}
