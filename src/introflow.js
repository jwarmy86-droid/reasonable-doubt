// [introflow] The graphic-novel intro screen shown before every case: comic pages revealed panel by panel,
// then the file cards (Suspects, Witnesses, Evidence), then the mission line and the one button that starts the case.
// Pure state + HTML (no DOM) so it unit tests; main.js draws it and handles input. Styles: src/introflow.css.
// Data: case.introComic = { comic, cards, mission } (checked by src/intro.js), drawn with src/comic.js.
//
// Flow: menu -> content notice -> intro (this) -> mission page (mode chooser for historical cases, scene offer,
// Begin) -> scene / trial. Replay: "Watch the intro" on the content notice and in the Case file.
import { esc } from "./view.js";
import { comicHtml } from "./comic.js";
import { introComicProblems } from "./intro.js";

export const SKIP_INTRO = "Skip intro";
export const WATCH_INTRO = "Watch the intro";
export const INTRO_KICKER = "What we know so far";
export const MISSION_KICKER = "This is what you're about to do";
export const DEFAULT_MISSION = "Listen to every witness, press what does not fit, and present the evidence that breaks it.";
export const MAX_GROUPS = 2;
export const CARD_SECTIONS = [
  { id: "remembrance", title: "In remembrance", kinds: ["remembrance"] },   // victims, as people (shown first)
  { id: "suspects", title: "Suspects", kinds: ["suspect", "accused"] },
  { id: "witnesses", title: "Witnesses", kinds: ["witness"] },
  { id: "evidence", title: "Evidence", kinds: ["evidence"] },
];

const str = v => typeof v === "string" && v.trim() !== "";
export const hasIntroComic = c => !!(c && c.introComic && Array.isArray(c.introComic.comic) && c.introComic.comic.some(p => p && str(p.caption)))
  && introComicProblems(c).length === 0;
const panelsOf = c => c.introComic.comic.filter(p => p && str(p.caption));

// Viewport -> page sizes. Phones: one panel per step; tablets: 2 slots; desktop: 3 slots (a wide panel takes 2).
export function introLayout(width = 1280, height = 720) {
  if (width < 600 || height < 460) return { name: "phone", cap: 1, cards: 3 };
  if (width < 1000) return { name: "tablet", cap: 2, cards: 4 };
  return { name: "desktop", cap: 3, cards: 6 };
}
const weight = (p, layout) => (layout.name === "desktop" && p.layout === "wide" ? 2 : 1);

// Panel indexes grouped into comic pages. Phones: one per page. Otherwise greedy by slots, and never a lone
// panel on a page (it takes one from the page before, or joins it), so pages hold 2-4 panels.
export function panelPages(panels, layout = introLayout()) {
  const n = Array.isArray(panels) ? panels.length : 0;
  if (!n) return [];
  if (layout.cap <= 1) return panels.map((_, k) => [k]);
  const pages = [];
  let cur = [], slots = 0;
  panels.forEach((p, k) => {
    const w = weight(p, layout);
    if (cur.length && slots + w > layout.cap) { pages.push(cur); cur = []; slots = 0; }
    cur.push(k); slots += w;
  });
  if (cur.length) pages.push(cur);
  for (let i = 0; i < pages.length; i++) {
    if (pages[i].length !== 1 || pages.length === 1) continue;
    const j = i > 0 ? i - 1 : i + 1, other = pages[j];
    if (other.length >= 3) { if (j < i) pages[i].unshift(other.pop()); else pages[i].push(other.shift()); }
    else { pages[j] = j < i ? [...other, ...pages[i]] : [...pages[i], ...other]; pages.splice(i, 1); i--; }
  }
  return pages;
}

