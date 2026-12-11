// Reusable comic-book renderer (pure HTML builders, no DOM). Used by the "What really happened" outro
// (src/history.js) and meant for the comic intro too. Styles: src/history.css (.comic ...).
//
// API
//   comicHtml(panels, { title, subtitle, body, resolveArt, mode, cards, label }) -> HTML string
//     panels: [{ caption, art?, bubble?: { speaker?, text }, layout?: "wide"|"tall"|"normal", fx?: "pan"|"zoom"|"archive" }]
//     title / subtitle: plain text for the bold title panel (omit title for no title panel)
//     body: TRUSTED html added to the title panel under the subtitle (callers escape their own text)
//     resolveArt(art) -> { kind, html }  (default: a plain halftone panel); see artResolver(caseData, ctx)
//     mode: "outro" | "intro" | any word -> class "comic-<mode>" on the wrapper
//     cards: [{ kind: "suspect"|"accused"|"witness"|"evidence", name, art?, note? }] -> comic "file cards" after the panels
//     label: aria-label for the comic group (default "Comic: N panels")
//   artResolver(caseData, ctx) -> resolveArt for a case. art ids: "bg" | "establish" | "jeri" | "cass" | "aide" | "witness:<id>" | "evidence:<id>";
//     anything unknown, and any weapon / remains evidence, falls back to the case background.
//     ctx = { manifest (cast, src/stage.js), evManifest (src/evidence.js), jeriSrc, cassSrc } - resolved urls only, so
//     nothing outside a manifest (or a built-in render) is ever requested.
//     "evidence:<id>" looks in c.evidence, then in c.history.comicEvidence (shared pool of a three-role case).
//   panelProblems(panels, where) / cardProblems(cards, where) -> [] or messages (for tools/check.mjs)
//   unresolvedArt(c) -> [] or messages: witness:/evidence: art keys that do not resolve in that case
//   revealStyle(k) -> inline style for the k-th item's reveal delay (CSS animation; none under reduced motion)
// Accessibility: art is aria-hidden; each panel reads caption then bubble; cards read kind, name, note.
import { esc } from "./view.js";
import { witnessArt, backgroundArt, silhouetteSvg } from "./stage.js";
import { evidenceArt, evidenceIcon, fallbackIconSvg } from "./evidence.js";

export const LAYOUTS = ["normal", "wide", "tall"];
export const FX = ["pan", "zoom", "archive"];
export const CARD_KINDS = ["suspect", "accused", "witness", "evidence", "remembrance"];   // same list as src/intro.js
export const REVEAL_MS = 120;
const str = v => typeof v === "string" && v.trim() !== "";
const word = v => String(v || "").replace(/[^\w-]/g, "");

// --- validation ---
export function panelProblems(panels, where = "comic") {
  if (!Array.isArray(panels) || !panels.length) return [`${where} must be a non-empty array of panels`];
  const out = [];
  panels.forEach((p, k) => {
    const at = `${where}[${k}]`;
    if (!p || typeof p !== "object") { out.push(`${at} must be an object`); return; }
    if (!str(p.caption)) out.push(`${at}.caption must be a non-empty string`);
    if (p.art !== undefined && typeof p.art !== "string") out.push(`${at}.art must be a string`);
    if (p.bubble !== undefined && (!p.bubble || !str(p.bubble.text) || (p.bubble.speaker !== undefined && typeof p.bubble.speaker !== "string")))
      out.push(`${at}.bubble needs text (and an optional speaker string)`);
    if (p.layout !== undefined && !LAYOUTS.includes(p.layout)) out.push(`${at}.layout must be one of ${LAYOUTS.join(", ")}`);
    if (p.fx !== undefined && !FX.includes(p.fx)) out.push(`${at}.fx must be one of ${FX.join(", ")}`);
  });
  return out;
}
export function cardProblems(cards, where = "cards") {
  if (cards === undefined) return [];
  if (!Array.isArray(cards)) return [`${where} must be an array`];
  const out = [];
  cards.forEach((c, k) => {
    const at = `${where}[${k}]`;
    if (!c || typeof c !== "object") { out.push(`${at} must be an object`); return; }
    if (!CARD_KINDS.includes(c.kind)) out.push(`${at}.kind must be one of ${CARD_KINDS.join(", ")}`);
    if (!str(c.name)) out.push(`${at}.name must be a non-empty string`);
    if (c.note !== undefined && typeof c.note !== "string") out.push(`${at}.note must be a string`);
    if (c.art !== undefined && typeof c.art !== "string") out.push(`${at}.art must be a string`);
  });
  return out;
}

// --- art ---
const img = (src, alt, cls = "") => `<img class="cpanel-img ${cls}" src="${esc(src)}" alt="${esc(alt)}" onerror="this.remove()">`;
const plainBg = () => `<div class="cpanel-plain" aria-hidden="true"></div>`;
const PLAIN = { kind: "bg", html: plainBg() };

