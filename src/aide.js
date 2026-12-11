// Jeri's aide: her security guard who doubles as her secretary, and her sounding board.
// "Review with MD" builds a short Jeri / aide dialogue from the game state. Pure logic + HTML strings (no DOM),
// so it unit tests. It only re-uses what the game already shows: evidence NAMES from the Court Record, witness
// names, and the engine's own hint wording (view.js mistrialHint, engine.js missingRecordNote). It never names
// the evidence that breaks a statement, and it never costs hearts or Cass uses.
import { esc, PORTRAITS } from "./view.js";
import { mistrialHint } from "./view.js";
import { courtRecord, missingRecordNote, isSober } from "./engine.js";
import { initialUnlocked } from "./cass.js";
import { silhouetteSvg } from "./stage.js";

// Owner named him "MD". One place to change the player-facing name.
export const AIDE_NAME = "MD";
export const AIDE_ROLE = "Security and secretary";
export const AIDE_BUTTON = `Review with ${AIDE_NAME}`;
export const AIDE_EXPRESSIONS = ["neutral", "grin", "thinking", "serious", "laugh"];
// Default render paths. They are only used once listed in assets/cast/manifest.json under "aide"
// ({ "neutral": "assets/characters/renders/v4/aide_neutral.png", ... }) so a missing file never 404s;
// with no entry the aide is drawn as the code silhouette.
export const aideRenderPath = expr => `assets/characters/renders/v4/aide_${expr}.png`;

// Warm, protective, a bit dry. No case facts here.
export const AIDE_ASIDES = [
  ["grin", "And have you eaten today? Witnesses who had lunch do not get to beat lawyers who skipped it."],
  ["laugh", "Cass, stop chewing the evidence tag. I can see you. Yes, you."],
  ["neutral", "I will be at the door. Nobody bothers you while you think."],
  ["grin", "Drink some water first. The court will still be there in five minutes."],
  ["serious", "You have taken apart worse stories than this one. I was there."],
  ["laugh", "Your notes are filed, labelled and alphabetical. You are welcome. Cass, that is not a chew toy."],
];
// Sober cases (caseData.tone === "sober", engine.js isSober): plain, steady asides, no jokes.
export const AIDE_ASIDES_SOBER = [
  ["neutral", "Take a moment before you go back in. The record will still be there."],
  ["serious", "Stay with what the record says. That is what the court will hold you to."],
  ["neutral", "I will be at the door. Nobody bothers you while you think."],
  ["neutral", "Drink some water first. The court will still be there in five minutes."],
  ["serious", "Go carefully. Real people are at the centre of this file."],
  ["neutral", "Your notes are filed and labelled, in the order the court heard them."],
];

// Can the review button be offered in the courtroom? (At least one item in the Court Record, during testimony.)
export const canReview = g => !!g && g.phase === "testimony" && courtRecord(g).length >= 1;

// The statement the aide is steering towards: the first one of the witness on the stand that still hides a
// contradiction (the same one the engine's mistrial hint names). null when nothing is left.
export function aideTarget(g) {
  if (!g || g.phase !== "testimony") return null;
  const w = g.caseData.witnesses[g.witnessIdx];
  if (!w) return null;
  const idx = w.statements.findIndex(s => s.contradictedBy && !(g.found || []).includes(s.id));
  return idx < 0 ? null : { witness: w, idx, statement: w.statements[idx] };
}

// "A and B" / "A, B and C".
const andList = xs => xs.length < 2 ? (xs[0] || "") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;

// Nudge for the n-th review (1-based) of the same target. 1 = gentle (witness only), 2+ = the engine's stronger
// hint (names the statement), plus the existing "missing record" note when Cass can still fetch.
export function aideNudge(g, n) {
  const t = aideTarget(g);
  if (!t) return null;
  if (n <= 1) return { level: 1, text: `Something ${t.witness.name} told the court does not sit right. Press each statement, it is free, and hold the answers up against the Court Record before you Present.` };
  const hint = mistrialHint(g);   // "Hint: statement N of <name> does not hold up"
  const note = missingRecordNote(g, t.statement).trim();
  return { level: 2, text: `${hint}. Read it again: "${t.statement.text}"${note ? " " + note : ""}` };
}

