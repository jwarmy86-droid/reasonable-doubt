// Stage helpers (no DOM access, so they unit test): cast manifest loading with fallbacks, expression choice,
// and the code-drawn silhouette bust used whenever cast art is missing.
import { esc } from "./view.js";

export const MANIFEST_URL = "assets/cast/manifest.json";

const isPath = v => typeof v === "string" && /^[\w./-]+\.(png|webp|jpe?g|svg)$/i.test(v) && !v.includes("..") && !v.startsWith("/");
const cleanMap = o => {
  const out = {};
  if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) if (isPath(v)) out[k] = v;
  return out;
};

// Never throws; anything odd in the JSON just drops that entry.
export function normalizeManifest(raw) {
  const empty = { cases: {}, backgrounds: {}, judge: null, prosecutor: null, clerk: null, aide: {} };
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return empty;
  const cases = {};
  if (raw.cases && typeof raw.cases === "object") for (const [id, m] of Object.entries(raw.cases)) cases[id] = cleanMap(m);
  const one = v => (isPath(v) ? v : null);
  return { cases, backgrounds: cleanMap(raw.backgrounds), judge: one(raw.judge), prosecutor: one(raw.prosecutor), clerk: one(raw.clerk), aide: cleanMap(raw.aide) };   // aide: {expr: path}, src/aide.js
}

// fetchFn is injectable (tests pass a stub; the browser passes window.fetch). Missing/invalid -> empty manifest.
export async function loadManifest(fetchFn = globalThis.fetch, url = MANIFEST_URL) {
  try {
    if (typeof fetchFn !== "function") return normalizeManifest(null);
    const res = await fetchFn(url);
    if (!res || !res.ok) return normalizeManifest(null);
    return normalizeManifest(await res.json());
  } catch (e) { return normalizeManifest(null); }
}

export const witnessArt = (m, caseId, witnessId) => (m && m.cases && m.cases[caseId] && m.cases[caseId][witnessId]) || null;
export const castArt = (m, who) => (m && m[who]) || null;   // who: judge | prosecutor | clerk

// Background key comes only from an explicit case.background; default courtroom. Null when no art.
export function backgroundArt(m, caseData) {
  const key = caseData && typeof caseData.background === "string" ? caseData.background : "courtroom";
  return (m && m.backgrounds && (m.backgrounds[key] || m.backgrounds.courtroom)) || null;
}

// Jeri's expression. mood: "correct" | "wrong" | "press" | anything else (neutral).
export function expressionFor(mood) {
  return mood === "correct" ? "smirk" : mood === "wrong" ? "shocked" : mood === "press" ? "thinking" : "neutral";
}
// What the mood becomes after a UI action (anything but press/present resets to neutral).
export function moodAfter(action, result) {
  if (action === "press") return "press";
  if (action === "present") return result && result.correct ? "correct" : "wrong";
  return "";
}

