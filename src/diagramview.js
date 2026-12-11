// [diagram] "Adult record" for the Case file: the case's `adult` passages (scene, wounds, examinations, time of death)
// and its schematic `diagrams` (src/diagram.js), shown at the player's detail level (src/detail.js).
// Pure HTML strings + one small DOM mount; unit tested in test/diagramview.test.js.
// Rules (docs/CONTENT_POLICY.md): the whole section sits behind the 18+ gate (the app only reaches it after the gate),
// follows the player's topic opt-outs, shows diagrams only at Record and Full detail, and never shows a wound without a
// record citation (diagramProblems(), run by tools/check.mjs as [diagram-ref]).
// The closed-section label defaults to "the scene, the wounds and the autopsies"; a case sets `adult.heading` to describe its own record.
import { esc } from "./view.js";
import { pickVariant, hitTopics, effectiveLevel, isChildCase, childCapHtml } from "./detail.js";
import { bodyDiagram, sceneDiagram, diagramLegend } from "./diagram.js";

export const hasAdult = c => !!c && !!c.adult && Array.isArray(c.adult.sections) && c.adult.sections.length > 0;
const items = c => (c && c.diagrams && Array.isArray(c.diagrams.items) ? c.diagrams.items : []);

// Problems that must fail the check: any wound or evidence marker without a record citation, any kind that is unknown.
export function diagramProblems(c) {
  const out = [];
  for (const d of items(c)) {
    const where = `${c.id}/diagrams/${d.id || "?"}`;
    if (!d.id) out.push(`${where}: diagram needs an id`);
    if (d.kind !== "body" && d.kind !== "scene") { out.push(`${where}: kind must be body or scene`); continue; }
    const list = d.kind === "body" ? d.spec && d.spec.wounds : d.spec && d.spec.markers;
    (Array.isArray(list) ? list : []).forEach((m, i) => {
      if (m.ref == null || !String(typeof m.ref === "string" ? m.ref : (m.ref.source || "")).trim()) out.push(`${where}: ${d.kind === "body" ? "wound" : "marker"} ${i + 1} has no record citation (ref)`);
    });
  }
  return out;
}

const TAG_LABEL = { RECORD: "RECORD", DISPUTED: "DISPUTED", FICTION: "FICTION" };
function passageHtml(p, level) {
  const text = pickVariant(p, level);
  if (!text) return "";
  const tag = TAG_LABEL[p.tag] || "";
  return `<article class="adult-p${p.tag === "DISPUTED" ? " disputed" : ""}">`
    + `<p>${tag ? `<span class="adult-tag ${esc(p.tag.toLowerCase())}">${tag}</span> ` : ""}${esc(text)}</p>`
    + `<p class="adult-src">Source: ${esc(p.source)}. Page: ${esc(p.page)}.</p></article>`;
}

function diagramHtml(d) {
  const spec = d.spec || {};
  const svg = d.kind === "scene" ? sceneDiagram(spec) : bodyDiagram(spec);
  return `<figure class="adult-fig"><figcaption>${esc(d.title || "Diagram")}</figcaption><div class="dg-scroll" tabindex="0" role="group" aria-label="Diagram, scrolls sideways on narrow screens">${svg}</div>`
    + `<details class="adult-textalt"><summary>Text version of this diagram</summary>${diagramLegend(spec, d.kind)}</details></figure>`;
}

// The whole section as one <details> (closed by default). Returns "" when the case has no adult record.
export function adultRecordHtml(c, level = "record", off = []) {
  if (!hasAdult(c)) return "";
  level = effectiveLevel(c, level);   // child-victim cases: Summary only
  const hit = hitTopics(c, off);
  const label = (c.adult && typeof c.adult.heading === "string" && c.adult.heading.trim()) || "the scene, the wounds and the autopsies";   // per-case `adult.heading`
  const head = `<summary>Adult record (18+): ${esc(label)}</summary>`;
  if (hit.length) {   // one plain line and a 44px button; no heading and no empty details
    return `<section class="panel cf-adult cf-adult-hidden"><p class="note">Hidden because you chose to avoid: ${esc(hit.join(", "))}. Change in Content and settings.</p>`
      + `<button data-content>Content and settings</button></section>`;
  }
  const a = c.adult;
  const sections = a.sections.map(s => `<section class="adult-sec"><h3>${esc(s.title)}</h3>${(s.passages || []).map(p => passageHtml(p, level)).join("")}</section>`).join("");
  const dg = items(c);
  const diagrams = dg.length && !isChildCase(c)   // never a diagram for a child-victim case
    ? (level === "summary"
      ? `<section class="adult-sec"><h3>Diagrams</h3><p class="note">Diagrams are shown at the Record and Full detail levels. Change this in Content and settings.</p></section>`
      : `<section class="adult-sec"><h3>Diagrams</h3>${c.diagrams.note ? `<p class="note">${esc(c.diagrams.note)}</p>` : ""}${dg.map(diagramHtml).join("")}</section>`)
    : "";
  return `<section class="panel cf-adult" aria-labelledby="adult-h"><h2 id="adult-h" class="adult-h">Adult record</h2><details>${head}`
    + `<p class="adult-remember">${esc(a.remembrance || "")}</p><p class="note">${esc(a.notice || "")}</p>${childCapHtml(c)}`
    + (isChildCase(c) ? "" : `<p class="note">Detail level: ${esc(level)}. Change it in Content and settings.</p>`) + `${sections}${diagrams}</details></section>`;
}

// [diagram] main.js hook: after the Case file renders, add the adult record under the People tab. Safe to call any time.
export function mountAdultRecord(root, c, level, off, tab = "people") {
  if (!root || tab !== "people" || !hasAdult(c)) return;
  const body = root.querySelector(".cf-body");
  if (body) body.insertAdjacentHTML("afterend", adultRecordHtml(c, level, off));
}