// Pure: the dialogue for review number `n` of the current target (n >= 1) and the total review count `total`.
// Returns [{ who: "jeri" | "aide", name, expr, text }] (plain text, 3 to 6 lines).
export function aideDialogue(g, n = 1, total = n) {
  const rec = courtRecord(g);
  const lines = [];
  const J = (expr, text) => lines.push({ who: "jeri", name: "Jeri", expr, text });
  const A = (expr, text) => lines.push({ who: "aide", name: AIDE_NAME, expr, text });
  J("thinking", `${AIDE_NAME}, walk through it with me. What do we have?`);
  if (!rec.length) A("neutral", "Your Court Record is empty so far. Nothing to weigh yet.");
  else {
    // Spotlight only records found DURING play (Fetch, scene inspection): items that started out locked. At case
    // start nothing has been found, so MD only counts the record instead of naming arbitrary items.
    const start = new Set(initialUnlocked(g.caseData));
    const order = (g.unlocked || []).filter(id => !start.has(id) && rec.some(e => e.id === id));
    const recent = order.slice(-2).reverse().map(id => `"${rec.find(e => e.id === id).name}"`);
    const count = `The Court Record holds ${rec.length} ${rec.length === 1 ? "item" : "items"}.`;
    A("neutral", recent.length ? `${count} Keep ${recent.length === 1 ? "this one" : "these"} close, found along the way: ${andList(recent)}.` : count);
  }
  const t = aideTarget(g);
  if (t) {
    // Optional per-case beat: a witness may carry `aide: "..."`, MD's read of that witness (a character note,
    // never the answer: case authors must not name the evidence that breaks a statement).
    const note = typeof t.witness.aide === "string" && t.witness.aide.trim() ? ` ${t.witness.aide.trim()}` : "";
    A("thinking", `${t.witness.name} still has testimony you have not broken.${note}`);
    A("serious", aideNudge(g, n).text);
  } else A("grin", "Every contradiction is on the record. Make your closing count.");
  const asides = isSober(g) ? AIDE_ASIDES_SOBER : AIDE_ASIDES;
  const aside = asides[(Math.max(1, total) - 1) % asides.length];
  A(aside[0], aside[1]);
  J("smirk", n >= 2 ? "Noted. Thank you, again." : "Noted. Back to work.");
  return lines;
}

// Stateful step: counts the review on the game (g.aideReviews, separate from hearts, Cass and the engine's
// wrong-present counter) and returns the dialogue. Same target reviewed twice = stronger nudge.
export function reviewWithAide(g) {
  const r = g.aideReviews || (g.aideReviews = { total: 0, by: {} });
  r.total += 1;
  const t = aideTarget(g);
  const key = t ? t.statement.id : "_done";
  r.by[key] = (r.by[key] || 0) + 1;
  return { lines: aideDialogue(g, r.by[key], r.total), level: t ? Math.min(2, r.by[key]) : 0 };
}

// --- HTML ---
export const aideButtonHtml = (cls = "") => `<button data-aide${cls ? ` class="${cls}"` : ""}>${esc(AIDE_BUTTON)}</button>`;

// Aide face: the manifest's render for that expression (or his neutral one), else the silhouette.
// img[data-bust] also falls back to the silhouette on a load error (main.js error handler).
export function aideArt(manifest, expr) {
  const m = (manifest && manifest.aide) || {};
  return m[expr] || m.neutral || null;
}
function faceHtml(line, manifest, jeriUrl) {
  if (line.who === "jeri") {
    const p = PORTRAITS.wanjeri, src = (jeriUrl && jeriUrl(line.expr)) || (p.expressions && p.expressions[line.expr]) || p.src;
    return `<span class="frame" style="--zoom:${p.zoom};--origin:${p.origin}"><img src="${esc(src)}" alt="" style="object-position:${p.pos}" onerror="this.onerror=null;this.src='${p.fallback}'"></span>`;
  }
  const art = aideArt(manifest, line.expr);
  return art ? `<img data-bust data-name="${esc(AIDE_NAME)}" data-role="${esc(AIDE_ROLE)}" src="${esc(art)}" alt="">` : silhouetteSvg(AIDE_NAME, AIDE_ROLE);
}