// Every page of the intro: panels pages, file-card pages, then the mission. Cards come in sections (Suspects,
// Witnesses, Evidence), each split into parts of at most layout.cards; small sections share a page while the
// page holds no more than layout.cards cards and MAX_GROUPS sections (three headings do not fit 1280x720). A cards page: { kind: "cards", groups: [{ section, title, cards, part, parts }] }.
export function introPages(c, layout = introLayout()) {
  const out = [];
  if (hasIntroComic(c)) panelPages(panelsOf(c), layout).forEach(ix => out.push({ kind: "panels", panels: ix }));
  const cards = hasIntroComic(c) && Array.isArray(c.introComic.cards) ? c.introComic.cards.filter(x => x && str(x.name)) : [];
  const per = Math.max(1, layout.cards), chunks = [];
  for (const s of CARD_SECTIONS) {
    const list = cards.filter(x => s.kinds.includes(x.kind)), parts = Math.ceil(list.length / per);
    for (let k = 0; k < parts; k++) chunks.push({ section: s.id, title: s.title, cards: list.slice(k * per, k * per + per), part: k + 1, parts });
  }
  let page = null;
  for (const ch of chunks) {
    const n = page ? page.groups.reduce((t, g) => t + g.cards.length, 0) : 0;
    if (!page || n + ch.cards.length > per || page.groups.length >= MAX_GROUPS) out.push(page = { kind: "cards", groups: [] });
    page.groups.push(ch);
  }
  out.push({ kind: "mission" });
  return out;
}
const hasSection = (pg, id) => pg.kind === "cards" && pg.groups.some(g => g.section === id);
const groupTitle = g => `${g.title}${g.parts > 1 ? ` (${g.part} of ${g.parts})` : ""}`;
const countOn = pg => (pg && pg.kind === "panels" ? pg.panels.length : 1);

// State. opts: { replay (opened from the Case file), reduced (reduced motion: whole pages at once), at: "start" | "mission" }.
export function createIntro(c, layout = introLayout(), opts = {}) {
  const st = { caseId: c && c.id, layout, pages: introPages(c, layout), page: 0, shown: 1, replay: !!opts.replay, reduced: !!opts.reduced };
  if (opts.at === "mission") st.page = st.pages.length - 1;
  st.shown = st.reduced ? countOn(st.pages[st.page]) : 1;
  return st;
}
export const currentPage = st => st.pages[st.page];
export const atMission = st => currentPage(st).kind === "mission";
export const pageFull = st => st.shown >= countOn(currentPage(st));
function goPage(st, k, full = false) {
  st.page = Math.max(0, Math.min(st.pages.length - 1, k));
  st.shown = full || st.reduced ? countOn(currentPage(st)) : 1;
}
// Next tap: "reveal" (one more panel on this page), "page" (turned to the next page) or "end" (already at the mission).
export function introNext(st) {
  if (atMission(st)) return "end";
  if (!pageFull(st)) { st.shown++; return "reveal"; }
  goPage(st, st.page + 1);
  return "page";
}
export function introPrev(st) { if (st.page === 0) return false; goPage(st, st.page - 1, true); return true; }
export function introSkip(st) { goPage(st, st.pages.length - 1); return st; }

// The viewport changed size class: rebuild the pages and stay on the same panel / section / mission.
export function relayoutIntro(st, c, layout) {
  if (layout.name === st.layout.name) return st;
  const pg = currentPage(st), pages = introPages(c, layout);
  let k = pages.length - 1;
  if (pg.kind === "panels") { const at = pg.panels[Math.max(0, st.shown - 1)]; k = pages.findIndex(p => p.kind === "panels" && p.panels.includes(at)); }
  else if (pg.kind === "cards") {   // same section AND same card: a section split over several pages keeps its part (no jump back to part 1)
    const g0 = pg.groups[0], off = (g0.part - 1) * st.layout.cards, per = Math.max(1, layout.cards);
    k = pages.findIndex(p => p.kind === "cards" && p.groups.some(g => g.section === g0.section && off >= (g.part - 1) * per && off < g.part * per));
    if (k < 0) k = pages.findIndex(p => hasSection(p, g0.section));
  }
  Object.assign(st, { layout, pages, page: Math.max(0, k) });
  st.shown = countOn(currentPage(st));
  return st;
}

