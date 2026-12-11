// Pose / expression system for Jeri, Cass and the background juror (pure: no DOM, so it unit tests).
// ONE table (POSE_MAP) says which face/body each game event shows. Art is optional: every pose falls back
// down a chain that always ends at a v3 render that ships with the game, so a portrait is never empty.
//
// Two portrait contexts:
//   "court" (cross-examination / trial / verdict): always the court outfit (v4 faces, then v3).
//   "field" (investigation scene, case file, menus, epilogue): an outfit (OUTFITS; case/scene `outfit` in data,
//           default "streetgoth") at assets/characters/renders/v4/outfits/<outfit>/wanjeri_<expr>.png,
//           falling back to the court chain when that file is missing.
//
// New art only appears once it is listed in assets/characters/poses.json (regenerate with
// `node tools/scan-pose-art.mjs`) AND has actually loaded in the browser (Image() preload). Listing first means
// the game never requests files that are not there (no 404s in the console or in tools/qa/clickthrough.mjs).
// Asset FILE names keep the lowercase wanjeri_ prefix; the player-facing name is Jeri.
const R = "assets/characters/renders/";
export const ART_INDEX_URL = "assets/characters/poses.json";
export const CAST_MANIFEST_URL = "assets/cast/manifest.json";
export const FULLBODY_DIR = "assets/characters/fullbody/";
export const HERO = "wanjeri";   // file-name prefix of the heroine's art

// Jeri's v4 faces (assets/characters/renders/v4/wanjeri_<name>.png).
// [angles] talk / talk2 are the mouth-flap frames (src/poses.js createTalkFlap); shout..gasp are the v4 angle-set extras.
export const EXPRESSIONS = ["neutral", "smile", "laugh", "smirk", "thinking", "surprised", "angry", "sad", "determined", "nervous",
  "talk", "talk2", "shout", "grit", "pout", "gasp"];
// [angles] Head angles. q34 = the existing three-quarter files (v4/wanjeri_<expr>.png); the others are
// v4/wanjeri_<angle>_<expr>.png (front, q34r = three-quarter facing right, profile, down, up).
export const ANGLES = ["q34", "front", "q34r", "profile", "down", "up"];
export const DEFAULT_ANGLE = "q34";
// Owner decision 2026-11-14: no front-on Jeri face in 1.0. The front files stay on disk but are never chosen:
// angle "front" (e.g. from a statement override) is treated as q34 by the frame resolver.
const liveAngle = a => (a === "front" ? DEFAULT_ANGLE : a);
// Full-body poses (assets/characters/fullbody/wanjeri_<name>.png), optional; used on the flow screens only.
export const BODIES = ["neutral", "think", "point", "sweat", "laugh", "handup", "sad"];
// Cass (assets/characters/renders/v4/cass_<name>.png).
export const CASS_POSES = ["goofy", "alert", "sniffing", "proud", "puppyeyes"];
// Field outfits (assets/characters/renders/v4/outfits/<outfit>/...).
export const OUTFITS = ["altgrey", "streetgoth", "leather", "velvet", "flannel", "hike", "satin"];
export const DEFAULT_FIELD_OUTFIT = "altgrey"; // owner favourite: grey pants, black baby tee, navel ring
export const CONTEXTS = ["court", "field"];
// Background juror (Jeri's friend in the jury box): assets/cast/juror_friend_<mood>.png.
export const JUROR_MOODS = ["neutral", "amused", "shocked"];
export const JUROR_PREFIX = "assets/cast/juror_friend_";

// v3 renders that ship today: the end of every fallback chain.
export const V3 = {
  neutral: R + "v3/wanjeri_neutral.png", smirk: R + "v3/wanjeri_smirk.png", shocked: R + "v3/wanjeri_shocked.png", thinking: R + "v3/wanjeri_thinking.png",
  cass_goofy: R + "v3/cass_goofy.png", cass_alert: R + "v3/cass_alert_v3.png",
};
export const BUILTIN = new Set(Object.values(V3));

// Missing v4 face -> other v4 faces to try first -> the closest v3 face.
const EXPR_ALT = { smile: ["smirk"], laugh: ["smile", "smirk"], determined: ["smirk"], nervous: ["surprised"], angry: ["determined"], sad: [], surprised: [], thinking: [], smirk: [], neutral: [],
  talk: ["neutral"], talk2: ["talk", "neutral"], shout: ["determined", "smirk"], grit: ["angry", "determined"], pout: ["sad"], gasp: ["surprised", "nervous"] };
