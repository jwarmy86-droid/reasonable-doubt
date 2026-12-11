// Case file screen (People / Timeline / Notes). Pure helpers, no DOM access, so they unit test.
// It only re-shows data the case already has (names, roles, subtitle, intro, an optional `timeline`
// array) plus the player's progress; it never parses evidence text, so it adds no new historical claims.
import { esc, portraitHtml } from "./view.js";
import { witnessArt, silhouetteSvg } from "./stage.js";
import { recapLines } from "./recap.js";
import { requiredContradictions } from "./engine.js";
import { pinsHtml } from "./pins.js";   // "Your pins" (src/pins.js)
import { aideButtonHtml, aideArt, AIDE_NAME, AIDE_ROLE } from "./aide.js";   // "Review with MD" (src/aide.js)

import { sourceTrailBodyHtml } from "./sourcetrail.js";   // [sources] W33-C "Where the statements come from"

export const CF_TABS = [["people", "People"], ["timeline", "Timeline"], ["notes", "Notes"], ["sources", "Sources"]];
export const cfTabKey = t => (CF_TABS.some(([k]) => k === t) ? t : "people");

// Status of witness i: "Testified" (done), "On the stand" (being questioned now) or "Not yet".
export function witnessStatus(game, i) {
  if (!game) return "Not yet";
  if (i < game.witnessIdx) return "Testified";
  if (i === game.witnessIdx) return game.phase === "testimony" ? "On the stand" : "Testified";
  return "Not yet";
}

// One row per witness: { id, name, role, status, exposed, art }. exposed = statements the player has proved false.
// The count never reveals how many contradictions a witness still hides.
export function peopleRows(game, manifest) {
  const c = game && game.caseData;
  if (!c || !Array.isArray(c.witnesses)) return [];
  const found = game.found || [];
  return c.witnesses.map((w, i) => ({ w, i })).filter(x => !x.w.secondLook /* [secondlook] a recalled witness is the same person */).map(({ w, i }) => ({
    id: w.id, name: w.name, role: w.role || "",
    status: witnessStatus(game, i),
    exposed: (w.statements || []).filter(s => s.contradictedBy && found.includes(s.id)).length,
    art: witnessArt(manifest, c.id, w.id),
  }));
}

// Year in brackets at the end of a subtitle, e.g. "Rex v. Crippen (1910)" -> "1910"; else "".
export function subtitleYear(sub) {
  const m = String(sub || "").match(/\((\d{4})\)\s*$/);
  return m ? m[1] : "";
}
// Subtitle without that year: "Rex v. Crippen (1910)" -> "Rex v. Crippen".
export const subtitleName = sub => String(sub || "").replace(/\s*\(\d{4}\)\s*$/, "").trim();

// Opening line of the intro when it starts "Place, [Month] Year." -> { place, when }; else null.
export function introSetting(intro) {
  const first = Array.isArray(intro) ? intro[0] : intro;
  const m = String(first || "").match(/^([A-Z][^,.]{1,40}), ((?:[A-Z][a-z]+ )?\d{4})\./);
  return m ? { place: m[1], when: m[2] } : null;
}

// Timeline rows [{ when, what }]. A case may give its own `timeline` array [{when, what}]; otherwise the
// rows are built from the subtitle, the intro's opening "Place, Month Year." and the order of witnesses.
export function timelineRows(game) {
  const c = game && game.caseData;
  if (!c) return [];
  const own = Array.isArray(c.timeline) ? c.timeline.filter(x => x && typeof x.what === "string" && x.what.trim()) : [];
  if (own.length) return own.map(x => ({ when: typeof x.when === "string" ? x.when : "", what: x.what }));
  const rows = [];
  const year = subtitleYear(c.subtitle);
  if (c.subtitle) rows.push({ when: year, what: year ? subtitleName(c.subtitle) : c.subtitle });
  const set = introSetting(c.intro);
  if (set) rows.push({ when: set.when, what: `Setting: ${set.place}` });
  (c.witnesses || []).forEach((w, i) => !w.secondLook && rows.push({ when: `Witness ${i + 1}`, what: `${w.name}${w.role ? ", " + w.role : ""} (${witnessStatus(game, i)})` }));
  return rows;
}

// Notes: the contradictions found so far, in play order (src/recap.js), plus "N of M found".
export function notesData(game, off = []) {
  const c = game && game.caseData;
  const total = c && Array.isArray(c.witnesses) ? requiredContradictions(c).length : 0;
  const lines = recapLines(game, off);
  return { lines, total, count: `${lines.length} of ${total} contradictions found` };
}

