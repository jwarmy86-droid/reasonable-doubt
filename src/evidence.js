// Evidence icons (no DOM access, so it unit tests): manifest loading and a code-drawn fallback icon.
// Manifest shape (written by the art builders): { <caseId>: { <evidenceId>: "assets/evidence/<caseId>/<evidenceId>.png" } }
import { esc } from "./view.js";

export const EVIDENCE_MANIFEST_URL = "assets/evidence/manifest.json";

// Same safety rule as the cast manifest: relative image paths only, no "..", no leading slash.
const isPath = v => typeof v === "string" && /^[\w./-]+\.(png|webp|jpe?g|svg)$/i.test(v) && !v.includes("..") && !v.startsWith("/");

// Never throws; anything odd drops that entry.
export function normalizeEvidenceManifest(raw) {
  const out = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  for (const [caseId, items] of Object.entries(raw)) {
    if (!items || typeof items !== "object" || Array.isArray(items)) continue;
    const m = {};
    for (const [evId, p] of Object.entries(items)) if (isPath(p)) m[evId] = p;
    out[caseId] = m;
  }
  return out;
}

// fetchFn is injectable (tests pass a stub). Missing/invalid/failed -> empty manifest.
export async function loadEvidenceManifest(fetchFn = globalThis.fetch, url = EVIDENCE_MANIFEST_URL) {
  try {
    if (typeof fetchFn !== "function") return {};
    const res = await fetchFn(url);
    if (!res || !res.ok) return {};
    return normalizeEvidenceManifest(await res.json());
  } catch (e) { return {}; }
}

export const evidenceArt = (m, caseId, evId) => (m && m[caseId] && m[caseId][evId]) || null;

// Simple category guess from the name (checked first) then the description. First matching category wins.
const CATEGORY_WORDS = [
  ["key", /\b(keys?|locks?|locked|padlock|door|latch)\b/],
  ["bottle", /\b(bottles?|vials?|flasks?|poison|arsenic|laudanum|wine|brandy|tonic|medicine|glass|cup|tea)\b/],
  ["clock", /\b(clocks?|watch|time|timetable|schedule|hours?|o'clock|minutes?|midnight|dawn|bell)\b/],
  ["person", /\b(witness|portrait|photograph|photo|face|man|woman|boy|girl|visitor|suspect|tenant|maid|servant|footprints?)\b/],
  ["document", /\b(letters?|notes?|diary|journal|documents?|report|records?|ledger|will|contract|certificate|telegram|newspaper|map|log|receipt|ticket|page|paper|written|testimony|autopsy)\b/],
];
export const CATEGORIES = ["document", "object", "clock", "key", "bottle", "person"];
export function evidenceCategory(name, desc = "") {
  for (const text of [String(name || "").toLowerCase(), String(desc || "").toLowerCase()])
    for (const [cat, re] of CATEGORY_WORDS) if (re.test(text)) return cat;
  return "object";
}
// The icon for one evidence item: its explicit `icon` field when it names a built-in category (see CATEGORIES),
// else the guess from its name and description. Case files set `icon` so the picture is chosen, not guessed.
export function evidenceIcon(ev) {
  if (ev && CATEGORIES.includes(ev.icon)) return ev.icon;
  return evidenceCategory(ev && ev.name, ev && ev.desc);
}

// Inner drawings on a 64x64 box, off-white strokes with a dark-red accent.
const INK = "#f2efe8", RED = "#d1202f";
const SHAPES = {
  document: `<path d="M16 8h24l10 10v38H16z" fill="#1f1f24" stroke="${INK}" stroke-width="2.5"/><path d="M40 8v10h10" fill="none" stroke="${INK}" stroke-width="2.5"/><path d="M23 28h20M23 35h20M23 42h13" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>`,
  object: `<path d="M12 26l20-12 20 12v22L32 58 12 48z" fill="#1f1f24" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M12 26l20 12 20-12M32 38v20" fill="none" stroke="${RED}" stroke-width="3" stroke-linejoin="round"/>`,
  clock: `<circle cx="32" cy="32" r="22" fill="#1f1f24" stroke="${INK}" stroke-width="2.5"/><path d="M32 16v16l11 7" fill="none" stroke="${RED}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="32" r="2.5" fill="${INK}"/>`,
  key: `<circle cx="22" cy="32" r="11" fill="#1f1f24" stroke="${INK}" stroke-width="2.5"/><circle cx="22" cy="32" r="4" fill="${RED}"/><path d="M33 32h22M47 32v9M54 32v7" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`,
  bottle: `<path d="M27 8h10v12l7 10v26a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3V30l7-10z" fill="#1f1f24" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M21 40h22v16a2 2 0 0 1-2 2H23a2 2 0 0 1-2-2z" fill="${RED}" opacity=".85"/>`,
  person: `<circle cx="32" cy="22" r="10" fill="#1f1f24" stroke="${INK}" stroke-width="2.5"/><path d="M12 56c0-12 9-19 20-19s20 7 20 19z" fill="#1f1f24" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M26 38l6 8 6-8" fill="none" stroke="${RED}" stroke-width="3"/>`,
};
// Decorative: aria-hidden, no title. The evidence name is always shown as text next to it.
export function fallbackIconSvg(category) {
  const inner = SHAPES[category] || SHAPES.object;
  return `<svg class="ev-icon-svg" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" focusable="false"><rect x="1.5" y="1.5" width="61" height="61" rx="5" fill="#101013" stroke="#7a0d16" stroke-width="2"/>${inner}</svg>`;
}

// The 64px icon box: the art image when the manifest has one, else the code-drawn icon. The image's error is
// handled by a delegated listener in main.js that swaps in the fallback (data-cat holds the category).
export function evidenceIconHtml(m, caseId, ev) {
  const cat = evidenceIcon(ev);
  const art = evidenceArt(m, caseId, ev.id);
  const inner = art ? `<img class="ev-icon-img" data-evicon data-cat="${cat}" src="${esc(art)}" alt="" aria-hidden="true" width="64" height="64">` : fallbackIconSvg(cat);
  return `<span class="ev-icon" aria-hidden="true">${inner}</span>`;
}
