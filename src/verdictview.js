// Verdict and result helpers (pure, no DOM): who prosecutes, the result labels, the exposed contradictions
// recap and short explanations under each verdict option.

// The prosecuting side, from the case: an explicit case.prosecution wins; else by case id / track.
const CROWN_IDS = /^(smith|slater|crippen)\b/;   // Scottish and English trials: the Crown
export function prosecutionName(c) {
  if (c && typeof c.prosecution === "string" && c.prosecution.trim()) return c.prosecution.trim();
  const id = String((c && c.id) || "");
  if (/^borden\b/.test(id)) return "the Commonwealth";
  if (c && c.track !== "fiction" && CROWN_IDS.test(id)) return "the Crown";
  return "the prosecution";
}

// [W44-A] Role-aware neutral result wording (docs/RESULT_LABELS.md). A REAL-case role whose real court verdict (or real record)
// stands, whatever the player argues, carries the optional field resultFrame: "stands" (a court verdict) or "record" (a review of
// an inquiry or file). Fiction cases and cases without the field keep the "reasonable doubt" wording. Never implies the real outcome changes.
export function resultFrameOf(c) {
  return c && ["historical", "modern"].includes(c.track) && (c.resultFrame === "stands" || c.resultFrame === "record") ? c.resultFrame : null;
}
const FRAME_WHAT = { stands: "the real verdict stands", record: "the real record stands" };
export function resultLabel(result, c) {
  const fr = resultFrameOf(c);
  if (fr) {
    if (result === "win") return `Win: you exposed the contradictions; ${FRAME_WHAT[fr]}`;
    if (result === "partial") return `Partial: some contradictions exposed; ${FRAME_WHAT[fr]}`;
    if (result === "lose") return `Lost: your argument fell short; ${FRAME_WHAT[fr]}`;
    return "";
  }
  if (result === "win") return "Win: reasonable doubt established";
  if (result === "partial") return "Partial: doubt, but not a clean win";
  if (result === "lose") return `Lost: ${prosecutionName(c)}'s story stands`;
  return "";
}

// The contradictions the player exposed so far, in case order: [{ witness, text, evidence }].
export function exposedContradictions(g) {
  const out = [];
  if (!g || !g.caseData) return out;
  const found = g.found || [];
  for (const w of g.caseData.witnesses || []) for (const s of w.statements || []) {
    if (!s.contradictedBy || !found.includes(s.id)) continue;
    const ev = (g.caseData.evidence || []).find(e => e.id === s.contradictedBy);
    out.push({ witness: w.secondLook ? `${w.name} (second look)` : w.name, text: s.text, evidence: ev ? ev.name : s.contradictedBy });
  }
  return out;
}

// First sentence of an option's text, cut at a word boundary (keeps the outcome mostly unspoiled).
export function shortOptionText(text, max = 120) {
  const t = String(text || "").replace(/\s+/g, " ").trim();
  if (!t) return "";
  const m = t.match(/^.*?[.!?](?=\s|$)/);
  let s = m ? m[0] : t;
  if (s.length > max) {
    const cut = s.slice(0, max);
    const sp = cut.lastIndexOf(" ");
    s = (sp > 40 ? cut.slice(0, sp) : cut).replace(/[\s,;:]+$/, "") + "…";
  }
  return s;
}
