// [motion] Telltale / Ace Attorney "life": court camera (slide-ins, zoom punch + speed lines, Ken Burns push-in,
// letterbox title card), screen transitions (ink wipe / panel slide), per-speaker voice blips, ambient particles.
// Pure helpers at the top (node tests); createMotion() is the only DOM part and every DOM call is guarded.
// Nothing here ever blocks input: every overlay is pointer-events:none and is gone within its animation.

// --- setting: "on" | "reduced", remembered in localStorage ('rd_motion') ---
export const MOTION_KEY = "rd_motion";
export const MOTION_MODES = ["on", "reduced"];
export const parseMotion = v => (v === "reduced" ? "reduced" : "on");
export function loadMotion(storage) {
  try { return parseMotion(storage && storage.getItem(MOTION_KEY)); } catch (e) { return "on"; }
}
export function saveMotion(storage, mode) {
  try { if (storage) storage.setItem(MOTION_KEY, parseMotion(mode)); return true; } catch (e) { return false; }
}
// ?fast=1 (QA / screenshots): no animation of any kind, text drawn whole. Deterministic.
export function fastFlag(search = "") {
  try { return new URLSearchParams(search).get("fast") === "1"; } catch (e) { return false; }
}
// The one switch: the OS preference, the in-game setting or ?fast=1 each turn every motion effect off.
export const motionReduced = ({ setting = "on", prefersReduced = false, fast = false } = {}) =>
  !!(prefersReduced || fast || parseMotion(setting) === "reduced");
export const motionLabel = reduced => `Motion: ${reduced ? "Reduced" : "On"}`;

// --- typewriter timing (the typewriter itself is in main.js; speeds come from src/textspeed.js) ---
// timing = {chars, ms} from speedTiming(); null = Instant.
export const typeTicks = (len, timing) => (!timing || !(len > 0) ? 0 : Math.ceil(len / Math.max(1, timing.chars)));
export const typeDuration = (len, timing) => typeTicks(len, timing) * (timing ? timing.ms : 0);
// Characters shown after `ms` of typing (clamped to the length).
export const typedChars = (len, timing, ms) => (!timing ? len : Math.min(len, Math.floor(Math.max(0, ms) / timing.ms) * timing.chars));

// --- voices: one procedural blip per speaker (sound table entries in src/audio.js) ---
export const VOICE_SOUND = { jeri: "blip_jeri", witness: "blip_witness", judge: "blip_judge", prosecutor: "blip_prosecutor", cass: "blip_cass" };
// speaker: the name plate ("" = the statement itself, or narration when a line replaced it).
export function voiceFor(speaker, { line = "" } = {}) {
  const s = String(speaker || "").trim().toLowerCase();
  if (s === "cass") return "cass";
  if (s === "judge") return "judge";
  if (s === "prosecutor") return "prosecutor";
  if (/^(jeri|wanjeri)\b/.test(s)) return "jeri";
  if (!s) return line ? "jeri" : "witness";   // intro / "take a breath" narration is Jeri's; a bare statement is the witness
  return "witness";
}
export const voiceSound = (speaker, opts) => VOICE_SOUND[voiceFor(speaker, opts)];
// Voice blips never chatter: at most one per BLIP_GAP_MS (fast Next presses, Fast text speed).
export const BLIP_GAP_MS = 60;
export const blipAllowed = (lastMs, nowMs) => !(nowMs - lastMs < BLIP_GAP_MS && nowMs >= lastMs);

// --- screen transitions ---
export const TRANSITION_MS = 320;   // <= 350 ms, and never blocks input (pointer-events:none)
// Screen key from the main.js state: menu | warning | scene | court | verdict | end | record | casefile | aide.
export function screenKey({ screen = "menu", phase = "", hold = false } = {}) {
  if (screen !== "play") return screen;
  if (hold) return "court";
  if (phase === "verdict") return "verdict";
  if (phase === "won" || phase === "lost") return "end";
  return "court";
}
const SIDE = new Set(["record", "casefile", "aide"]);   // sheets over the court: a quick panel slide, not a full wipe
export function transitionFor(from, to) {
  if (!from || !to || from === to) return "";
  if (SIDE.has(from) || SIDE.has(to)) return "slide";
  return "ink";
}