// Evidence that must not be drawn (weapons, remains); the caption still tells the story.
const WEAPON = /\b(hatchets?|axes?|knife|knives|dagger|weapons?|guns?|pistols?|revolvers?|rifles?|razors?|remains|corpse|body|bodies)\b/i;
export const isWeapon = e => !!e && WEAPON.test(`${e.id || ""} ${e.name || ""}`.replace(/-/g, " "));

// Evidence a comic may draw: the case's own evidence first, then history.comicEvidence, the shared pool of a
// three-role case (cases/*-common.js). Roles share one "What really happened" comic but each holds only a subset of
// the evidence, so the pool lets every role draw the same panel. The pool is art only: never added to the court record.
export function comicEvidence(c, id) {
  const own = ((c && c.evidence) || []).find(x => x && x.id === id);
  if (own) return own;
  const pool = c && c.history && Array.isArray(c.history.comicEvidence) ? c.history.comicEvidence : [];
  return pool.find(x => x && x.id === id) || null;
}

// Art keys "witness:<id>" / "evidence:<id>" in a case's comics and cards (history.comic, history.cards,
// introComic.comic, introComic.cards) that do not resolve in THAT case, so the panel would quietly show the
// background instead. [] = fine. Used by tools/check.mjs and test/comic-art.test.js.
export function unresolvedArt(c) {
  const out = [];
  const scan = (list, where) => (Array.isArray(list) ? list : []).forEach((p, k) => {
    const m = /^(witness|evidence):(.+)$/.exec(p && typeof p.art === "string" ? p.art.trim() : "");
    if (!m) return;
    const found = m[1] === "witness" ? ((c && c.witnesses) || []).some(w => w && w.id === m[2]) : !!comicEvidence(c, m[2]);
    if (!found) out.push(`${where}[${k}] art "${p.art}" does not resolve in this case (no ${m[1]} with id "${m[2]}")`);
  });
  const h = (c && c.history) || {}, ic = (c && c.introComic) || {};
  scan(h.comic, "history.comic"); scan(h.cards, "history.cards");
  scan(ic.comic, "introComic.comic"); scan(ic.cards, "introComic.cards");
  return out;
}

// One art id for a case: { kind, html }. Unknown ids, missing witnesses/evidence and missing art never 404.
export function comicArt(art, c, ctx = {}) {
  const bg = () => { const b = backgroundArt(ctx.manifest, c); return { kind: "bg", html: b ? img(b, "", "bg") : plainBg() }; };
  const a = typeof art === "string" ? art.trim() : "";
  if (a === "jeri") return ctx.jeriSrc ? { kind: "jeri", html: img(ctx.jeriSrc, "Jeri", "char") } : { kind: "jeri", html: silhouetteSvg("Jeri") };
  if (a === "cass") return ctx.cassSrc ? { kind: "cass", html: img(ctx.cassSrc, "Cass", "char") } : bg();
  // "silhouette": a dark unnamed figure, for a real defendant who must have no portrait (never a manifest lookup).
  if (a === "silhouette") return { kind: "silhouette", html: `<span class="sil-dark">${silhouetteSvg("Silhouette")}</span>` };
  if (a === "establish") { const b = bg(); return { kind: "establish", html: b.html }; }   // establishing shot: the case background
  if (a === "aide") {   // the aide (src/aide.js): manifest.aide {expr: path}
    const m = ctx.manifest && ctx.manifest.aide, src = m && (m.neutral || Object.values(m)[0]);
    return src ? { kind: "aide", html: img(src, "MD", "char") } : bg();
  }
  const [type, id] = a.split(":");
  if (type === "witness" && id) {
    const w = ((c && c.witnesses) || []).find(x => x.id === id);
    if (!w) return bg();
    const src = witnessArt(ctx.manifest, c.id, id);
    return { kind: "witness", html: src ? img(src, w.name, "char") : silhouetteSvg(w.name, w.role) };
  }
  if (type === "evidence" && id) {
    const e = comicEvidence(c, id);
    if (!e || isWeapon(e)) return bg();   // never show a weapon (or remains)
    const src = evidenceArt(ctx.evManifest, c.id, id);
    return { kind: "evidence", html: src ? img(src, e.name, "ev") : `<span class="cpanel-evsvg">${fallbackIconSvg(evidenceIcon(e))}</span>` };
  }
  return bg();
}
export const artResolver = (c, ctx = {}) => art => comicArt(art, c, ctx);

// --- rendering ---
export const revealStyle = k => `--i:${Math.max(0, k | 0)}`;

function bubbleHtml(b) {
  if (!b || !str(b.text)) return "";
  return `<p class="bubble">${str(b.speaker) ? `<strong class="bubble-who">${esc(b.speaker)}:</strong> ` : ""}${esc(b.text)}</p>`;
}