const EXPR_V3 = { neutral: "neutral", smile: "smirk", laugh: "smirk", smirk: "smirk", thinking: "thinking", surprised: "shocked", angry: "shocked", sad: "neutral", determined: "smirk", nervous: "shocked",
  talk: "neutral", talk2: "neutral", shout: "smirk", grit: "smirk", pout: "neutral", gasp: "shocked" };
const CASS_ALT = { goofy: [], alert: [], sniffing: ["alert"], proud: ["alert"], puppyeyes: [] };

// THE pose map: game event -> what everyone on stage does.
//   jeri: face (EXPRESSIONS); body: full-body pose (BODIES); cass: Cass pose (CASS_POSES, null = leave Cass alone);
//   juror: juror mood (null = neutral); shake: screen shake (drama.js, skipped under reduced motion).
//   [angles] angle: head angle (ANGLES) for the face; alt: {angle, jeri} used on every second repeat of the
//   event (poseFor n), so a repeated Press / Next does not look frozen.
export const POSE_MAP = {
  idle:      { jeri: "neutral",  angle: "q34",   alt: { angle: "q34r",  jeri: "neutral" },  body: "neutral", cass: "goofy",     juror: null },
  press:     { jeri: "thinking", angle: "q34",   alt: { angle: "down",  jeri: "thinking" }, body: "think",   cass: null,        juror: null },   // AD 1.0: no profile on Press (180-degree head flip); profile only for statement overrides
  present:   { jeri: "shout",    angle: "q34",   alt: { angle: "q34r",  jeri: "determined" },    body: "point",   cass: null,        juror: null },       // "Take that!"
  correct:   { jeri: "shout",    angle: "q34",   alt: { angle: "q34r",  jeri: "determined" },    body: "point",   cass: "alert",     juror: "shocked", shake: true },   // OBJECTION!
  wrong:     { jeri: "nervous",  angle: "down",  alt: { angle: "q34r",  jeri: "surprised" },     body: "sweat",   cass: "puppyeyes", juror: "shocked" },
  hint:      { jeri: "thinking", angle: "down",  alt: { angle: "q34",   jeri: "thinking" }, body: "think",   cass: null,        juror: null },
  breakdown: { jeri: "smirk",    angle: "up",    alt: { angle: "q34",   jeri: "smirk" },    body: "laugh",   cass: "proud",     juror: "amused" },
  win:       { jeri: "laugh",    angle: "up",    alt: { angle: "q34r",  jeri: "smile" },    body: "handup",  cass: "proud",     juror: null },
  partial:   { jeri: "smile",    angle: "q34",   alt: { angle: "q34r",  jeri: "smile" },    body: "neutral", cass: "goofy",     juror: null },
  loss:      { jeri: "sad",      angle: "down",  alt: { angle: "q34",   jeri: "pout" },     body: "sad",     cass: "puppyeyes", juror: null },
  lie:       { jeri: "grit",     angle: "q34r",  alt: { angle: "q34",   jeri: "angry" },    body: "think",   cass: null,        juror: null },       // reacting to a witness's lie
};
// [angles] Events the UI raises itself; "lie" is reachable only through per-statement data (pose: {press: {...}} etc.).
export const POSE_EVENTS = Object.keys(POSE_MAP);

// Cass's helper actions pick her own pose; Jeri shows the "hint" face.
export const CASS_ACTION_POSE = { bark: "sniffing", fetch: "proud", eyes: "puppyeyes" };
// UI action -> pose event (anything else = idle).
export function eventForAction(action) {
  if (action === "press") return "press";
  if (CASS_ACTION_POSE[action]) return "hint";
  return "idle";
}

// Present plays two beats: a correct one is OBJECTION (point) then the witness breakdown (smirk);
// a wrong one is "Take that!" (point) then the nervous sweat.
export const BEAT_MS = { correct: 900, wrong: 450 };
export function presentBeats(correct) {
  return correct ? [{ pose: "correct", ms: 0 }, { pose: "breakdown", ms: BEAT_MS.correct }]
    : [{ pose: "present", ms: 0 }, { pose: "wrong", ms: BEAT_MS.wrong }];
}
// End screen result -> pose event.
export const resultPose = result => (result === "win" ? "win" : result === "partial" ? "partial" : "loss");