// --- court camera: which cues fire for a render (prev/next are snapshots, see createMotion) ---
// snapshot: {key, witness (name on the stand), cast (bust name shown), flash, testimony}
export function cameraCues(prev, next) {
  const none = { enterPlayer: false, enterWitness: false, castSwap: false, titleCard: "", punch: "", kenBurns: false };
  if (!next || next.key !== "court") return none;
  const p = prev || {};
  const arrived = p.key !== "court" && !SIDE.has(p.key);   // came from the notice / scene / end screen (not a sheet)
  const newWitness = !!next.witness && (arrived || p.witness !== next.witness);
  return {
    enterPlayer: arrived,
    enterWitness: newWitness,
    castSwap: !newWitness && p.key === "court" && !!next.cast && p.cast !== next.cast,
    titleCard: newWitness ? next.witness : "",
    punch: next.flash === "OBJECTION!" ? "objection" : next.flash ? "hold" : "",
    kenBurns: !!next.testimony,
  };
}
export const TITLE_MS = 1500;    // letterbox + "WITNESS: name" card
export const PUNCH_MS = 340;
export const KB_PERIOD_S = 26;   // one slow push-in (alternate = it eases back out)

// --- ambient particles per background ---
// Year of the case from its subtitle ("... (1893)"), or null.
export function caseYear(caseData) {
  const m = caseData && /\b(1[6-9]\d\d|20\d\d)\b/.exec(`${caseData.subtitle || ""} ${caseData.year || ""}`);
  return m ? +m[1] : null;
}
// "rain" for night / city backgrounds, "gaslight" (dust + lamp flicker) for pre-electric-court eras, else "dust".
export function particlePreset(bgKey, caseData) {
  const k = String(bgKey || (caseData && caseData.background) || "courtroom").toLowerCase();
  if (/night|city|street|rain|alley|dock/.test(k)) return "rain";
  const y = caseData && caseData.track !== "fiction" ? caseYear(caseData) : null;
  if (y && y < 1920) return "gaslight";
  return "dust";
}
// Ambient layers per preset. Pure CSS (src/motion.css): tiled SVG dots / streaks moved with composited transform
// animations, so the main thread does nothing per frame (a canvas version cost ~7% CPU idle; this one ~0).
export const PARTICLES = {
  dust: { layers: ["dust-a", "dust-b"] },
  gaslight: { layers: ["dust-a", "dust-b", "glow"], flicker: true },
  rain: { layers: ["rain-a", "rain-b", "mist"] },
};
export const ambientLayers = preset => (PARTICLES[preset] ? PARTICLES[preset].layers.slice() : []);
export const AMBIENT_LOOP_S = 120;   // every ambient keyframe period divides this, so one negative delay keeps them all in phase
// Negative animation-delay (s) that resumes the ambient loop where it was after a redraw.
export const ambientDelay = (startMs, nowMs) => -(((Math.max(0, nowMs - startMs)) / 1000) % AMBIENT_LOOP_S);

