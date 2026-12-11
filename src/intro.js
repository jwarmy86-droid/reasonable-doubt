// Comic intro data checks. Pure, no DOM, so they unit test.
// A case may carry `introComic: { comic: [panels], cards: [people/evidence], mission }`, the
// graphic-novel intro shown before play (panels use the same shape as history.comic).
// It is separate from `intro`, the array of courtroom opening lines.
export const INTRO_FX = ["pan", "zoom", "archive"];
export const INTRO_LAYOUTS = ["wide", "tall", "normal"];
export const CARD_KINDS = ["suspect", "accused", "witness", "evidence", "remembrance"];   // "accused" for people tried and acquitted; "remembrance" for victims, written as people (no image: art "bg")

// Is an art key valid for this case? 'bg' | 'jeri' | 'cass' | 'establish' | 'silhouette' | 'witness:<id>' | 'evidence:<id>'.
export function validArt(art, c) {
  if (["bg", "jeri", "cass", "aide", "establish", "silhouette"].includes(art)) return true;
  const m = /^(witness|evidence):(.+)$/.exec(String(art || ""));
  if (!m) return false;
  const list = m[1] === "witness" ? c.witnesses : c.evidence;
  return (list || []).some(x => x.id === m[2]);
}

// Problems with a case's introComic (empty when it is absent). Used by tools/check.mjs.
export function introComicProblems(c) {
  const ic = c.introComic, out = [];
  if (ic === undefined) return out;
  if (!ic || typeof ic !== "object" || Array.isArray(ic)) return ["introComic must be an object { comic, cards, mission }"];
  const comic = ic.comic;
  if (!Array.isArray(comic) || !comic.length) out.push("introComic.comic must be a non-empty array");
  else comic.forEach((p, i) => {
    if (!p || !String(p.caption || "").trim()) out.push(`introComic.comic[${i}] needs a caption`);
    if (!validArt(p && p.art, c)) out.push(`introComic.comic[${i}] unknown art ${p && p.art}`);
    if (p && p.layout !== undefined && !INTRO_LAYOUTS.includes(p.layout)) out.push(`introComic.comic[${i}] unknown layout ${p.layout}`);
    if (p && p.fx !== undefined && !INTRO_FX.includes(p.fx)) out.push(`introComic.comic[${i}] unknown fx ${p.fx}`);
    if (p && p.bubble !== undefined && (!p.bubble || !p.bubble.speaker || !p.bubble.text)) out.push(`introComic.comic[${i}] bubble needs speaker and text`);
  });
  if (ic.cards !== undefined && !Array.isArray(ic.cards)) out.push("introComic.cards must be an array");
  else (ic.cards || []).forEach((k, i) => {
    if (!k || !CARD_KINDS.includes(k.kind)) out.push(`introComic.cards[${i}] kind must be suspect, accused, witness, evidence or remembrance`);
    if (!k || !k.name || !k.note) out.push(`introComic.cards[${i}] needs name and note`);
    if (k && k.art !== undefined && !validArt(k.art, c)) out.push(`introComic.cards[${i}] unknown art ${k.art}`);   // art optional on cards
  });
  if (ic.mission !== undefined && !String(ic.mission).trim()) out.push("introComic.mission is empty");
  return out;
}