// Optional per-statement override in case data:
//   pose: "angry"                                   -> face while that statement is on screen or pressed
//   pose: { press: "surprised", correct: "angry" }  -> face per event
//   [angles] pose: { angle: "down", expr: "sad" }   -> head angle + face while on screen or pressed
//   [angles] pose: { press: { angle: "q34r", expr: "grit" }, correct: "shout" } -> per event, either form
// Unknown names are ignored (tools/check.mjs warns about them).
const isAngleSpec = v => !!v && typeof v === "object" && ("angle" in v || "expr" in v);
// One pose value -> {angle?, expr?} or null when nothing in it is valid.
function poseValue(v) {
  if (typeof v === "string") return EXPRESSIONS.includes(v) ? { expr: v } : null;
  if (!isAngleSpec(v)) return null;
  const o = {};
  if (ANGLES.includes(v.angle)) o.angle = v.angle;
  if (EXPRESSIONS.includes(v.expr)) o.expr = v.expr;
  return o.angle || o.expr ? o : null;
}
// [angles] Statement override for an event: {angle?, expr?} or null.
export function statementPoseSpec(stmt, event) {
  const p = stmt && stmt.pose;
  if (!p) return null;
  if (typeof p === "string" || isAngleSpec(p)) return event === "idle" || event === "press" ? poseValue(p) : null;
  if (typeof p === "object") return poseValue(p[event]);
  return null;
}
export function statementPose(stmt, event) {   // the face part only (name or null)
  const o = statementPoseSpec(stmt, event);
  return (o && o.expr) || null;
}
const badValue = v => (typeof v === "string" ? !EXPRESSIONS.includes(v)
  : !isAngleSpec(v) || Object.keys(v).some(k => k !== "angle" && k !== "expr") || ("angle" in v && !ANGLES.includes(v.angle)) || ("expr" in v && !EXPRESSIONS.includes(v.expr)));
const showValue = v => (typeof v === "string" ? v : JSON.stringify(v));
export function invalidStatementPose(stmt) {   // [] when fine; otherwise the bad names (for tools/check.mjs)
  const p = stmt && stmt.pose;
  if (p === undefined || p === null) return [];
  if (typeof p === "string") return EXPRESSIONS.includes(p) ? [] : [p];
  if (typeof p !== "object") return [String(p)];
  if (isAngleSpec(p)) return badValue(p) ? [showValue(p)] : [];
  return Object.entries(p).filter(([k, v]) => !POSE_MAP[k] || badValue(v)).map(([k, v]) => `${k}:${showValue(v)}`);
}

// Full pose for an event, with the statement override applied to Jeri's face and head angle.
// [angles] n: how many times this event has repeated (odd n uses the event's alt angle/face, for variety).
export function poseVariant(event, n = 0) {
  const base = POSE_MAP[event] || POSE_MAP.idle;
  return n % 2 === 1 && base.alt ? { angle: base.alt.angle, jeri: base.alt.jeri } : { angle: base.angle || DEFAULT_ANGLE, jeri: base.jeri };
}
export function poseFor(event, stmt = null, n = 0) {
  const base = POSE_MAP[event] || POSE_MAP.idle;
  const v = poseVariant(event, n), o = statementPoseSpec(stmt, event) || {};
  return { event: POSE_MAP[event] ? event : "idle", ...base, angle: o.angle || v.angle, jeri: o.expr || v.jeri };
}

// Outfit for a field screen: scene.outfit, else case.outfit, else altgrey (unknown keys are skipped).
export function fieldOutfit(caseData = null, scene = null) {
  for (const o of [scene && scene.outfit, caseData && caseData.outfit]) if (OUTFITS.includes(o)) return o;
  return DEFAULT_FIELD_OUTFIT;
}
// Context -> outfit key (null = court outfit). Court ignores any outfit.
export const outfitFor = (context, caseData = null, scene = null) => (context === "field" ? fieldOutfit(caseData, scene) : null);

