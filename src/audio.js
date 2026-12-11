// Procedural sound: WebAudio synthesis only (no files, no downloads). The pure parts (setting parse, sound table,
// blip scheduling) unit test in node; every real AudioContext call is guarded so node tests never touch WebAudio.

export const STORAGE_KEY = "rd_sound";
export const MASTER_GAIN = 0.25;   // low master volume

// "on" / "off" -> boolean; anything else (missing, garbage) -> false: sound is OFF by default.
export const parseSetting = v => v === "on";
export const serializeSetting = on => (on ? "on" : "off");

// [sound] W25-A: volume steps, captions and the court-only gate (all pure, node-testable).
export const VOLUME_KEY = "rd_volume", CAPTIONS_KEY = "rd_sound_captions";
export const VOLUME_STEPS = [0.25, 0.5, 0.75, 1];
export const DEFAULT_VOLUME = 0.5;
export const parseVolume = v => { const n = parseFloat(v); return Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : DEFAULT_VOLUME; };
export const nextVolume = v => VOLUME_STEPS.find(s => s > v + 1e-9) || VOLUME_STEPS[0];
export const volumeLabel = v => `Volume: ${Math.round(v * 100)}%`;
// Short on-screen text for the five court cues (nothing else is captioned).
export const CUE_CAPTIONS = { objection: "[objection sting]", hold: "[hold it]", chime: "[chime]", buzz: "[buzz]", gavel: "[gavel]" };
export const captionFor = name => CUE_CAPTIONS[name] || "";
// [bugfix] W28-A: the screen-reader region announces a cue only when sound captions are ON (sound on alone shows the chip but stays silent to screen readers).
export const srCueText = (captionsOn, text) => (captionsOn && text ? String(text) : "");
// Cues and blips only in the courtroom: never on the crime-scene, case-file, record, menu, intro, history or review
// screens, and never in a child-victim case (childVictims: true). screen "play" is cross-examination and the verdict.
export const courtSoundOk = ({ screen = "", caseData = null } = {}) => screen === "play" && !(caseData && caseData.childVictims === true);

// Each sound is a list of notes: t = start offset (s), f = Hz, d = duration (s), type = waveform, g = peak gain,
// slide = optional end frequency. Keep every gain small.
export const SOUNDS = {
  blip:      [{ t: 0, f: 620, d: 0.03, type: "square", g: 0.04 }],
  // [motion] typewriter voices, one per speaker (src/motion.js voiceFor): Jeri bright, witness mid, judge low,
  // prosecutor nasal, Cass a tiny woof.
  blip_jeri:       [{ t: 0, f: 760, d: 0.028, type: "square", g: 0.035 }],
  blip_witness:    [{ t: 0, f: 520, d: 0.032, type: "triangle", g: 0.05 }],
  blip_judge:      [{ t: 0, f: 260, d: 0.045, type: "square", g: 0.04 }],
  blip_prosecutor: [{ t: 0, f: 400, d: 0.035, type: "sawtooth", g: 0.03 }],
  blip_cass:       [{ t: 0, f: 330, d: 0.05, type: "triangle", g: 0.07, slide: 210 }, { t: 0.012, f: 900, d: 0.02, type: "square", g: 0.012 }],
  hold:      [{ t: 0, f: 330, d: 0.09, type: "sawtooth", g: 0.16, slide: 440 }, { t: 0.1, f: 440, d: 0.14, type: "sawtooth", g: 0.16, slide: 520 }],
  objection: [{ t: 0, f: 220, d: 0.08, type: "sawtooth", g: 0.24, slide: 330 }, { t: 0.09, f: 330, d: 0.08, type: "sawtooth", g: 0.24, slide: 495 },
              { t: 0.18, f: 495, d: 0.3, type: "square", g: 0.22, slide: 660 }],
  buzz:      [{ t: 0, f: 90, d: 0.35, type: "sawtooth", g: 0.2 }, { t: 0, f: 94, d: 0.35, type: "square", g: 0.1 }],
  chime:     [{ t: 0, f: 880, d: 0.35, type: "sine", g: 0.12 }, { t: 0.08, f: 1320, d: 0.45, type: "sine", g: 0.08 }],
  yip:       [{ t: 0, f: 700, d: 0.07, type: "triangle", g: 0.16, slide: 1100 }, { t: 0.09, f: 900, d: 0.09, type: "triangle", g: 0.14, slide: 1250 }],
  // Witness "break": a short dramatic descending minor chord hit.
  break:     [{ t: 0, f: 587, d: 0.42, type: "sawtooth", g: 0.12, slide: 294 }, { t: 0, f: 698, d: 0.42, type: "sawtooth", g: 0.1, slide: 349 },
              { t: 0, f: 880, d: 0.42, type: "square", g: 0.07, slide: 440 }, { t: 0, f: 147, d: 0.5, type: "triangle", g: 0.2, slide: 73 }],
  // Pressure heartbeat: two soft low thumps (lub-dub).
  heartbeat: [{ t: 0, f: 62, d: 0.09, type: "sine", g: 0.18, slide: 45 }, { t: 0.16, f: 55, d: 0.11, type: "sine", g: 0.13, slide: 40 }],
  // [react] Judge's gavel: a woody thunk (low body + a short knock on top).
  gavel:     [{ t: 0, f: 150, d: 0.12, type: "sine", g: 0.26, slide: 60 }, { t: 0, f: 420, d: 0.03, type: "square", g: 0.06, slide: 180 },
              { t: 0.005, f: 95, d: 0.16, type: "triangle", g: 0.18, slide: 50 }],
};
export const SOUND_NAMES = Object.keys(SOUNDS);
export const noteEnd = n => n.t + n.d;
export const soundLength = name => Math.max(0, ...(SOUNDS[name] || []).map(noteEnd));