// ---------------------------------------------------------------------------------------------------------------
// Browser part.
export function createMotion({ app, audio = null, storage = null, prefersReduced = false, search = "", doc = globalThis.document, win = globalThis.window } = {}) {
  let setting = loadMotion(storage);
  const fast = fastFlag(search);
  let lastBlip = -Infinity, prev = null, kbStart = 0, title = null, wipeEl = null, wipeTimer = null;
  const isReduced = () => motionReduced({ setting, prefersReduced, fast });
  const root = doc && doc.documentElement;
  const syncRoot = () => { try { root && root.classList.toggle("mo-reduced", isReduced()); } catch (e) { /* no DOM */ } };
  syncRoot();
  const now = () => Date.now();

  // --- ambient particles: one layer group per stage, re-inserted after a redraw at the same phase ---
  let amb = null, ambPreset = "", ambStart = now();
  function stopParticles() { if (amb && amb.parentNode) amb.remove(); }
  function attachParticles(host, want) {
    if (!host || !want || isReduced() || !PARTICLES[want]) return stopParticles();
    if (!amb || ambPreset !== want) {
      if (amb) amb.remove();
      amb = doc.createElement("div"); amb.className = `mo-particles mo-amb-${want}`; amb.setAttribute("aria-hidden", "true");
      amb.dataset.preset = ambPreset = want;
      amb.innerHTML = ambientLayers(want).map(l => `<i class="mo-l mo-${l}"></i>`).join("");
    }
    if (amb.parentNode !== host) {
      amb.style.setProperty("--mo-t", `${ambientDelay(ambStart, now())}s`);
      const dark = host.querySelector(":scope > .scene-dark");   // scene: above its darkening layer, below the hotspots
      host.insertBefore(amb, dark ? dark.nextSibling : host.firstChild);
    }
  }
  // Hidden tab: pause the layers (browsers mostly stop compositing anyway).
  try { doc.addEventListener("visibilitychange", () => { try { root.classList.toggle("mo-hidden", !!doc.hidden); } catch (e) { /* ignore */ } }); } catch (e) { /* no DOM */ }

  // --- helpers ---
  const once = (el, cls, ms) => { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => { try { el.classList.remove(cls); } catch (e) { /* gone */ } }, ms); };
  function wipe(kind) {
    try {
      clearTimeout(wipeTimer); if (wipeEl) wipeEl.remove();
      wipeEl = doc.createElement("div"); wipeEl.className = `mo-wipe mo-${kind}`; wipeEl.setAttribute("aria-hidden", "true");
      doc.body.appendChild(wipeEl);
      wipeTimer = setTimeout(() => { if (wipeEl) wipeEl.remove(); wipeEl = null; }, TRANSITION_MS + 40);
      const s = app.querySelector(".screen"); if (s) once(s, kind === "ink" ? "mo-enter" : "mo-slide", TRANSITION_MS);
    } catch (e) { /* no DOM */ }
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function titleCard(stage, t) {   // (re)insert the letterbox; a redraw mid-card continues where it was (negative delay)
    const el = doc.createElement("div"); el.setAttribute("aria-hidden", "true");
    el.className = "mo-title" + (stage.clientHeight < 240 ? " mo-compact" : "");   // short stage (tutorial, phone): one line
    el.style.animationDelay = `-${(now() - t.start) / 1000}s`;
    el.innerHTML = `<i class="mo-bar top"></i><i class="mo-bar bot"></i><div class="mo-card"><span class="mo-kicker">Witness</span><span class="mo-name">${esc(t.name)}</span>${t.role ? `<span class="mo-role">${esc(t.role)}</span>` : ""}</div>`;
    el.querySelectorAll("*").forEach(n => { n.style.animationDelay = el.style.animationDelay; });
    stage.appendChild(el);
  }

  // Ken Burns layer + ambient particles on the stage on screen. Idempotent: also re-run when main.js swaps the stage
  // without a full render (late-loading art), via the MutationObserver below.
  let want = "", kbOn = false;
  function decorate() {
    if (!app || isReduced()) return stopParticles();
    const sb = app.querySelector(".stagebox");
    if (sb && kbOn && !sb.querySelector(":scope > .mo-bg")) {
      sb.classList.add("mo-kb");
      const bg = doc.createElement("div"); bg.className = "mo-bg"; bg.setAttribute("aria-hidden", "true");
      bg.style.animationDelay = `-${((now() - kbStart) / 1000) % (KB_PERIOD_S * 2)}s`;
      sb.insertBefore(bg, sb.firstChild);
    }
    const stage = sb || app.querySelector(".scene-stage");
    attachParticles(stage, stage ? want : "");
  }
  try { new win.MutationObserver(() => { if (want && amb && !amb.isConnected) decorate(); }).observe(app, { childList: true, subtree: true }); } catch (e) { /* no DOM */ }

  return {
    get reduced() { return isReduced(); },
    get setting() { return setting; },
    get fast() { return fast; },
    toggle() { setting = setting === "reduced" ? "on" : "reduced"; saveMotion(storage, setting); syncRoot(); if (isReduced()) stopParticles(); return setting; },
    // Motion button (44px / 16px like every button). The OS preference / ?fast=1 lock it to Reduced.
    // showLocked: when the OS preference / ?fast=1 lock motion off, the disabled button shows only where asked
    // (How to play); everywhere else it is left out.
    buttonHtml(cls = "", { showLocked = false } = {}) {
      const locked = prefersReduced || fast, red = isReduced();
      if (locked && !showLocked) return "";
      return `<button data-motion class="${cls}" aria-pressed="${!red}" ${locked ? `disabled title="Reduced motion is set by your system"` : ""}>${motionLabel(red)}</button>`;
    },
    // One typewriter blip in the speaker's voice (the audio module stays silent while sound is off).
    // [react] pitch: a per-witness rate (src/reactions.js witnessPitch), applied to the witness voice only.
    blip(speaker, line, { pitch = 1 } = {}) {
      if (!audio || !audio.on) return false;
      const t = now(); if (!blipAllowed(lastBlip, t)) return false;
      const v = voiceFor(speaker, { line });
      lastBlip = t; audio.play(VOICE_SOUND[v], v === "witness" && pitch !== 1 ? { rate: pitch } : undefined); return true;
    },
    // Call after every render. state: {key, witness, role, cast, flash, testimony, bgKey, caseData}
    afterRender(state = {}) {
      const next = { key: state.key, witness: state.witness || "", cast: state.cast || "", flash: state.flash || "", testimony: !!state.testimony };
      const p = prev;
      if (p && SIDE.has(next.key)) { next.witness = p.witness; next.cast = p.cast; }   // a sheet over the court keeps who is on the stand
      prev = next;
      if (!app || !doc) return;
      kbOn = next.key === "court" && next.testimony;
      want = next.key === "court" || next.key === "scene" ? particlePreset(state.bgKey, state.caseData) : "";
      if (isReduced()) { stopParticles(); return; }
      const tr = transitionFor(p && p.key, next.key);
      if (tr) wipe(tr);
      const sb = app.querySelector(".stagebox");
      if (sb && next.key === "court") {
        const cue = cameraCues(p, next);
        if (cue.enterPlayer) { kbStart = now(); once(sb.querySelector(".slot.player"), "mo-in-l", 600); once(sb.querySelector(".slot.companion"), "mo-in-r", 600); }
        if (cue.enterWitness) once(sb.querySelector(".slot.witness"), "mo-in-r", 600);
        else if (cue.castSwap) once(sb.querySelector(".slot.witness"), "mo-fade", 400);
        if (cue.titleCard) title = { name: cue.titleCard, role: state.role || "", start: now() };
        if (title && (title.name !== next.witness || now() - title.start > TITLE_MS)) title = null;
        if (title) titleCard(sb, title);
        if (cue.punch) {
          const punch = () => {   // [react] punchDelay: wait for the TAKE THAT! card to land (src/reactions.js)
            const box = app.querySelector(".stagebox"); if (!box) return;
            const sp = doc.createElement("div"); sp.className = `mo-speed mo-${cue.punch}`; sp.setAttribute("aria-hidden", "true");
            const fl = box.querySelector(".flash"); box.insertBefore(sp, fl || null);
            setTimeout(() => sp.remove(), PUNCH_MS + 260);
            once(box, cue.punch === "objection" ? "mo-punch" : "mo-punch-s", PUNCH_MS);
          };
          if (state.punchDelay > 0) setTimeout(() => { try { if (!isReduced()) punch(); } catch (e) { /* gone */ } }, state.punchDelay); else punch();
        }
      }
      decorate();
    },
    stop: stopParticles,
  };
}