function panelHtml(p, k, resolveArt, st = "") {
  const a = (resolveArt && resolveArt(p.art)) || PLAIN;
  const cls = ["cpanel", st, `art-${word(a.kind)}`, p.bubble && str(p.bubble.text) ? "has-bubble" : "",
    LAYOUTS.includes(p.layout) && p.layout !== "normal" ? `layout-${p.layout}` : "", FX.includes(p.fx) ? `fx-${p.fx}` : ""].filter(Boolean).join(" ");
  return `<figure class="${cls}" style="${revealStyle(k)}"><div class="cpanel-art" aria-hidden="true">${a.html}</div><div class="halftone" aria-hidden="true"></div>`
    + `<figcaption class="caption">${esc(p.caption)}</figcaption>${bubbleHtml(p.bubble)}</figure>`;   // read in order: caption, then the bubble
}

function cardHtml(c, k, resolveArt) {
  const kind = CARD_KINDS.includes(c.kind) ? c.kind : "witness";
  const a = c.art && resolveArt ? resolveArt(c.art) : null;
  return `<article class="ccard kind-${kind}" style="${revealStyle(k)}"><div class="ccard-art" aria-hidden="true">${a ? a.html : plainBg()}</div>`
    + `<div class="ccard-body"><p class="ccard-kind">${esc(kind)}</p><h3 class="ccard-name">${esc(c.name)}</h3>${str(c.note) ? `<p class="ccard-note">${esc(c.note)}</p>` : ""}</div></article>`;
}

// Stepper (Telltale-style reveal). comicSteps(panels, opts) = number of steps: the title panel (if any), each
// panel, and the file cards as one last step. Pass opts.step = index of the newest revealed step (0-based) to
// comicHtml: later steps are not rendered, the newest gets class "cstep-current", earlier ones "cstep-past"
// (CSS hides past steps on phones: one panel per screen). Omit step to show everything (backward compatible).
const validPanels = panels => Array.isArray(panels) ? panels.filter(p => p && str(p.caption)) : [];
const validCards = cards => Array.isArray(cards) ? cards.filter(c => c && str(c.name)) : [];
export const comicSteps = (panels, opts = {}) => (str(opts.title) ? 1 : 0) + validPanels(panels).length + (validCards(opts.cards).length ? 1 : 0);
export const comicDone = (panels, opts = {}) => opts.step === undefined || opts.step === null || opts.step >= comicSteps(panels, opts) - 1;

export function comicHtml(panels, opts = {}) {
  const { title, subtitle, body = "", resolveArt, mode = "outro", cards, label } = opts;
  const list = validPanels(panels);
  const head = str(title) ? 1 : 0;
  const stepping = Number.isInteger(opts.step);
  const step = stepping ? Math.max(0, opts.step) : Infinity;
  const st = k => !stepping ? "" : k === step ? "cstep-current" : "cstep-past";
  const titleHtml = head ? `<section class="cpanel title ${st(0)}" style="${revealStyle(0)}"><div class="halftone" aria-hidden="true"></div><h2 class="comic-title">${esc(title)}</h2>`
    + `${str(subtitle) ? `<p class="comic-headline">${esc(subtitle)}</p>` : ""}${body}</section>` : "";
  const cardList = validCards(cards), cardsAt = head + list.length;
  const cardsHtml = cardList.length && step >= cardsAt ? `<div class="comic-cards ${st(cardsAt)}" role="list" aria-label="File cards">${cardList.map((c, k) => `<div role="listitem">${cardHtml(c, cardsAt + k, resolveArt)}</div>`).join("")}</div>` : "";
  return `<div class="comic comic-${word(mode)}${stepping ? " stepping" : ""}" role="group" aria-label="${esc(label || `Comic: ${list.length + head} panels`)}"><div class="comic-page">`
    + titleHtml + list.map((p, k) => head + k <= step ? panelHtml(p, stepping ? 0 : head + k, resolveArt, st(head + k)) : "").join("") + `</div>${cardsHtml}</div>`;
}

// --- the What really happened outro for a case (history.comic) ---
export const comicProblems = c => (c && c.history && c.history.comic !== undefined)
  ? [...panelProblems(c.history.comic, "history.comic"), ...cardProblems(c.history.cards, "history.cards"), ...poolProblems(c.history.comicEvidence)] : [];
// history.comicEvidence (optional): [{ id, name, desc? }] shared evidence the comic may draw (see comicEvidence).
function poolProblems(pool) {
  if (pool === undefined) return [];
  if (!Array.isArray(pool)) return ["history.comicEvidence must be an array"];
  return pool.flatMap((e, k) => e && str(e.id) && str(e.name) ? [] : [`history.comicEvidence[${k}] needs an id and a name`]);
}
export const hasComic = c => !!(c && c.history && Array.isArray(c.history.comic) && c.history.comic.length) && comicProblems(c).length === 0;