// Fallback chains (ordered candidate URLs; the last one always ships).
// The q34 mouth / extra frames exist only under their q34_ name (v4/wanjeri_q34_<name>.png); the 10 main faces
// have an un-prefixed alias (v4/wanjeri_<name>.png, an exact copy of the q34_ file). Court outfit only.
export const Q34_ONLY = new Set(["talk", "talk2", "shout", "grit", "pout", "gasp"]);
export const courtUrl = name => `${R}v4/${HERO}_${Q34_ONLY.has(name) ? "q34_" : ""}${name}.png`;
export const outfitUrl = (outfit, name) => `${R}v4/outfits/${outfit}/${HERO}_${name}.png`;
export const wanjeriUrl = courtUrl;   // file-name alias
export const cassUrl = name => `${R}v4/cass_${name}.png`;
export const bodyUrl = (name, outfit = null) => `${FULLBODY_DIR}${outfit ? `outfits/${outfit}/` : ""}${HERO}_${name}.png`;
const exprName = name => (EXPRESSIONS.includes(name) ? name : "neutral");
// outfit: null/undefined = court. A field outfit tries its own files first, then the whole court chain.
export function expressionChain(name, outfit = null) {
  const n = exprName(name), names = [n, ...EXPR_ALT[n]];
  const court = names.map(courtUrl).concat(V3[EXPR_V3[n]]);
  return OUTFITS.includes(outfit) ? names.map(x => outfitUrl(outfit, x)).concat(court) : court;
}
export function cassChain(name) {
  const n = CASS_POSES.includes(name) ? name : "goofy";
  return [n, ...CASS_ALT[n]].map(cassUrl).concat(n === "goofy" ? V3.cass_goofy : V3.cass_alert);
}
export function bodyChain(name, outfit = null) {
  const n = BODIES.includes(name) ? name : "neutral";
  return (OUTFITS.includes(outfit) ? [bodyUrl(n, outfit)] : []).concat(bodyUrl(n));
}

// Art status: listed = in poses.json; loaded/failed = Image() preload results. Shipped v3 files always count.
export function createArtState(files = []) {
  return { listed: new Set(files), loaded: new Set(), failed: new Set(), juror: {} };
}
export const usable = (st, url) => !!url && !(st && st.failed.has(url)) && (BUILTIN.has(url) || !!(st && st.loaded.has(url)));
// First usable candidate; the last candidate (a shipped file) when none is.
export function resolveChain(chain, st) {
  return chain.find(u => usable(st, u)) || chain[chain.length - 1];
}
export const resolveExpression = (name, st, outfit = null) => resolveChain(expressionChain(name, outfit), st);
export const resolveCass = (name, st) => resolveChain(cassChain(name), st);