// Which UI event plays which sound.
export const EVENT_SOUND = { press: "hold", correct: "objection", wrong: "buzz", continue: "chime", cass: "yip", break: "break", pressure: "heartbeat" };
export const soundForEvent = e => EVENT_SOUND[e] || null;

// Typewriter: one soft blip for every BLIP_EVERY revealed characters (so a long line is not a machine gun).
export const BLIP_EVERY = 6;
export const shouldBlip = (prevChars, nowChars) => nowChars > prevChars && Math.floor(nowChars / BLIP_EVERY) > Math.floor(prevChars / BLIP_EVERY);

// Ambient drone: a few detuned low sines, very quiet.
export const DRONE = { freqs: [55, 55.7, 82.4], gain: 0.025 };

// --- tension (pure) ---
const clamp01 = x => (Number.isFinite(x) ? Math.min(1, Math.max(0, x)) : 0);
// Pressure from wrong presents: 0 with no penalties, 1 when one more mistake loses the case.
export function tensionFromPenalties(penalties, maxPenalties) {
  const p = Number(penalties) || 0, m = Number(maxPenalties) || 0;
  if (m <= 0 || p <= 0) return 0;
  if (m === 1) return 1;
  return clamp01(p / (m - 1));
}
// Drone shape for a tension level: gain rises slightly (max +60%), pitch bends up (max +40 cents) and the
// voices spread apart (detune) so it sounds uneasy. TENSION_RAMP = time constant (s) of the smooth glide.
export const TENSION_RAMP = 0.6;
export const TENSION_MAX = { gainBoost: 0.6, cents: 40, spread: 18 };
export function droneParams(level) {
  const t = clamp01(level);
  return {
    gain: DRONE.gain * (1 + TENSION_MAX.gainBoost * t),
    detunes: DRONE.freqs.map((_, i) => TENSION_MAX.cents * t + (i === 1 ? TENSION_MAX.spread * t : i === 0 ? -TENSION_MAX.spread * t / 2 : 0)),
  };
}
// Heartbeat: only above HEARTBEAT_AT tension; faster the higher it gets (ms between beats).
export const HEARTBEAT_AT = 0.5;
export function heartbeatInterval(level) {
  const t = clamp01(level);
  if (t < HEARTBEAT_AT) return 0;
  return Math.round(1400 - 600 * ((t - HEARTBEAT_AT) / (1 - HEARTBEAT_AT)));   // 1400 ms -> 800 ms
}

