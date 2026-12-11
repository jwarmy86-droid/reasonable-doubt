// [sources] W33-C "Where the statements come from": for each contradiction the player proved, the exhibit that proved it and
// the source line the case already carries for that statement. NOTE: `statement.source` documents where the statement's
// wording was drawn from; it does NOT say the exhibit disproves it, so the page never claims that. Pure (no DOM), so it unit
// tests (test/sourcetrail.test.js). It re-shows existing case text (names, `source`, `dramatization`) after removing
// researcher notes (cleanSource); it writes no new historical sentence. Fiction is marked "Invented for this game".
// A missing source reads "Source not listed".
// Child-victim cases and topic opt-outs show counts only (same rule as src/recap.js). See docs/SOURCE_TRAIL.md.
import { esc } from "./view.js";
import { requiredContradictions } from "./engine.js";
import { isChildCase, hitTopics } from "./detail.js";

export const NO_SOURCE = "Source not listed";
export const INVENTED = "Invented for this game";

// Researcher notes that must never reach the player. A source line is split on "; " and any piece matching is dropped.
const GLUE = /docs\/|fact[ -]?map|\brated [A-D]\b|\bgrade [A-D]\b|\bOCR\b|VERIFY BEFORE|\.md\b|historian|fact-checker|researcher|\bTODO\b|\bTBD\b|wording invented|overstatement is invented|\bcondensed\b|\(real testimony|\bNOT read\b|\[secondary|^Appendix [IVXLC\d]+\b|\bthe claim is invented\b|\binvented\b|\bdramati[sz]ed\b|\bcontains errors\b|\bplain-text copy\b|\bpage numbers are printed pages\b|\bsecondary\b/i;
export const hasGlue = t => GLUE.test(String(t || ""));
// Bracketed researcher notes go ("[secondary: ... NOT read]"); a court citation such as "[14th Dist.]" is kept.
const BRACKETS = /\s*\[(?!\d+(?:st|nd|rd|th) Dist\.\])[^\]]*\]/g;
const LEAD_CODE = /^[A-Z]{1,2}\d{1,2}\s*[,:-]\s*/;   // bibliography codes such as "B1, " or "W1 - "
const PAREN = /\s*\([^()]*\)/g;                      // a (...) note: dropped only when it holds glue

// Split on ";" outside brackets, so a "(plain-text copy ...; ...)" aside stays whole.
function topSplit(t) {
  const out = []; let d = 0, cur = "";
  for (const ch of t) {
    if (ch === "(" || ch === "[") d++; else if (ch === ")" || ch === "]") d = Math.max(0, d - 1);
    if (ch === ";" && d === 0) { out.push(cur); cur = ""; } else cur += ch;
  }
  out.push(cur); return out;
}

// A source string made safe for the player: glue removed (brackets, glue notes in parentheses, glue pieces, leading codes).
// Returns "" when nothing is left.
export function cleanSource(src) {
  if (typeof src !== "string") return "";
  let t = src.replace(BRACKETS, "").replace(/'\s*'/g, "");   // empty quote pairs left by removed [stage directions]
  // A (...) aside holding glue loses only its glue pieces (split on ";"), so a hedge beside it survives.
  const trimParen = m => { const keep = m.trim().slice(1, -1).split(/\s*;\s*/).filter(x => x && !GLUE.test(x)); return keep.length ? ` (${keep.join("; ")})` : ""; };
  for (let i = 0; i < 4; i++) t = t.replace(PAREN, m => (/^\s*\(\s*real testimony/i.test(m) ? "" : GLUE.test(m) ? trimParen(m) : m));   // innermost first, outward
  t = t.replace(/\s*\((?=[^)]*$)[^)]*(?:secondary|invented|dramati[sz]ed|contains errors)[^)]*$/i, "");   // an unclosed glue aside
  return topSplit(t).map(p => {
    // inside one piece, drop " - " parts that hold glue ("... pp. 3-4 - wording dramatized")
    const kept = p.trim().replace(LEAD_CODE, "").split(/\s+-\s+/).filter(x => x.trim() && !GLUE.test(x));
    return kept.join(" - ").replace(/\s*[-,:]+\s*$/, "").trim();
  }).filter(Boolean).join("; ").replace(/\bunverified\b/gi, "not confirmed").replace(/\s+/g, " ").replace(/\s*[;-]+\s*$/, "").trim();
}

const isFiction = (c, src) => (c && c.track === "fiction") || /^original fiction\b/i.test(String(src || "").trim());

// { mode: "counts"|"full", total, count, rows }. rows (full mode) = [{ who, exhibit, source, invented, dramatized }] in play order.
// counts mode (child-victim case or opted-out topic): rows = [{ n }] only, no names or text.
export function sourceTrail(game, off = []) {
  const c = game && game.caseData;
  if (!c || !Array.isArray(c.witnesses)) return { mode: "counts", total: 0, count: "", rows: [] };
  const total = requiredContradictions(c).length;
  const plain = isChildCase(c) || hitTopics(c, off).length > 0;
  const evName = id => { const e = (c.evidence || []).find(x => x.id === id); return e ? e.name : ""; };
  const rows = [];
  for (const id of game.found || []) {
    for (const w of c.witnesses) {
      if (w.secondLook) continue;   // [secondlook] the optional pass is listed in the recap, not counted here
      const s = (w.statements || []).find(x => x.id === id && x.contradictedBy);
      if (!s) continue;
      if (plain) { rows.push({ n: rows.length + 1 }); break; }
      const raw = typeof s.source === "string" ? s.source : "";
      const invented = isFiction(c, raw);
      rows.push({
        who: w.name,
        exhibit: evName((game.foundBy || {})[id] || s.contradictedBy) || "an exhibit",
        source: invented ? "" : cleanSource(raw) || NO_SOURCE,
        invented,
        dramatized: !invented && !!s.dramatization,
      });
      break;
    }
  }
  return { mode: plain ? "counts" : "full", total, count: `${rows.length} of ${total} contradictions proved`, rows };
}

// Escaped HTML body of the Sources tab / end-screen section (no outer heading). "" when the case has no contradictions.
export function sourceTrailBodyHtml(game, off = []) {
  const t = sourceTrail(game, off);
  if (!t.total) return "";
  const head = `<p class="src-count">${esc(t.count)}</p>`;
  if (!t.rows.length) return head + `<p>Nothing proved yet. Each contradiction you prove adds its source here.</p>`;
  if (t.mode === "counts") {
    return head + `<p class="note">Sources are not listed for this case. The count is all this page shows.</p>`
      + `<ul class="src-list">${t.rows.map(r => `<li>Contradiction ${r.n} proved</li>`).join("")}</ul>`;
  }
  return head + `<ul class="src-list">${t.rows.map(r => `<li class="src-item"><p class="src-who">${esc(r.who)}, shown false by <strong>${esc(r.exhibit)}</strong></p>`
    + (r.invented ? `<p class="src-line src-invented">${esc(INVENTED)}.</p>` : `<p class="src-line"><span class="src-label">Statement drawn from: </span>${esc(r.source)}</p>`)
    + (r.dramatized ? `<p class="src-flag note">The spoken wording is dramatized.</p>` : "") + `</li>`).join("")}</ul>`;
}

// End-screen section: a native <details> (keyboard and screen-reader friendly), closed by default. "" when there is nothing to say.
export function sourceTrailHtml(game, off = []) {
  const body = sourceTrailBodyHtml(game, off);
  return body ? `<details class="src-trail"><summary>Where the statements come from</summary>${body}</details>` : "";
}
