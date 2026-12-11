// [react] Round 2 of court "life" (builds on src/motion.js): witness reactions (Press flinch, wrong-Present smirk,
// contradiction damage, BREAKDOWN sequence), the "TAKE THAT!" evidence card, Cass's idle / hop / head tilt,
// per-witness voice pitch and the judge's gavel. Pure helpers at the top (node tests); createReactions() is the only
// DOM part and every DOM call is guarded. Transforms / opacity only, every overlay pointer-events:none and inside
// the stage (the card flies from the Record button into the stage), each effect <= 1.2 s, all off when motion is reduced.

// --- per-witness voice pitch ---
// A stable rate multiplier for a witness's typewriter blip (blip_witness = 520 Hz -> about 400..680 Hz).
export const PITCH_RANGE = { min: 0.78, max: 1.3 };
function hash32(str) {   // FNV-1a: stable across runs and platforms
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h >>> 0;
}
export function witnessPitch(id) {
  const s = String(id == null ? "" : id);
  if (!s) return 1;
  const u = hash32(s) / 0xffffffff;   // 0..1
  return +(PITCH_RANGE.min + u * (PITCH_RANGE.max - PITCH_RANGE.min)).toFixed(3);
}
// Who is talking in the witness voice: the witness on the stand (speaker '' = the statement itself, or their name),
// or another named speaker (hashed by name). Keyed by case so "w1" in two cases sounds different.
export function voiceKey(caseId, witness, speaker = "") {
  const sp = String(speaker || "").trim();
  if (witness && (!sp || sp === witness.name)) return `${caseId || ""}/${witness.id || witness.name || ""}`;
  return sp ? `${caseId || ""}/${sp}` : "";
}

// --- which reaction a game action triggers ---
// action: press | present | fetch | eyes | bark | ruling. present: correct / breakdown (the witness leaves the stand).
export function reactionCue(action, { correct = false, breakdown = false, ok = true } = {}) {
  switch (action) {
    case "press": return "flinch";
    case "present": return !correct ? "smirk" : breakdown ? "breakdown" : "damage";
    case "fetch": return ok ? "hop" : "";
    case "eyes": return "tilt";
    case "ruling": return "gavel";
    default: return "";
  }
}
export const CUES = ["flinch", "smirk", "damage", "breakdown", "hop", "tilt", "gavel"];

// --- timeline per cue: steps {fx, at (ms after the render), ms (length), sound?} ---
export const CARD_MS = 400;        // the evidence card's flight from the Record button into the stage
export const MAX_FX_MS = 1200;     // no single effect runs longer
export const DAMAGE_AFTER_SHOUT = 560;   // the damage waits for the OBJECTION! shout to start fading (pop .7s at 80%)
export const TEXT_WAIT_MS = 520;   // breakdown line hidden ~400 ms, then fades in (a tap / Enter shows it at once: skipText)
const GAVEL = { fx: "gavel", ms: 420, sound: "gavel", soundAt: 170 };
export function reactionPlan(cue, { reduced = false, card = true } = {}) {
  if (reduced || !CUES.includes(cue)) return [];
  const c = card ? CARD_MS : 0, steps = [];
  const presented = cue === "smirk" || cue === "damage" || cue === "breakdown";
  if (presented && card) steps.push({ fx: "card", at: 0, ms: 560 });
  if (cue === "flinch") steps.push({ fx: "flinch", at: 0, ms: 460 });
  if (cue === "smirk") steps.push({ fx: "smirk", at: c, ms: 560 }, { ...GAVEL, at: c + 260 });
  // A correct Present: the OBJECTION! shout (700 ms, src/style.css .flash) plays first; the damage lands as it fades.
  const hit = c + DAMAGE_AFTER_SHOUT;
  if (cue === "damage") steps.push({ fx: "damage", at: hit, ms: 620 }, { ...GAVEL, at: hit + 340 });
  if (cue === "breakdown") steps.push({ fx: "damage", at: hit, ms: 460 }, { fx: "textwait", at: 0, ms: TEXT_WAIT_MS },
    { fx: "breakdown", at: hit + 240, ms: 1200, sound: "heartbeat", soundAt: 0 }, { ...GAVEL, at: hit + 1140 });
  if (cue === "hop") steps.push({ fx: "hop", at: 0, ms: 620 });
  if (cue === "tilt") steps.push({ fx: "tilt", at: 0, ms: 900 });
  if (cue === "gavel") steps.push({ ...GAVEL, at: 0 });
  return steps;
}
// Cass idle life: one short beat (ear twitch, then tail wag, alternating) every IDLE_EVERY_MS, so nothing animates
// in between (a continuous CSS loop kept the compositor busy every frame).
export const IDLE_EVERY_MS = 6500;
export const IDLE_BEATS = [{ cls: "rx-twitch", ms: 420 }, { cls: "rx-wag", ms: 760 }];
export const idleBeat = n => IDLE_BEATS[Math.abs(n | 0) % IDLE_BEATS.length];

