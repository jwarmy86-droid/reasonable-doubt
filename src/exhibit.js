// [exhibit] W2-A: redacted exhibit cards for the Case file. Pure functions that return HTML strings (no DOM, no network).
// A card NEVER shows an image of a person or a body: it draws only black redaction bars over a placeholder block,
// a header line ("EXHIBIT 14 · Photograph · North bedroom · NOT REPRODUCED") and the record's own TEXT description of
// what the exhibit showed. The description is a passage ({summary, record, full} or a string) picked by detail level
// and tagged RECORD / DISPUTED with its source and page (docs/CONTENT_POLICY.md).
// Data: case.exhibits = [{ id, kind, title, location, description: passage, notReproduced: true }].
import { pickVariant, hitTopics, effectiveLevel, childCapHtml } from "./detail.js";

export const EXHIBIT_KINDS = {
  "photograph": "Photograph",
  "autopsy-report": "Autopsy report",
  "scene-photo": "Scene photograph",
  "document": "Document",
  "object": "Physical exhibit",
};
export const NOT_REPRODUCED_LINE = "Not reproduced out of respect for the person shown.";
export const NOT_REPRODUCED_PLAIN = "Not reproduced.";   // objects and documents: no person is shown, so no respect wording
export const notReproducedLine = ex => (ex && (ex.kind === "object" || ex.kind === "document") ? NOT_REPRODUCED_PLAIN : NOT_REPRODUCED_LINE);

export const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const kindLabel = k => EXHIBIT_KINDS[k] || "Exhibit";

// Usable exhibits only: an id and a description with text at the chosen level.
export function exhibitList(caseData, level) {
  const a = caseData && Array.isArray(caseData.exhibits) ? caseData.exhibits : [];
  return a.filter(x => x && typeof x === "object" && x.id != null && pickVariant(x.description, level).trim());
}

// "14" from an id like "14" / "ex-14"; other ids are shown as given (upper case).
export function exhibitNumber(id) {
  const s = String(id ?? "").trim();
  const m = s.match(/(\d+[A-Za-z]?)$/);
  return (m ? m[1] : s).toUpperCase();
}

// Header facts in reading order: ["EXHIBIT 14", "Photograph", "North bedroom", "NOT REPRODUCED"].
export function exhibitHeaderParts(ex) {
  return ["EXHIBIT " + exhibitNumber(ex.id), kindLabel(ex.kind), ex.location ? String(ex.location) : "", "NOT REPRODUCED"].filter(Boolean);
}

// Tag + source line. A plain-string description has no tag (nothing to cite); a tagged one shows RECORD / DISPUTED / DRAMATISATION.
export function exhibitSourceLine(desc) {
  if (!desc || typeof desc !== "object") return { tag: "", cite: "" };
  const tag = ["RECORD", "DISPUTED", "DRAMATISATION", "FICTION"].includes(desc.tag) ? desc.tag : "";
  const cite = [desc.source ? String(desc.source) : "", desc.page != null && desc.page !== "" ? (/^\d/.test(String(desc.page)) ? "p. " : "") + desc.page : ""].filter(Boolean).join(", ");
  return { tag, cite };
}

// Deterministic redaction bars from the id: [{ y, w }], w = percent of the block width. Decorative only.
export function redactionBars(id) {
  let h = 2166136261;
  for (const ch of String(id ?? "")) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  const bars = [];
  for (let i = 0; i < 5; i++) { h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; bars.push({ y: 10 + i * 17, w: 40 + (h % 51) }); }
  return bars;
}
function blockSvg(id) {
  const bars = redactionBars(id).map(b => `<rect class="ex-bar" x="8" y="${b.y}" width="${(b.w * 1.84).toFixed(1)}" height="12"/>`).join("");
  return `<svg class="ex-block" viewBox="0 0 200 96" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect class="ex-page" x="0" y="0" width="200" height="96"/>${bars}</svg>`;
}

// One card. `level` = "summary" | "record" | "full".
export function exhibitCardHtml(ex, level) {
  const parts = exhibitHeaderParts(ex), text = pickVariant(ex.description, level), { tag, cite } = exhibitSourceLine(ex.description);
  const uid = "ex-" + String(ex.id).replace(/[^A-Za-z0-9_-]/g, "");
  const meta = (tag || cite) ? `<p class="ex-src">${tag ? `<span class="ex-tag ex-tag-${tag.toLowerCase()}">${tag}</span>` : ""}${cite ? `<span class="ex-cite">Source: ${esc(cite)}</span>` : ""}</p>` : "";
  return `<article class="ex-card" role="listitem" aria-labelledby="${uid}-h">
    <h3 class="ex-head" id="${uid}-h">${parts.map(esc).join('<span class="sr-only">,</span> <span aria-hidden="true">&middot;</span> ')}<span class="sr-only">.</span></h3>
    ${ex.title ? `<p class="ex-title">${esc(ex.title)}</p>` : ""}
    ${blockSvg(ex.id)}<span class="sr-only">Placeholder block with black bars. It is not an image of the exhibit.</span>
    <p class="ex-nr">${esc(notReproducedLine(ex))}</p>
    <div class="ex-desc"><p class="ex-label">What the record says this exhibit showed</p><p class="ex-text" id="${uid}-t">${esc(text)}</p>${meta}</div></article>`;
}

// The whole section; "" when the case has no usable exhibits.
export function exhibitsHtml(caseData, level, off = []) {
  level = effectiveLevel(caseData, level);   // child-victim cases: Summary only
  const list = exhibitList(caseData, level);
  if (!list.length) return "";
  const hit = hitTopics(caseData, off);
  if (hit.length) {   // the player opted out of a topic this case covers: same plain line and 44px button as the Adult record
    return `<section class="panel ex-section ex-hidden" aria-labelledby="ex-sec"><h2 id="ex-sec">Exhibits</h2>`
      + `<p class="note">Hidden because you chose to avoid: ${esc(hit.join(", "))}. Change in Content and settings.</p>`
      + `<button data-content>Content and settings</button></section>`;
  }
  return `<section class="panel ex-section" aria-labelledby="ex-sec"><h2 id="ex-sec">Exhibits</h2>
    <p class="note">Exhibits are described in the record's own words. No images of any person are shown.</p>${childCapHtml(caseData)}
    <div class="ex-list" role="list" aria-label="Exhibits">${list.map(x => exhibitCardHtml(x, level)).join("")}</div></section>`;
}