// --- the player (browser only) ---
export function createAudio({ AudioCtor = globalThis.AudioContext || globalThis.webkitAudioContext, storage,
  timers = { set: (f, ms) => setInterval(f, ms), clear: id => clearInterval(id) } } = {}) {
  let on = false, ambience = false, captions = false, volume = DEFAULT_VOLUME, court = true, onCue = null, ctx = null, master = null, drone = null;
  let tension = 0, heartbeat = false, beatTimer = null, beatMs = 0;
  try { on = parseSetting(storage && storage.getItem(STORAGE_KEY)); } catch (e) { on = false; }
  try { captions = storage && storage.getItem(CAPTIONS_KEY) === "on"; } catch (e) { captions = false; }
  try { const v = storage && storage.getItem(VOLUME_KEY); volume = v == null ? DEFAULT_VOLUME : parseVolume(v); } catch (e) { volume = DEFAULT_VOLUME; }

  // Only ever called from a user gesture (a click handler), per browser autoplay rules.
  function ensure() {
    if (ctx) { try { if (ctx.state === "suspended") ctx.resume(); } catch (e) { /* ignore */ } return true; }
    if (typeof AudioCtor !== "function") return false;
    try { ctx = new AudioCtor(); master = ctx.createGain(); master.gain.value = MASTER_GAIN * volume; master.connect(ctx.destination); return true; }
    catch (e) { ctx = null; return false; }
  }
  function playNotes(notes, rate = 1) {   // [react] rate: pitch multiplier (per-witness voices)
    const now = ctx.currentTime;
    for (const n of notes) {
      const o = ctx.createOscillator(), g = ctx.createGain(), t0 = now + n.t;
      o.type = n.type; o.frequency.setValueAtTime(n.f * rate, t0);
      if (n.slide) o.frequency.linearRampToValueAtTime(n.slide * rate, t0 + n.d);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(n.g, t0 + Math.min(0.01, n.d / 3));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + n.d);
      o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + n.d + 0.02);
    }
  }
  // [sound] caption shown when sound is on OR captions are on; the cue itself only plays when sound is on.
  function caption(name) { const t = captionFor(name); if (t && court && (on || captions) && onCue) { try { onCue(t, name); } catch (e) { /* ui gone */ } } }
  function play(name, { rate = 1, confirm = false } = {}) {
    if (!SOUNDS[name] || (!confirm && !court)) return false;
    if (!confirm) caption(name);
    if (!on) return false;
    const r = Number.isFinite(rate) && rate > 0.25 && rate < 4 ? rate : 1;
    try { if (!ensure()) return false; playNotes(SOUNDS[name], r); return true; } catch (e) { return false; }
  }
  function syncDrone() {
    try {
      if (on && ambience && ensure()) {
        if (drone) return;
        const p = droneParams(tension);
        const g = ctx.createGain(); g.gain.value = p.gain; g.connect(master);
        drone = { g, oscs: DRONE.freqs.map((f, i) => {
          const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f;
          if (o.detune) o.detune.value = p.detunes[i];
          o.connect(g); o.start(); return o;
        }) };
      } else if (drone) { drone.oscs.forEach(o => { try { o.stop(); } catch (e) { /* ignore */ } }); drone = null; }
    } catch (e) { drone = null; }
  }
  // Glide the running drone to the current tension (setTargetAtTime = smooth, no clicks).
  function rampDrone() {
    if (!drone || !ctx) return;
    try {
      const p = droneParams(tension), now = ctx.currentTime;
      drone.g.gain.setTargetAtTime(p.gain, now, TENSION_RAMP);
      drone.oscs.forEach((o, i) => { if (o.detune) o.detune.setTargetAtTime(p.detunes[i], now, TENSION_RAMP); });
    } catch (e) { /* ignore */ }
  }
  function syncHeartbeat() {
    const ms = on && heartbeat && typeof AudioCtor === "function" ? heartbeatInterval(tension) : 0;   // no WebAudio: no timer
    if (ms === beatMs) return;
    try { if (beatTimer !== null) timers.clear(beatTimer); } catch (e) { /* ignore */ }
    beatTimer = null; beatMs = ms;
    if (ms > 0) { try { beatTimer = timers.set(() => play("heartbeat"), ms); } catch (e) { beatTimer = null; beatMs = 0; } }
  }
  return {
    get on() { return on; }, get ambience() { return ambience; },
    // Call from a click handler so the AudioContext may start.
    setOn(v) {
      on = !!v;
      try { storage && storage.setItem(STORAGE_KEY, serializeSetting(on)); } catch (e) { /* storage blocked */ }
      if (on) { ensure(); play("chime", { confirm: true }); }
      syncDrone(); syncHeartbeat();
    },
    // [sound] W25-A
    get captions() { return captions; }, get volume() { return volume; }, get court() { return court; },
    setCourt(v) { court = !!v; },   // main.js calls this every render with courtSoundOk(...)
    setOnCue(f) { onCue = typeof f === "function" ? f : null; },
    setCaptions(v) { captions = !!v; try { storage && storage.setItem(CAPTIONS_KEY, captions ? "on" : "off"); } catch (e) { /* blocked */ } },
    setVolume(v) {
      volume = parseVolume(v);
      try { storage && storage.setItem(VOLUME_KEY, String(volume)); } catch (e) { /* blocked */ }
      try { if (master) master.gain.value = MASTER_GAIN * volume; } catch (e) { /* ignore */ }
      return volume;
    },
    cycleVolume() { return this.setVolume(nextVolume(volume)); },
    toggle() { this.setOn(!on); return on; },
    setAmbience(v) { ambience = !!v; syncDrone(); },
    // Tension 0..1 (see tensionFromPenalties): the drone swells and bends up smoothly. Safe without WebAudio.
    get tension() { return tension; }, get heartbeat() { return heartbeat; },
    setTension(level) { tension = clamp01(level); rampDrone(); syncHeartbeat(); return tension; },
    // Optional pressure heartbeat tick while tension >= HEARTBEAT_AT (off by default).
    setHeartbeat(v) { heartbeat = !!v; syncHeartbeat(); },
    breakSting: () => play("break"),
    play, event: e => play(soundForEvent(e)), blip: () => play("blip"),
  };
}