// --- text for the live region and the buttons ---
export function panelAnnouncement(p) {
  if (!p) return "";
  const b = p.bubble && str(p.bubble.text) ? ` ${str(p.bubble.speaker) ? p.bubble.speaker + ": " : ""}${p.bubble.text}` : "";
  return `${p.caption}${b}`;
}
export const pageLabel = st => `Page ${st.page + 1} of ${st.pages.length}`;
export function nextLabel(st) {
  if (atMission(st)) return "";
  if (!pageFull(st)) return "Next panel";
  const nx = st.pages[st.page + 1];
  if (!nx || nx.kind === "mission") return "Your mission";
  if (nx.kind === "cards" && currentPage(st).kind !== "cards") return "File cards";
  return "Next page";
}
// What a screen reader hears when a page opens (shown panels, the cards, or the mission).
export function pageAnnouncement(c, st) {
  const pg = currentPage(st), head = `${c.title}, intro. ${pageLabel(st)}.`;
  if (pg.kind === "panels") { const ps = panelsOf(c); return `${head} ${pg.panels.slice(0, st.shown).map(k => panelAnnouncement(ps[k])).join(" ")}`; }
  if (pg.kind === "cards") return `${head} File cards. ${pg.groups.map(g => `${groupTitle(g)}. ${g.cards.map(x => `${x.name}: ${x.note || ""}`).join(" ")}`).join(" ")}`;
  return `${head} ${MISSION_KICKER}. ${missionText(c)}`;
}
export const missionText = c => (c && c.introComic && str(c.introComic.mission) ? c.introComic.mission : DEFAULT_MISSION);
// The panel just revealed (for the live region after a "reveal").
export function revealedPanel(c, st) {
  const pg = currentPage(st);
  return pg.kind === "panels" ? panelsOf(c)[pg.panels[st.shown - 1]] : null;
}

// --- HTML ---
// opts: { resolveArt (src/comic.js artResolver), missionHtml (TRUSTED: mode chooser etc.), missionFooter (TRUSTED buttons
// under the mission text), headerHtml (TRUSTED: e.g. Save and exit beside Skip on a replay), turn (default true: play the
// page-turn; false for a redraw of the same page, e.g. when art arrives) }
export function introScreenHtml(c, st, opts = {}) {
  const pg = currentPage(st), last = atMission(st), turn = opts.turn === false ? "" : " turn";
  let body;
  if (pg.kind === "panels") {
    const ps = panelsOf(c), list = pg.panels.map(k => ps[k]);
    const cols = list.map(p => `${weight(p, st.layout)}fr`).join(" ");
    const a = pg.panels[0] + 1, b = pg.panels[pg.panels.length - 1] + 1;
    body = `<div class="intro-page${turn}" data-shown="${st.shown}" style="--cols:${cols}">${comicHtml(list, { mode: "intro", resolveArt: opts.resolveArt,
      label: `Panels ${a === b ? a : `${a} to ${b}`} of ${ps.length}` })}</div>`;
  } else if (pg.kind === "cards") {
    body = `<div class="intro-page intro-cards${turn} groups-${pg.groups.length}">${pg.groups.map(g => `<section class="intro-group" aria-labelledby="intro-sec-${g.section}">`
      + `<h2 class="intro-sec" id="intro-sec-${g.section}">${esc(g.title)}${g.parts > 1 ? ` <span class="intro-part">(${g.part} of ${g.parts})</span>` : ""}</h2>`
      + `${comicHtml([], { mode: "intro", resolveArt: opts.resolveArt, cards: g.cards, label: `File cards: ${groupTitle(g)}` })}</section>`).join("")}</div>`;
  }
  const prev = st.page > 0 ? `<button data-intro-prev aria-label="Previous page">&#9664; Back</button>` : "";
  if (last) {   // the mission page: its buttons sit directly under the mission text; Back goes left of "Back to menu"
    const acts = opts.missionFooter || "", at = acts.indexOf("<button data-menu");
    const row = at >= 0 ? acts.slice(0, at) + prev + acts.slice(at) : prev + acts;
    body = `<section class="intro-page intro-mission${turn}" aria-labelledby="intro-mk"><p class="intro-mk" id="intro-mk">${esc(MISSION_KICKER)}</p>`
      + `<p class="intro-mission-text">${esc(missionText(c))}</p>${opts.missionHtml || ""}${row ? `<div class="row intro-actions">${row}</div>` : ""}</section>`;
  }
  const skip = last ? "" : `<button data-intro-skip class="intro-skip">${esc(SKIP_INTRO)}</button>`;
  const foot = last ? "" : `<footer class="row intro-foot">${prev}<button data-intro-next class="primary" aria-keyshortcuts="Enter Space ArrowRight">${esc(nextLabel(st))} &#9654;</button></footer>`;
  return `<div class="screen intro${st.reduced ? " still" : ""} kind-${pg.kind}" data-intro-kind="${pg.kind}">
    <header class="intro-top"><div class="intro-titles"><p class="intro-kicker">${esc(INTRO_KICKER)}</p><h1 id="intro-title" tabindex="-1">${esc(c.title)}</h1></div>
    <p class="intro-count">${esc(pageLabel(st))}</p>${opts.headerHtml || ""}${skip}</header>
    <div class="intro-stage" data-intro-stage>${body}</div>
    ${foot}</div>`;
}