// The review screen. back: "court" | "casefile" (label of the button that returns there).
// jeriUrl: optional expr -> url (src/poses.js resolveExpression) so Jeri's face matches her current outfit.
export function aideScreenHtml(lines, manifest, back = "court", jeriUrl = null) {
  const rows = lines.map(l => `<li class="aide-line ${l.who}"><span class="aide-face" aria-hidden="true">${faceHtml(l, manifest, jeriUrl)}</span>
    <div class="dialogue has-plate"><div class="plate">${esc(l.name)}</div><div class="text">${esc(l.text)}</div></div></li>`).join("");
  return `<div class="screen flow aide" role="dialog" aria-modal="true" aria-labelledby="aide-title">
    <header><h1 id="aide-title" tabindex="-1">${esc(AIDE_BUTTON)}</h1><p class="note">${esc(AIDE_NAME)}: ${esc(AIDE_ROLE.toLowerCase())}, and Jeri's sounding board. Free: no hearts, no Cass uses.</p></header>
    <div class="scrollwrap"><div class="scroll"><ol class="aide-lines">${rows}</ol></div></div>
    <footer class="row"><button data-aide-close class="primary">${back === "casefile" ? "Back to the case file" : "Back to the court"}</button></footer></div>`;
}

// Plain text for the live region.
export const aideAnnouncement = lines => `${AIDE_BUTTON}. ` + lines.map(l => `${l.name}: ${l.text}`).join(" ");

// --- Offer to talk it through (wrong presents spread over DIFFERENT statements) ---
// The per-statement free hint (engine.js hintFor) needs 2 wrong presents on ONE statement. A player who guesses
// across several statements loses hearts and never gets it. So after AIDE_OFFER_AFTER wrong presents anywhere in
// the current witness's testimony, MD offers to talk it through (the normal review: tiered nudges, never the
// evidence name). Offered at most once per witness unless the player accepts. The count is derived from the
// engine's g.wrongOn by the witness's statement ids, so it resets by itself when the witness changes.
export const AIDE_OFFER_AFTER = 2;
export const AIDE_OFFER_TEXT = `${AIDE_NAME}: "Want to talk it through? It's free."`;
export const AIDE_OFFER_YES = "Talk it through";
export const AIDE_OFFER_NO = "Not now";

// Wrong presents on the witness now on the stand (minus any already talked through).
export function wrongsThisWitness(g) {
  const w = g && g.caseData && g.caseData.witnesses[g.witnessIdx];
  if (!w) return 0;
  const n = w.statements.reduce((t, s) => t + ((g.wrongOn || {})[s.id] || 0), 0);
  return Math.max(0, n - ((g.aideOfferBase || {})[g.witnessIdx] || 0));
}

// True when the offer should appear now (call right after a wrong present). Marks the witness as offered.
export function offerAide(g) {
  if (!g || g.phase !== "testimony" || !aideTarget(g)) return false;
  if (wrongsThisWitness(g) < AIDE_OFFER_AFTER) return false;
  const o = g.aideOffered || (g.aideOffered = {});
  if (o[g.witnessIdx]) return false;
  o[g.witnessIdx] = 1;
  return true;
}
// Accepting lets a later round of wrong guesses be offered again: the next offer needs 2 MORE wrong presents.
export function acceptAideOffer(g) {
  const w = g.caseData.witnesses[g.witnessIdx];
  const total = w ? w.statements.reduce((t, s) => t + ((g.wrongOn || {})[s.id] || 0), 0) : 0;
  if (g.aideOffered) delete g.aideOffered[g.witnessIdx];
  g.aideOfferBase = { ...(g.aideOfferBase || {}), [g.witnessIdx]: total };
}

export const aideOfferHtml = () => `<div class="aide-offer" role="group" aria-label="${esc(AIDE_NAME)} offers help"><p>${esc(AIDE_OFFER_TEXT)}</p><div class="row"><button data-aide-offer-yes>${AIDE_OFFER_YES}</button><button data-aide-offer-no>${AIDE_OFFER_NO}</button></div></div>`;
