// Pure view helpers (no DOM access) so they can be unit tested.
// Portrait config: swapping in v2 art is a one-line change (src). pos = object-position;
// zoom/origin crop into the picture (the v1 Jeri render has a stray star in its top-left
// corner, so we zoom past it).
const R = "assets/characters/renders/";
export const PORTRAITS = {
  // v3 art has padding; zoom/origin are tuned for the fixed 96px square stage frame (face centred, top-aligned image).
  wanjeri: { src: R + "v3/wanjeri_neutral.png", fallback: "assets/characters/wanjeri.svg", alt: "Jeri", pos: "50% 0%", zoom: 1.8, origin: "13% 31%",
    expressions: { neutral: R + "v3/wanjeri_neutral.png", smirk: R + "v3/wanjeri_smirk.png", shocked: R + "v3/wanjeri_shocked.png", thinking: R + "v3/wanjeri_thinking.png" } },
  cass: { src: R + "v3/cass_goofy.png", fallback: "assets/characters/cass.svg", alt: "Cass", pos: "50% 0%", zoom: 1.3, origin: "50% 0%",
    // Optional alert pose shown ~1.2 s after Bark/Fetch/Eyes (src/pose.js). The file may not exist yet:
    // a failed load leaves Cass goofy for the rest of the page load.
    alert: { src: R + "v3/cass_alert_v3.png", zoom: 1.6, origin: "50% 14%" } },
};

export function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// Fixed-ratio frame around an <img>; falls back to the SVG if the render is missing.
// src: optional image override (src/poses.js resolves outfit / v4 art); default PORTRAITS[key].src.
export function portraitHtml(key, cls = "port", src = null) {
  const p = PORTRAITS[key];
  return `<span class="frame ${cls}" style="--zoom:${p.zoom};--origin:${p.origin}"><img src="${src || p.src}" alt="${p.alt}" style="object-position:${p.pos}" onerror="this.onerror=null;this.src='${p.fallback}'"></span>`;
}

// Same frame, one stacked <img> per expression; only the .on one is visible (CSS crossfade, fixed frame size).
// urls: optional {name: url} map (src/poses.js expressionUrls) used instead of PORTRAITS[key].expressions.
export function expressionStackHtml(key, expr, cls = "port", urls = null) {
  const p = PORTRAITS[key], ex = urls || p.expressions || {};
  const imgs = Object.keys(ex).map(n => `<img class="expr${n === expr ? " on" : ""}" data-expr="${n}" src="${ex[n]}" alt="${n === expr ? p.alt : ""}" ${n === expr ? "" : 'aria-hidden="true"'} style="object-position:${p.pos}" onerror="this.onerror=null;this.src='${p.fallback}'">`).join("");
  return `<span class="frame ${cls} stack" style="--zoom:${p.zoom};--origin:${p.origin}">${imgs}</span>`;
}

// Menu hero: the whole render, uncropped (object-fit: contain), so faces are never cut off. Uses the same PORTRAITS src.
export function heroPortraitHtml(key, src = null) {
  const p = PORTRAITS[key];
  return `<img class="hero-img" src="${src || p.src}" alt="${p.alt}" onerror="this.onerror=null;this.src='${p.fallback}'">`;
}

// Track of a case: historical (default), modern or fiction. Labels are the menu group headings.
export const TRACK_LABELS = { historical: "Historical", modern: "Modern", fiction: "Fiction" };
export const trackKey = c => (c && TRACK_LABELS[c.track] ? c.track : "historical");
export function trackLabel(c) { return TRACK_LABELS[trackKey(c)]; }

export function heartsHtml(max, used) {
  const left = Math.max(0, max - used);
  return `<div class="hearts" role="img" aria-label="${left} of ${max} penalty hearts left">${"♥".repeat(left)}${"♡".repeat(max - left)}</div>`;
}

// Plain-text summary of hearts for the live region and the "Not quite" message.
export function heartsText(max, used) { return `${Math.max(0, max - used)} of ${max} hearts left`; }

export const REAL_EVENTS_NOTICE = "Based on real events. Dialogue is dramatized; see the case sources.";
export const FICTION_NOTICE = "Fiction: not based on real events.";
// The notice shown on the menu and the content-warning screen for a given case.
export function trackNotice(c) { return trackKey(c) === "fiction" ? FICTION_NOTICE : REAL_EVENTS_NOTICE; }

