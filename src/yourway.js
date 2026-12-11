// [yourway] W26-A "Your way" review (docs/YOURWAY.md). An optional, collapsed list on the end screen:
// which statements the player broke (and with which exhibit, g.foundBy) and which they did not reach.
// Pure HTML builder, no DOM. Uses only the case's own statement text and exhibit names (no new claims),
// plain words, no score or grade. Quoted text is dropped (counts only) for child-victim cases and when a
// topic the player opted out of applies to the case.
import { esc } from "./view.js";
import { requiredContradictions, acceptedEvidence } from "./engine.js";
import { shortText } from "./recap.js";
import { textAllowed } from "./notebook.js";

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// Data: { total, quoted, broke: [{who, text, exhibit, other}], missed: [{who, text}] }; text is "" when quoting is not allowed.
export function yourWayRows(g, off = []) {
  const c = g && g.caseData;
  if (!c || !Array.isArray(c.witnesses)) return { total: 0, quoted: false, broke: [], missed: [] };
  const quote = textAllowed(c, off);
  const evName = id => { const e = (c.evidence || []).find(x => x.id === id); return e ? e.name : id; };
  const found = g.found || [], by = g.foundBy || {};
  const broke = [], missed = [];
  for (const w of c.witnesses) for (const s of w.statements || []) {
    if (!s.contradictedBy || w.secondLook) continue;   // [secondlook] optional pass is not part of "your way"
    const text = quote ? shortText(s.text) : "";
    if (found.includes(s.id)) {
      const used = by[s.id] || s.contradictedBy;
      broke.push({ who: w.name, text, exhibit: quote ? evName(used) : "", other: used !== s.contradictedBy && acceptedEvidence(s).includes(used) });
    } else missed.push({ who: w.name, text });
  }
  return { total: requiredContradictions(c).length, quoted: quote, broke, missed };
}

// The review as HTML ("" when the case has nothing to review).
export function yourWayHtml(g, off = []) {
  const r = yourWayRows(g, off);
  if (!r.total) return "";
  const counts = `<p class="yw-count">${esc(plural(r.broke.length, "statement", "statements"))} broken, ${esc(plural(r.missed.length, "statement", "statements"))} not reached, of ${r.total}.</p>`;
  const row = (x, how) => `<li>${esc(x.who)}: &ldquo;${esc(x.text)}&rdquo;${how}</li>`;
  const list = (title, rows, how) => rows.length ? `<h3>${title}</h3><ul class="yw-list">${rows.map(x => row(x, how(x))).join("")}</ul>` : "";
  const body = r.quoted
    ? list("Statements you broke", r.broke, x => ` <span class="by">Set against: ${esc(x.exhibit)}${x.other ? " (another exhibit that also applies)" : ""}</span>`)
      + list("Statements you did not reach", r.missed, () => "")
    : `<p class="note">Statement text is not shown for this case.</p>`;
  return `<details class="yourway"><summary>Your way: review this run</summary><div class="yw-body">${counts}${body}</div></details>`;
}
