// [howweknow] W51-B "How we know": one short plain line on the end screen of a case, built ONLY from data the case already
// carries: each contradicted statement's `source` field (sorted into a kind by what it names), its `dramatization` flag,
// any "not confirmed" hedge in the source line, and the case's `resultFrame`. Counts are computed, never hand-written, and
// the module writes no new historical claim. Pure (no DOM) so it unit tests (test/howweknow.test.js).
// Fiction: "Invented for this game." Child-victim cases and opted-out topics: factual counts only, no source kinds, titles or
// quoted text (same rule as src/sourcetrail.js and src/recap.js).
import { esc } from "./view.js";
import { isChildCase, hitTopics } from "./detail.js";
import { cleanSource, INVENTED } from "./sourcetrail.js";
import { resultFrameOf } from "./verdictview.js";

// Kinds of source. A statement counts under EVERY kind its source line names (some cite more than one).
// "news" matches NAMED outlets only (the ones the cases cite), never bare words such as Post, Press or Journal.
const NEWS = /\b(Washington Post|Los Angeles Times|New York Times|Seattle Times|Roanoke Times|The Times|Deseret News|Journal Sentinel|Wisconsin State Journal|Freeman's Journal|PA News|Cox News|Sky News|ITV News|CBS News|KOMO News|UCD News|RTE News|Law Society Gazette|Associated Press|UPI|Oxygen\.com|ABC13)\b|\(AP\)/;
const KINDS = [
  { key: "wiki", re: /wikipedia/i, label: "Wikipedia (not a primary source)" },
  { key: "news", re: NEWS, label: "newspaper reports" },
  { key: "court", re: /\bv\.? [A-Z]|\bSo\. ?\dd\b|\bS\.W\.\d?d\b|slip op|Supreme Court|\bEWCA\b|\bEWHC\b|Ex parte|per curiam|\bFla\.|\bTex\./, label: "court judgments" },
  { key: "official", re: /Hansard|House of Lords|review report|clemency decision|memorandum/i, label: "official papers" },
  { key: "trial", re: /\btrials?\b|transcript|deposition|inquest|charge to the jury|famous[- ]trials|report of the case/i, label: "the trial record" },
];
// "testimony of X" / "evidence of X" name trial evidence, but a newspaper "report on X's testimony" does not make it the trial record.
const TRIAL_WEAK = /testimony|evidence of|cross-exam/i;
// A Freeman's Journal item read into Hansard is an official paper, not a newspaper report.
const kindsOf = clean => {
  const keys = KINDS.filter(k => k.re.test(k.key === "news" ? clean.replace(/[^;]*read into Hansard[^;]*/gi, "") : clean)).map(k => k.key);
  if (!keys.includes("trial") && TRIAL_WEAK.test(clean) && !keys.includes("news") && !keys.includes("wiki")) keys.push("trial");
  return keys.length ? keys : ["other"];
};

const OTHER = "other cited sources";

const isFiction = (c, raws) => !!c && (c.track === "fiction" || (raws.length > 0 && raws.every(r => /^original fiction\b/i.test(String(r || "").trim()))));

// The statements a player must break (the second look is optional and left out, as in sourcetrail.js).
function contradicted(c) {
  const out = [];
  for (const w of (c && c.witnesses) || []) {
    if (w.secondLook) continue;
    for (const s of w.statements || []) if (s.contradictedBy) out.push(s);
  }
  return out;
}

const n1 = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// { mode: "none"|"fiction"|"counts"|"full", total, kinds: [{key,label,n}], noSource, dramatized, notConfirmed, frame } (numbers only).
export function howWeKnowFacts(c, off = []) {
  const sts = contradicted(c);
  const total = sts.length;
  if (!total) return { mode: "none", total: 0, kinds: [], noSource: 0, dramatized: 0, notConfirmed: 0, frame: null };
  const raws = sts.map(s => (typeof s.source === "string" ? s.source : ""));
  const frame = resultFrameOf(c);
  if (isFiction(c, raws)) return { mode: "fiction", total, kinds: [], noSource: 0, dramatized: 0, notConfirmed: 0, frame: null };
  const plain = isChildCase(c) || hitTopics(c, off).length > 0;
  const counts = new Map(); let noSource = 0, notConfirmed = 0, withSource = 0, multi = 0;
  for (const raw of raws) {
    const clean = cleanSource(raw);
    if (!clean) { noSource++; continue; }
    withSource++;
    if (/not confirmed/i.test(clean)) notConfirmed++;
    const ks = kindsOf(clean);
    if (ks.length > 1) multi++;
    for (const key of ks) counts.set(key, (counts.get(key) || 0) + 1);
  }
  const kinds = [...KINDS.map(k => ({ key: k.key, label: k.label })), { key: "other", label: OTHER }]
    .map(k => ({ ...k, n: counts.get(k.key) || 0 })).filter(k => k.n > 0);
  return { mode: plain ? "counts" : "full", total, kinds, withSource, noSource, dramatized: sts.filter((s, i) => s.dramatization || /dramati[sz]ed/i.test(raws[i])).length, multi, notConfirmed, frame };
}

function list(parts) {
  if (parts.length <= 1) return parts.join("");
  return parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1];
}

// Plain text of the line (not escaped). "" when the case has no contradictions.
export function howWeKnowText(c, off = []) {
  const f = howWeKnowFacts(c, off);
  if (f.mode === "none") return "";
  if (f.mode === "fiction") return INVENTED + ".";
  const out = [];
  if (f.mode === "full") {
    if (f.kinds.length) out.push(`How we know: the ${n1(f.total, "statement", "statements")} you test cite: ${list(f.kinds.map(k => `${k.label} (${k.n})`))}${f.multi ? "; some cite more than one kind" : ""}.`);
    else out.push("How we know: no source is listed for these statements.");
    if (f.noSource && f.kinds.length) out.push(`${n1(f.noSource, "statement has", "statements have")} no source listed.`);
  } else {
    out.push(`How we know: ${f.withSource} of ${f.total} ${f.total === 1 ? "statement carries" : "statements carry"} a listed source.`);
  }
  if (f.dramatized) out.push(f.dramatized === f.total ? "Spoken wording is dramatized." : `Spoken wording is dramatized in ${f.dramatized} of ${f.total} statements.`);
  if (f.notConfirmed) out.push(`${n1(f.notConfirmed, "source note says", "source notes say")} a page number or detail is not confirmed.`);
  if (f.frame) out.push(f.frame === "record" ? "The real record stands." : "The real verdict stands.");
  return out.join(" ");
}

// Escaped HTML paragraph for the end screen ("" when there is nothing to say).
export function howWeKnowHtml(c, off = []) {
  const t = howWeKnowText(c, off);
  return t ? `<p class="hwk note" role="note">${esc(t)}</p>` : "";
}