export function initials(name) {
  const w = String(name || "").replace(/[^\p{L}\s'-]/gu, " ").split(/\s+/).filter(Boolean);
  const skip = /^(mr|mrs|miss|dr|doctor|the|officer|det|detective|sgt|inspector)$/i;
  const ws = w.filter(x => !skip.test(x));
  const use = ws.length ? ws : w;
  return ((use[0] || "?")[0] + (use.length > 1 ? use[use.length - 1][0] : "")).toUpperCase();
}

// Simple stylised bust that fits the dark gold theme. Colour varies a little by name so witnesses differ.
export function silhouetteSvg(name, role = "") {
  let h = 0; for (const ch of String(name)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const tone = ["#4a3a2a", "#3d3550", "#33463f", "#503038", "#37404f"][h % 5];
  const label = `${name}${role ? ", " + role : ""}`;
  return `<svg class="bust-svg" viewBox="0 0 200 250" role="img" aria-label="${esc(label)}" preserveAspectRatio="xMidYMax meet">
    <path d="M10 250 C10 190 50 160 100 160 C150 160 190 190 190 250 Z" fill="${tone}" stroke="#d1202f" stroke-width="3"/>
    <path d="M82 158 L100 190 L118 158 Z" fill="#f2efe8" opacity=".85"/>
    <rect x="86" y="132" width="28" height="30" rx="8" fill="#2a2420"/>
    <ellipse cx="100" cy="95" rx="40" ry="48" fill="#2a2420" stroke="#d1202f" stroke-width="3"/>
    <text x="100" y="108" text-anchor="middle" font-family="Georgia,serif" font-size="34" font-weight="bold" fill="#d1202f">${esc(initials(name))}</text></svg>`;
}

// Which cast member fills the witness slot: the judge for judge replies, the prosecutor for the "Not quite" reply
// to a wrong Present (the speaker is "Prosecutor", so plate and bust agree; a silhouette stands in without art),
// otherwise null = the witness.
export function stageCastFor(speaker, line, m) {
  if (!line) return null;
  if (speaker === "Prosecutor") return "prosecutor";
  if (speaker === "Judge") return castArt(m, "judge") ? "judge" : null;
  return null;
}

// Classes for the stage section. The height is fixed in CSS (--stage-h), never derived from the text box.
export const stageClasses = hasBg => "stagebox" + (hasBg ? " has-bg" : "");

// The background goes in an inline background-image: a url() inside a CSS custom property would resolve against
// src/style.css (-> src/assets/..., a 404), while an inline style resolves against the page.
export function stageBgStyle(bg) {
  return bg ? `style="background-image:url(&quot;${esc(bg)}&quot;)"` : "";
}

// Name plate text: one line each, full text kept for title/aria-label.
export const plateLabel = (name, role) => `${name}${role ? ", " + role : ""}`;

// ---------------------------------------------------------------------------------------------------------------
// [present] W32-A code and CSS presentation pass. Pure helpers (no DOM), so they unit test. Existing sprites only.

// (4) Placeholder card for a witness with no portrait art: a neutral code-drawn silhouette with the name and role
// written on a plate. It keeps the "bust-svg" class so the stage CSS and the reactions (flinch, damage) still apply.
const clip = (s, n) => { s = String(s || ""); return s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s; };
export function placeholderCardSvg(name, role = "") {
  const label = plateLabel(name, role);
  return `<svg class="bust-svg pr-card" data-placeholder="1" viewBox="0 0 200 250" role="img" aria-label="${esc(label)}" preserveAspectRatio="xMidYMax meet">
    <rect x="6" y="6" width="188" height="238" rx="8" fill="#1d1a1e" stroke="#d1202f" stroke-width="3"/>
    <path d="M30 190 C30 150 62 132 100 132 C138 132 170 150 170 190 Z" fill="#3a3540"/>
    <rect x="88" y="104" width="24" height="30" rx="8" fill="#2e2a33"/>
    <ellipse cx="100" cy="82" rx="30" ry="36" fill="#2e2a33"/>
    <rect x="14" y="196" width="172" height="40" rx="4" fill="#0d0b0e" stroke="#d1202f" stroke-width="2"/>
    <text x="100" y="214" text-anchor="middle" font-family="Georgia,serif" font-size="${String(name || "").length > 18 ? 12 : 15}" font-weight="bold" fill="#f2efe8">${esc(clip(name, 26))}</text>
    <text x="100" y="230" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#d9c9a0">${esc(clip(role, 30))}</text></svg>`;
}
// The witness slot's picture: the portrait when the manifest has one, otherwise the placeholder card (never empty).
export function witnessBustHtml(art, name, role = "") {
  return art
    ? `<img class="bust-img" fetchpriority="high" data-bust data-name="${esc(name)}" data-role="${esc(role)}" src="${esc(art)}" alt="${esc(name)}">`
    : placeholderCardSvg(name, role);
}

// (2) Objection! / Hold it! banner: court only. Never on the case file, record, exhibit or adult record screens (those are
// other screens) and never in a child-victim case. The banner words are announced once, through the polite live region.
export const BANNER_WORDS = { "OBJECTION!": "Objection!", "HOLD IT!": "Hold it!" };
export const bannerAllowed = ({ screen = "", caseData = null } = {}) => screen === "play" && !(caseData && caseData.childVictims === true);
// What the page shows for a flash: the flash text when allowed, else "".
export const bannerFlash = (flash, ctx) => (BANNER_WORDS[flash] && bannerAllowed(ctx) ? flash : "");
// Live-region text with the banner word in front, once per banner (seen = the last banner announced, "" = none).
export function bannerAnnounce(flash, text, seen = "") {
  const w = BANNER_WORDS[flash];
  if (!w || seen === flash) return text || "";
  return text ? `${w} ${text}` : w;
}

// (1) Short fades. Which element fades after a render: a new screen key or a new witness. Opacity only; the CSS turns
// every one off under prefers-reduced-motion and the app's Motion setting (html.mo-reduced), and this returns "" too.
export const FADE_MS = 240;
export function fadeFor(prev, next, reduced = false) {
  if (reduced || !next || !next.key) return "";
  if (!prev || prev.key !== next.key) return "screen";
  if (next.key === "court" && next.witness && prev.witness !== next.witness) return "witness";
  return "";
}