// Draft status: cases not signed off by the owner show a visible Draft badge/banner.
export const isDraft = c => !!c && c.status === "draft";
export function draftBanner(c) {
  if (!isDraft(c)) return "";
  return trackKey(c) === "fiction" ? "Draft fiction." : "Draft: this case has not been signed off by the owner; historical wording is dramatized.";
}
// Age rating: cases with minAge (16 or 18) show a small "16+"/"18+" tag on the menu card and lead the content notice
// with the full warning list (no collapsed "Read notice"). 0 when the case has no minAge.
export const minAgeOf = c => (c && Number.isInteger(c.minAge) && c.minAge > 0 ? c.minAge : 0);
export function ageTagHtml(c) {
  const a = minAgeOf(c);
  // Screen readers hear "(ages 18 and over)" from the hidden span; the visible "18+" is hidden from them.
  return a ? `<span class="age-tag" title="Content for ages ${a} and over"><span aria-hidden="true">${a}+</span><span class="sr-only">(ages ${a} and over)</span></span>` : "";
}
// Content topics (1-3 short plain phrases, only on minAge cases): one muted line under the title on the menu row.
// The whole line is one text node, so a screen reader reads it with the row.
export const topicsOf = c => (c && minAgeOf(c) && Array.isArray(c.contentTopics) ? c.contentTopics.filter(t => typeof t === "string" && t.trim()) : []);
export function topicsLineHtml(c) {
  const t = topicsOf(c);
  return t.length ? `<div class="topics-line">Covers: ${esc(t.join(", "))}</div>` : "";
}
// Menu rows: the game is 18+ as a whole (first-run gate), so a per-row tag only shows when a case's minAge differs from it.
export const GAME_MIN_AGE = 18;
export const menuAgeTagHtml = c => (minAgeOf(c) && minAgeOf(c) !== GAME_MIN_AGE ? ageTagHtml(c) : "");
export const DRAFT_TIP = "Draft: this case has not been signed off by the owner";
export function draftBadgeHtml(c, cls = "draft-badge") {
  return isDraft(c) ? `<span class="${cls}" title="${DRAFT_TIP}" aria-label="${DRAFT_TIP}">Draft</span>` : "";
}

// Which key does what (kept as data so tests can check the map).
export const KEYS = { p: "press", e: "evidence", b: "bark", f: "fetch", y: "eyes", ArrowLeft: "prev", ArrowRight: "next" };
export function keyAction(key) { return KEYS[key] || KEYS[String(key).toLowerCase()] || null; }

// How-to-play text (shown in the persistent help panel).
export const HOW_TO_PLAY = [
  ["Press", "Asks the witness for more detail on the statement on screen. It is free. Use it a lot."],
  ["Present", "Shows one piece of evidence from your Court Record against the statement on screen only. Right evidence exposes a contradiction; wrong evidence costs a heart."],
  ["Hearts", "Each wrong Present costs one heart. Lose them all and the jury is lost, but you can retry from the last witness."],
  ["Cass: Bark", "Cass growls if the statement on screen hides a contradiction. She also barks at squirrels. Limited uses."],
  ["Cass: Fetch", "Cass fetches a missing piece of evidence for your Court Record. She brings the wrong thing first. Limited uses."],
  ["Cass: Eyes", "Puppy eyes can soften a witness who likes dogs so they say more when pressed. Once per witness."],
  ["Hint (H)", "Stuck? Press Hint (or H) for up to three nudges: which statement to look at again, what kind of exhibit, then a short list. Hints never cost a heart."],
  ["Touch screens", "Tap the text box to read on (long text scrolls first), swipe it left or right for the next or previous statement, and tap or long-press a Court Record card (or its picture) to see that evidence up close."],   // [touch]
];

// Mistrial card helpers (pure). Free hint: the first statement of the witness on the stand that still hides a contradiction.
export function mistrialHint(g) {
  const w = g && g.caseData && g.caseData.witnesses ? g.caseData.witnesses[g.witnessIdx] : null;
  if (!w) return null;
  const found = g.found || [];
  const idx = w.statements.findIndex(s => s.contradictedBy && !found.includes(s.id));
  return idx < 0 ? null : `Hint: statement ${idx + 1} of ${w.name} does not hold up`;
}
export function wentWrong(g) {
  const n = g.penalties || 0, max = g.caseData.maxPenalties;
  return `What went wrong: ${n} of your ${max} Present attempts did not contradict the statement on screen. Press a statement first, check the Court Record, and Present only when the facts clash.`;
}

// Live-region text for a Present result (pure so it can be tested).
export function presentAnnouncement(r, heartsLine) {
  return r.correct ? `Correct evidence. ${plain(r.text)}` : `Wrong evidence. ${heartsLine}. ${plain(r.text)}`;
}

// Strip html tags so a message can go in the live region as plain text.
export function plain(html) { return String(html).replace(/<br>/g, " ").replace(/<[^>]*>/g, "").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"); }
