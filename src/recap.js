// End-of-case recap: lists the contradictions the player actually proved, in the order they
// proved them (game.found). Pure (no DOM). Uses only existing statement text and evidence names,
// so it adds no new historical claims.
import { esc } from "./view.js";
import { requiredContradictions } from "./engine.js";
import { isChildCase, hitTopics } from "./detail.js";   // [recap-cap] child-victim and opted-out cases: no quoted text
import { secondLookLine } from "./secondlook.js";   // [secondlook]
import { resultFrameOf } from "./verdictview.js";   // [W44-A] role-aware result wording

export const RECAP_MAX = 70;

// Shorten a statement to about RECAP_MAX characters, cutting at a word boundary when possible.
export function shortText(text, max = RECAP_MAX) {
  const t = String(text || "").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sp = cut.lastIndexOf(" ");
  return (sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[\s,;:.]+$/, "") + "...";
}

// Plain-text lines (not escaped), one per proved contradiction, in play order.
export function recapLines(game, off = []) {
  const c = game && game.caseData;
  if (!c || !Array.isArray(c.witnesses)) return [];
  const plain = isChildCase(c) || hitTopics(c, off).length > 0;   // [recap-cap] counts only: no statement text or exhibit names
  const evName = id => { const e = (c.evidence || []).find(x => x.id === id); return e ? e.name : id; };
  const out = [];
  for (const id of game.found || []) {
    for (const w of c.witnesses) {
      if (w.secondLook) continue;   // [secondlook] listed separately by secondRecapLines
      const s = (w.statements || []).find(x => x.id === id && x.contradictedBy);
      if (s && plain) { out.push(`Contradiction ${out.length + 1} proved`); break; }
      if (s) { out.push(`${w.name}: "${shortText(s.text)}" disproved by ${evName((game.foundBy || {})[id] || s.contradictedBy)}`); break; }
    }
  }
  return out;
}

// [secondlook] The revised statements the player broke in the optional second look, in play order. Fiction only (the
// second look exists nowhere else), so the quoted text follows the same plain-text rule as recapLines.
export function secondRecapLines(game, off = []) {
  const c = game && game.caseData;
  if (!c || !Array.isArray(c.witnesses) || !game.secondLook) return [];
  const plain = isChildCase(c) || hitTopics(c, off).length > 0;
  const evName = id => { const e = (c.evidence || []).find(x => x.id === id); return e ? e.name : id; };
  const out = [];
  for (const id of game.found || []) {
    for (const w of c.witnesses) {
      const s = w.secondLook && (w.statements || []).find(x => x.id === id && x.contradictedBy);
      if (!s) continue;
      out.push(plain ? `Revised statement ${out.length + 1} disproved` : `${w.name} (second look): "${shortText(s.text)}" disproved by ${evName((game.foundBy || {})[id] || s.contradictedBy)}`);
      break;
    }
  }
  return out;
}

// Escaped HTML block: heading, "N of M contradictions proved", and the list. Empty string if the case has none.
export function recapHtml(game, off = []) {
  const c = game && game.caseData;
  if (!c || !Array.isArray(c.witnesses)) return "";
  const total = requiredContradictions(c).length;
  if (!total) return "";
  const lines = recapLines(game, off);
  const second = secondRecapLines(game, off);   // [secondlook]
  return `<h2>Contradictions you proved</h2><p class="recap-count">${lines.length} of ${total} contradictions proved</p>`
    + (lines.length ? `<ul class="recap">${lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul>` : "")
    + (second.length ? `<p class="recap-count">Second look: ${second.length} revised ${second.length === 1 ? "statement" : "statements"} disproved</p><ul class="recap">${second.map(l => `<li>${esc(l)}</li>`).join("")}</ul>` : "");
}

// [replay] Neutral record of one finished run. No badges, grades or win language: plain counts only.
// hearts kept = penalty hearts not lost; hints = free hints used (g.hints, src/hints.js).
export function replayRecord(g) {
  if (!g || !g.caseData) return null;
  const v = g.verdict && g.verdict.result;
  const result = g.verdict ? (v === "win" || v === "partial" || v === "lose" ? v : "partial") : g.phase === "won" ? "win" : "lose";
  const max = Math.max(0, g.caseData.maxPenalties | 0);
  return { result, steady: !!g.steadyUsed, hints: g.hints && g.hints.total > 0 ? Math.min(9999, g.hints.total) : 0, hearts: Math.max(0, Math.min(max, max - (g.penalties | 0))), max };
}
// Contradictions proved with a different valid exhibit than the case's main one (fair play, g.foundBy).
export function otherExhibitCount(g) {
  const c = g && g.caseData; if (!c || !Array.isArray(c.witnesses) || !g.foundBy) return 0;
  const first = {}; for (const w of c.witnesses) if (!w.secondLook) for (const s of w.statements || []) if (s.contradictedBy) first[s.id] = s.contradictedBy;
  return (g.found || []).filter(id => g.foundBy[id] && first[id] && g.foundBy[id] !== first[id]).length;
}
// Chair decision (2026-11-16): the hints/hearts tally shows on fiction cases only. Real-case, sober and child-victim cases get a factual line only.
export const isSoberRecord = c => !!c && (c.tone === "sober" || c.childVictims === true || c.track !== "fiction");
// [W44-A] Real-case roles whose real verdict/record stands: neutral wording, never "reasonable doubt" (docs/RESULT_LABELS.md).
const FRAME_WORDS = {
  stands: { win: "Contradictions exposed; the real verdict stands", partial: "Some contradictions exposed; the real verdict stands", lose: "Case not resolved; the real verdict stands", reviewed: "Reviewed against the real verdict" },
  record: { win: "Contradictions exposed; the real record stands", partial: "Some contradictions exposed; the real record stands", lose: "Case not resolved; the real record stands", reviewed: "Reviewed against the real record" },
};
const RESULT_WORDS = { win: "Reasonable doubt established", partial: "Verdict reached, doubt remains", lose: "Case not resolved", reviewed: "Reviewed against the real verdict" };
// Plain text of the record line (not escaped).
export function replayLine(g, rec = replayRecord(g)) {
  if (!rec) return "";
  const fr = resultFrameOf(g && g.caseData);
  const base = (fr ? FRAME_WORDS[fr] : RESULT_WORDS)[rec.result] + (rec.steady ? ", Steady mode on" : "");
  if (isSoberRecord(g && g.caseData)) return base + ".";
  const alt = otherExhibitCount(g), sl = secondLookLine(g);   // [secondlook] fiction only, plain counts
  return `${base}. Hints used: ${rec.hints}, hearts kept: ${rec.hearts}${alt ? `. Proved with another valid exhibit: ${alt}` : ""}.${sl ? " " + sl : ""}`;
}
export function replayHtml(g, rec) {
  const t = replayLine(g, rec);
  return t ? `<p class="replay-record note" role="note">${esc(t)}</p>` : "";
}