// --- [angles] head angle x expression ---
// URL of one angle frame. q34 = the existing file names; outfit null = court.
export function angleUrl(angle, name, outfit = null) {
  const o = OUTFITS.includes(outfit) ? outfit : null, dir = o ? `${R}v4/outfits/${o}/` : `${R}v4/`;
  if (angle === DEFAULT_ANGLE || !ANGLES.includes(angle)) return o ? `${dir}${HERO}_${name}.png` : courtUrl(name);
  return `${dir}${HERO}_${angle}_${name}.png`;
}
// Faces tried at one head angle, in order: the face, its related faces (EXPR_ALT), then neutral.
const angleNames = n => [...new Set([n, ...EXPR_ALT[n], "neutral"])];
// Chain: exact angle+expr -> same angle related faces -> same angle neutral -> q34 + expr (expressionChain:
// related faces, then v3). E.g. front shout -> front determined (a firm face at the right angle beats a neutral one).
// A field outfit never borrows court angle files (an outfit change is worse than a head-angle mismatch).
export function angleChain(angle, name, outfit = null) {
  angle = liveAngle(angle);
  const a = ANGLES.includes(angle) ? angle : DEFAULT_ANGLE, n = exprName(name), o = OUTFITS.includes(outfit) ? outfit : null;
  const head = a === DEFAULT_ANGLE ? [] : angleNames(n).map(x => angleUrl(a, x, o));
  return [...new Set([...head, ...expressionChain(n, o)])];
}
// Resolved frame: {url, angle} where angle is the head angle the shown file really has (q34 for any fallback).
export function resolveFrame(angle, name, st, outfit = null) {
  angle = liveAngle(angle);
  const url = resolveChain(angleChain(angle, name, outfit), st);
  const a = ANGLES.includes(angle) ? angle : DEFAULT_ANGLE, o = OUTFITS.includes(outfit) ? outfit : null;
  const real = a !== DEFAULT_ANGLE && angleNames(exprName(name)).some(x => url === angleUrl(a, x, o)) ? a : DEFAULT_ANGLE;
  return { url, angle: real };
}
export const resolvePose = (pose, st, outfit = null) => resolveFrame(pose && pose.angle, pose && pose.jeri, st, outfit).url;
// Every frame the stage can show (unique urls), for the stacked crossfade: {url: url}.
export function frameUrls(st, outfit = null) {
  const out = {};
  for (const a of ANGLES) for (const n of EXPRESSIONS) { const u = resolveFrame(a, n, st, outfit).url; out[u] = u; }
  return out;
}
// Mouth-flap frames while Jeri talks: [talk, talk2 | the settled face] at the head angle actually shown,
// only when that angle's own talk frame is usable (never borrows another angle's mouth). [] = no flap.
export function talkFrames(pose, st, outfit = null) {
  const f = resolveFrame(pose && pose.angle, pose && pose.jeri, st, outfit);
  const t1 = angleUrl(f.angle, "talk", outfit), t2 = angleUrl(f.angle, "talk2", outfit);
  if (!usable(st, t1)) return [];
  return [t1, usable(st, t2) ? t2 : f.url];
}
export const FLAP_MS = 125;   // mouth flap step (owner brief: ~110-140 ms)
// Mouth flaps: show(url) every ms through frames; stop() settles on settle() (the event's face). Reduced motion
// or fewer than 2 frames: no flapping at all (the final face is already drawn). Timers injectable for tests.
// count: stop by itself after that many flaps (the HOLD IT! / OBJECTION! shout, end-screen remark); 0 = until stop().
export function createTalkFlap({ frames = [], settle = () => null, show = () => {}, ms = FLAP_MS, reduced = false, count = 0, timers = globalThis } = {}) {
  const active = !reduced && frames.length >= 2;
  let i = 0, id = null, done = false;
  const flap = {
    active,
    stop() {
      if (done) return; done = true;
      if (id !== null) timers.clearInterval(id);
      if (active) { const u = settle(); if (u) show(u); }
    },
  };
  if (active) id = timers.setInterval(() => { if (count && i >= count) return flap.stop(); show(frames[i % frames.length]); i++; }, ms);
  return flap;
}
export const SHOUT_FLAPS = 3;   // [angles] Jeri's mouth on a HOLD IT! / OBJECTION! shout (2-3 frames)
export const REMARK_FLAPS = 6;  // [angles] field screens: a short remark when the screen opens

// [angles] Frames the stage can actually reach: every POSE_MAP event in both variants, the current case's
// statement overrides, and the mouth frames for each of those angles. Bounded (phones never hold every
// angle x face); anything else is added to the stack on demand (main.js ensureFrame). {url: url}.
export function reachableFrames(st, { stmts = [], outfit = null } = {}) {
  const out = {}, add = u => { if (u) out[u] = u; };
  const withPose = stmts.filter(s => s && s.pose);
  for (const ev of POSE_EVENTS) for (const n of [0, 1]) for (const s of [null, ...withPose]) {
    const p = poseFor(ev, s, n);
    add(resolvePose(p, st, outfit));
    for (const t of talkFrames(p, st, outfit)) add(t);
  }
  return out;
}
// [angles] Field screens (end screen, case file, comic): the event's pose through the outfit chain, plus its mouth frames.
export function fieldFrames(event, st, outfit = null, n = 0) {
  const p = poseFor(event, null, n);
  return { url: resolvePose(p, st, outfit), talk: talkFrames(p, st, outfit) };
}
// Every face resolved, for the stacked crossfade frame: {neutral: url, smile: url, ...}.
export function expressionUrls(st, outfit = null) {
  const out = {};
  for (const n of EXPRESSIONS) out[n] = resolveExpression(n, st, outfit);
  return out;
}
// Full-body art only when it really loaded (there is no shipped fallback): url or null.
export function resolveBody(name, st, outfit = null) {
  return bodyChain(name, outfit).find(u => usable(st, u)) || null;
}
// Image load result -> new state (pure: returns a copy).
export function artAfter(st, url, event) {
  const next = { ...st, loaded: new Set(st.loaded), failed: new Set(st.failed) };
  if (event === "load") { next.loaded.add(url); next.failed.delete(url); }
  else if (event === "error") { next.failed.add(url); next.loaded.delete(url); }
  return next;
}