const STATUS_CLS = { "Testified": "done", "On the stand": "now", "Not yet": "later" };
const card = (art, name, role, extra) => `<li class="cf-card"><span class="cf-bust" aria-hidden="true">${art}</span>
  <div class="cf-who"><h3>${esc(name)}</h3>${role ? `<p class="cf-role">${esc(role)}</p>` : ""}${extra}</div></li>`;

function peopleHtml(game, manifest, opts = {}) {
  const c = game.caseData, uses = (game.cass && game.cass.uses) || {};
  const witnesses = peopleRows(game, manifest).map(r => {
    const art = r.art ? `<img data-bust data-name="${esc(r.name)}" data-role="${esc(r.role)}" src="${esc(r.art)}" alt="">` : silhouetteSvg(r.name, r.role);
    return card(art, r.name, r.role, `<p class="cf-meta"><span class="cf-status ${STATUS_CLS[r.status]}">${esc(r.status)}</span> <span class="cf-exposed">${r.exposed} ${r.exposed === 1 ? "statement" : "statements"} exposed</span></p>`);
  }).join("");
  const team = card(portraitHtml("wanjeri", "cf-port", opts.jeriSrc), "Jeri", "You, counsel", c.role ? `<p class="cf-meta">${esc(c.role)}</p>` : "")
    + card(portraitHtml("cass", "cf-port"), "Cass", "Jeri's dog", `<p class="cf-meta">Bark ${+uses.bark || 0} left, Fetch ${+uses.fetch || 0} left</p>`)
    + card(aideArt(manifest, "neutral") ? `<img data-bust data-name="${esc(AIDE_NAME)}" data-role="${esc(AIDE_ROLE)}" src="${esc(aideArt(manifest, "neutral"))}" alt="">` : silhouetteSvg(AIDE_NAME, AIDE_ROLE),
      AIDE_NAME, `Jeri's aide: ${AIDE_ROLE.toLowerCase()}`, `<p class="cf-meta">Her sounding board. Reviews are free.</p>`);
  return `<h2 id="cf-sec">People</h2><h3 class="cf-sub">Witnesses</h3><ul class="cf-people">${witnesses}</ul>
    <h3 class="cf-sub">Your side</h3><ul class="cf-people">${team}</ul>`;
}

function timelineHtml(game) {
  const own = Array.isArray(game.caseData.timeline) && game.caseData.timeline.length;
  const rows = timelineRows(game);
  return `<h2 id="cf-sec">Timeline</h2><p class="note">${own ? "Key dates from the case record." : "When and where, then the order in which witnesses take the stand."}</p>
    <ol class="cf-timeline">${rows.map(r => `<li>${r.when ? `<span class="cf-when">${esc(r.when)}</span>` : ""}<span class="cf-what">${esc(r.what)}</span></li>`).join("")}</ol>`;
}

function notesHtml(game, off = []) {
  const n = notesData(game, off);
  return `<h2 id="cf-sec">Notes</h2><p class="cf-count">${esc(n.count)}</p>`
    + (n.lines.length ? `<ul class="cf-notes">${n.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul>`
      : `<p>No contradictions found yet. Press each statement, then Present the evidence that clashes with it.</p>`);
}

// The whole screen. It replaces the play screen (like the Court Record) and is labelled as a dialog.
// opts.jeriSrc: Jeri's field-outfit portrait (src/poses.js); default the court render.
// opts.introReplay: show "Watch the intro" (the case has a comic intro, src/introflow.js).
export function casefileHtml(game, manifest, tab = "people", opts = {}) {
  const t = cfTabKey(tab);
  const body = t === "timeline" ? timelineHtml(game) : t === "notes" ? notesHtml(game, opts.topicsOff || [])
    : t === "sources" ? `<h2 id="cf-sec">Where the statements come from</h2>${sourceTrailBodyHtml(game, opts.topicsOff || []) || "<p>This case has no contradictions to source.</p>"}` : peopleHtml(game, manifest, opts);
  return `<div class="screen flow casefile" role="dialog" aria-modal="true" aria-labelledby="cf-title">
    <header><h1 id="cf-title" tabindex="-1">Case file</h1><p class="note">${esc(game.caseData.title)}</p>
    <div class="row cf-tabs" role="group" aria-label="Case file sections">${CF_TABS.map(([k, label]) =>
      `<button data-cf-tab="${k}" aria-pressed="${k === t}">${label}</button>`).join("")}</div></header>
    <div class="scrollwrap"><div class="scroll">${pinsHtml(game, opts.topicsOff || [])}<section class="panel cf-body" aria-labelledby="cf-sec">${body}</section></div></div>
    <footer class="row"><button data-casefile-close class="primary">Back to the court</button>${aideButtonHtml()}${opts.introReplay ? `<button data-intro-replay>Watch the intro</button>` : ""}</footer></div>`;
}