// Delay (ms) before the shout / zoom punch so the card lands first (0 when there is no card).
export const shoutDelay = plan => (plan.some(s => s.fx === "card") ? CARD_MS : 0);
export const planLength = plan => Math.max(0, ...plan.map(s => s.at + s.ms));

// ---------------------------------------------------------------------------------------------------------------
// Browser part. isReduced() comes from src/motion.js (OS setting, Motion toggle, ?fast=1).
export function createReactions({ app, audio = null, isReduced = () => false, doc = globalThis.document } = {}) {
  let timers = [], card = null;
  const later = (f, ms) => { timers.push(setTimeout(() => { try { f(); } catch (e) { /* DOM gone */ } }, ms)); };
  const cancel = () => { timers.forEach(clearTimeout); timers = []; };
  const q = sel => (app ? app.querySelector(sel) : null);
  const once = (el, cls, ms) => { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); later(() => el.classList.remove(cls), ms); };
  const overlay = (host, cls, html, ms) => {
    if (!host) return;
    const el = doc.createElement("div"); el.className = cls; el.setAttribute("aria-hidden", "true"); el.innerHTML = html;
    host.appendChild(el); later(() => el.remove(), ms);
  };
  const play = name => { try { if (audio) audio.play(name); } catch (e) { /* no sound */ } };   // [sound] W25-A: audio decides (plays only if on; captions if on or captions set)

  // The shown bust (witness, prosecutor or judge) with a red-tinted twin for the damage flash.
  function damage(ms) {
    const slot = q(".stagebox .slot.witness"), bust = slot && slot.querySelector(".bust-img, .bust-svg");
    if (!slot) return;
    if (bust && !slot.querySelector(".rx-redwrap")) {
      const twin = bust.cloneNode(true); twin.removeAttribute("data-bust"); twin.removeAttribute("id");
      if (twin.tagName === "IMG") twin.alt = "";
      const wrap = doc.createElement("div"); wrap.className = "rx-redwrap"; wrap.setAttribute("aria-hidden", "true"); wrap.appendChild(twin);
      slot.appendChild(wrap); later(() => wrap.remove(), ms);
    }
    overlay(slot, "rx-sweat", "<i></i><i></i><i></i>", ms);
    once(slot, "rx-damage", ms);
  }
  function breakdown(ms) {
    const sb = q(".stagebox"); if (!sb) return;
    overlay(sb, "rx-vignette", "", ms);
    once(q(".stagebox .slot.witness"), "rx-breakdown", ms);
    later(() => { const s = q(".stagebox .slot.witness"); if (s) s.classList.add("rx-slumped"); }, ms - 20);
  }
  function gavel(ms) {
    const sb = q(".stagebox"); if (!sb) return;
    overlay(sb, "rx-gavel", `<svg viewBox="0 0 64 64" width="64" height="64" focusable="false"><g transform="rotate(-35 32 32)"><rect x="12" y="10" width="34" height="16" rx="3" fill="#6b3a1f" stroke="#1a0d06" stroke-width="2"/><rect x="10" y="12" width="5" height="12" rx="1.5" fill="#c9a24a"/><rect x="43" y="12" width="5" height="12" rx="1.5" fill="#c9a24a"/><rect x="27" y="25" width="5" height="32" rx="2" fill="#8a4b26" stroke="#1a0d06" stroke-width="1.5"/></g><rect x="6" y="54" width="30" height="6" rx="2" fill="#3b2213" stroke="#1a0d06" stroke-width="1.5"/></svg>`, ms);
    later(() => once(q(".stagebox"), "rx-jolt", 220), 170);
  }
  // The chosen evidence icon flies from the Record button (the Court Record) into the middle of the stage.
  function flyCard(iconHtml, ms) {
    const sb = q(".stagebox"); if (!sb || !iconHtml) return;
    const src = q("[data-record]") || q("[data-evid]");
    const to = sb.getBoundingClientRect(), from = src ? src.getBoundingClientRect() : { left: to.right - 60, top: to.top, width: 40, height: 20 };
    const size = Math.round(Math.max(84, Math.min(132, to.height * 0.42)));
    const cx = to.left + to.width / 2, cy = to.top + to.height * 0.44;
    if (card) card.remove();
    card = doc.createElement("div"); card.className = "rx-card"; card.setAttribute("aria-hidden", "true");
    card.style.cssText = `left:${Math.round(cx - size / 2)}px;top:${Math.round(cy - size / 2)}px;width:${size}px;`
      + `--rx-dx:${Math.round(from.left + from.width / 2 - cx)}px;--rx-dy:${Math.round(from.top + from.height / 2 - cy)}px`;
    card.innerHTML = `<span class="rx-card-icon">${iconHtml}</span><span class="rx-card-shout">TAKE THAT!</span>`;
    doc.body.appendChild(card);
    const mine = card; later(() => { mine.remove(); if (card === mine) card = null; }, ms + 40);
    once(sb, "rx-card-wait", CARD_MS + 800);   // the shout waits for the card (CSS animation-delay)
  }
  const FX = {
    card: (s, ctx) => flyCard(ctx.cardHtml, s.ms),
    flinch: s => once(q(".stagebox .slot.witness"), "rx-flinch", s.ms),
    smirk: s => once(q(".stagebox .slot.witness"), "rx-smirk", s.ms),
    damage: s => damage(s.ms),
    breakdown: s => breakdown(s.ms),
    textwait: s => once(q(".dialogue"), "rx-textwait", s.ms),
    gavel: s => gavel(s.ms),
    hop: s => once(q(".stagebox .slot.companion"), "rx-hop", s.ms),
    tilt: s => once(q(".stagebox .slot.companion"), "rx-tilt", s.ms),
  };

  // Cass idle beat (its own timer: a render never cancels it). Skipped while hidden, reduced, or mid hop / tilt / bounce.
  let beatN = 0;
  const idle = app && doc ? setInterval(() => {
    try {
      if (isReduced() || doc.hidden) return;
      const slot = q(".stagebox .slot.companion");
      if (!slot || slot.matches(".bounce, .rx-hop, .rx-tilt, .rx-twitch, .rx-wag")) return;
      const b = idleBeat(beatN++); slot.classList.add(b.cls);
      setTimeout(() => { try { slot.classList.remove(b.cls); } catch (e) { /* gone */ } }, b.ms + 30);
    } catch (e) { /* no DOM */ }
  }, IDLE_EVERY_MS) : null;
  if (idle && idle.unref) idle.unref();   // node tests: never keep the process alive

  return {
    // Call after every render. cue: from reactionCue() ('' = none); ctx: {cardHtml (evidence icon html), slumped
    // (the broken witness is still on the stand, waiting for Continue)}. Returns the plan that started.
    afterRender(cue = "", ctx = {}) {
      cancel();   // a new render ends the last sequence (its overlays went with the old screen)
      if (card) { card.remove(); card = null; }
      const reduced = isReduced();
      if (reduced) return [];
      if (ctx.slumped && !cue) { const s = q(".stagebox .slot.witness"); if (s) s.classList.add("rx-slumped"); }
      const plan = reactionPlan(cue, { reduced, card: !!ctx.cardHtml });
      for (const s of plan) {
        const run = () => {
          if (isReduced()) return;
          FX[s.fx](s, ctx);
          if (s.sound) { if (s.soundAt) later(() => play(s.sound), s.soundAt); else play(s.sound); }
        };
        if (s.at > 0) later(run, s.at); else { try { run(); } catch (e) { /* DOM gone */ } }
      }
      return plan;
    },
    cancel() { cancel(); if (card) { card.remove(); card = null; } },
    // Tap / Enter on the dialogue: show the breakdown line now. true = it was waiting.
    skipText() {
      try { const d = q(".dialogue.rx-textwait"); if (!d) return false; d.classList.remove("rx-textwait"); return true; } catch (e) { return false; }
    },
  };
}