// Juror images: cast manifest key "juror_friend" (a path = neutral, or {neutral, amused, shocked}), else
// assets/cast/juror_friend_<mood>.png when poses.json lists it. Missing = no juror at all.
const isPath = v => typeof v === "string" && /^[\w./-]+\.(png|webp|jpe?g|svg)$/i.test(v) && !v.includes("..") && !v.startsWith("/");
export function jurorSources(castRaw, files = []) {
  const out = {}, listed = new Set(files), j = castRaw && typeof castRaw === "object" ? castRaw.juror_friend : null;
  if (isPath(j)) out.neutral = j;
  else if (j && typeof j === "object") for (const m of JUROR_MOODS) if (isPath(j[m])) out[m] = j[m];
  for (const m of JUROR_MOODS) if (!out[m] && listed.has(`${JUROR_PREFIX}${m}.png`)) out[m] = `${JUROR_PREFIX}${m}.png`;
  return out;
}
// Juror image for a mood: that mood if loaded, else neutral if loaded, else null (draw nothing).
export function resolveJuror(st, mood) {
  const j = (st && st.juror) || {};
  const ok = u => !!u && st.loaded.has(u) && !st.failed.has(u);
  if (mood && ok(j[mood])) return j[mood];
  return ok(j.neutral) ? j.neutral : null;
}

// poses.json -> list of art files (only safe relative image paths under assets/).
export function normalizeArtIndex(raw) {
  const files = raw && Array.isArray(raw.files) ? raw.files : [];
  return files.filter(f => isPath(f) && f.startsWith("assets/"));
}
// Everything worth preloading: listed v4 / outfit / full-body art plus the juror images.
export function preloadList(st) {
  return [...new Set([...st.listed, ...Object.values(st.juror || {})])].filter(u => !BUILTIN.has(u));
}

// Fetch poses.json and the cast manifest (both optional). Never throws.
export async function loadArtState(fetchFn = globalThis.fetch) {
  const get = async url => {
    try { if (typeof fetchFn !== "function") return null; const r = await fetchFn(url); return r && r.ok ? await r.json() : null; }
    catch (e) { return null; }
  };
  const [idx, cast] = await Promise.all([get(ART_INDEX_URL), get(CAST_MANIFEST_URL)]);
  const files = normalizeArtIndex(idx);
  const st = createArtState(files);
  st.juror = jurorSources(cast, files);
  return st;
}

// Preload with Image(); onDone(url, "load" | "error") per file. ImageCtor injectable for tests.
export function preloadArt(urls, onDone, ImageCtor = globalThis.Image) {
  if (typeof ImageCtor !== "function") return 0;
  for (const u of urls) {
    const im = new ImageCtor();
    im.onload = () => onDone(u, "load");
    im.onerror = () => onDone(u, "error");
    im.src = u;
  }
  return urls.length;
}

// Juror slot html ('' = nothing drawn). Decorative: aria-hidden, no alt text, a dim jury-box rail in front.
export function jurorHtml(url) {
  return url ? `<div class="slot juror" aria-hidden="true"><img src="${url}" alt="" onerror="this.parentNode.remove()"><span class="jury-rail"></span></div>` : "";
}
// Full-body frame for the flow screens.
export function bodyFrameHtml(url, alt = "Jeri") {
  return `<span class="frame sprite fullbody"><img src="${url}" alt="${alt}"></span>`;
}
// Negative delay so the idle bob keeps its phase across re-renders (no 2px jump every tap).
export const bobDelay = (now, period = 3200) => `-${Math.floor(now % period)}ms`;

// [present] W32-A: a heavy press (the third Press on the same line or more) swaps Jeri to the "grit" face, but only when
// that exact frame is loaded and the statement has no pose of its own. Anything else keeps the current art.
export const HEAVY_PRESS_AT = 2;   // poseN: 0 = first press, 2 = third
export function heavyPressPose(pose, n, st, stmt = null) {
  if (!pose || pose.event !== "press" || !(n >= HEAVY_PRESS_AT) || statementPoseSpec(stmt, "press")) return pose;
  return usable(st, courtUrl("grit")) ? { ...pose, jeri: "grit", angle: DEFAULT_ANGLE, heavy: true } : pose;
}
