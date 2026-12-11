// Read aloud: speaks dialogue with the browser's speechSynthesis, casting a different voice for every character.
// Setting: Reading options > Read aloud (rd_readaloud). OFF = nothing is read automatically, but every text box
// still has a speaker button that reads it on demand. ON = each new line is read as it appears.
// Voices are the ones installed on the player's device, so the cast is chosen at run time:
//   1. rank every English voice by how human it sounds (Natural / Neural / Online / Premium / Enhanced first,
//      novelty and robotic voices last),
//   2. give each character a profile (narrator, Jeri, Cass, MD, judge, prosecutor, each witness: gender, age,
//      accent from where the case took place),
//   3. pick the best-sounding voice that fits the profile, spreading the cast so characters do not share a voice.
// Pitch and rate stay close to 1: large shifts are what make browser voices sound robotic.
// Everything is injectable so tests can pass a fake synth: createVoice({ storage, synth, Utterance, getSpeed }).
import { loadReadAloud, saveReadAloud } from "./textsize.js";
import { profileFor, speechText, caseRegion, guessGender, recordedCast, sentences, clipKey } from "./cast.js";
export { profileFor, speechText, caseRegion, guessGender };

// Loose link to the text speed setting: Slow 0.9, Normal 1, Fast 1.15 (Instant reads at Normal pace).
export const RATES = { slow: 0.9, normal: 1, fast: 1.15, instant: 1 };
export const rateFor = speed => RATES[speed] || 1;

import { hash32 } from "./cast.js";

// --- how human a voice sounds ---
const ROBOTIC = /\b(espeak|mbrola|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|wobble|zarvox|pipe organ|junior|ralph|kathy|princess|fred|grandma|grandpa|rocko|shelley|sandy|flo|eddy|reed)\b/i;
// Known good offline voices (Apple, Android, Windows) that are not tagged Natural / Enhanced in their names.
const GOOD = /\b(samantha|daniel|karen|moira|serena|tessa|fiona|ava|allison|susan|evan|nathan|zoe|joelle|noelle|tom|oliver|arthur|martha|catherine|gordon|lee|rishi|veena|aaron|nicky)\b/i;
export function voiceQuality(v) {
  const n = `${v.name || ""} ${v.voiceURI || ""}`;
  let q = 0;
  if (/natural|neural|wavenet|studio|journey|polyglot/i.test(n)) q += 100;
  else if (/\bonline\b/i.test(n)) q += 90;
  if (/premium/i.test(n)) q += 85; else if (/enhanced|siri/i.test(n)) q += 70;
  if (/^google\b/i.test(v.name || "")) q += 55;
  if (GOOD.test(n)) q += 35;
  if (/microsoft/i.test(n) && /desktop/i.test(n)) q -= 25;   // older Windows SAPI voices
  if (/compact/i.test(n)) q -= 20;
  if (ROBOTIC.test(v.name || "")) q -= 200;
  if (v.localService === false) q += 5;   // network voices are usually the higher quality ones
  return q;
}

// --- voice gender from its name (no API reports it) ---
const VF = /\b(female|woman|aria|jenny|michelle|sonia|libby|maisie|natasha|clara|emma|ava|samantha|karen|moira|tessa|serena|fiona|victoria|zira|susan|hazel|allison|zoe|joelle|noelle|martha|catherine|kate|stephanie|amy|joanna|kendra|kimberly|salli|ivy|olivia|nicole|emily|aoife|ana|jane|nancy|sara|ashley|cora|elizabeth|monica|veena|nicky|heather|linda|heera|kathleen|isla|ella|ruby|bella|sienna|siri female|yan)\b/i;
const VM = /\b(male|guy|davis|andrew|brian|christopher|eric|roger|steffan|ryan|thomas|william|daniel|alex|arthur|david|mark|george|aaron|evan|tom|oliver|rishi|gordon|lee|nathan|matthew|justin|joey|russell|geraint|connor|liam|tony|jason|james|richard|ravi|siri male|elliot|alfie|ethan|noah|adam|jacob|sean|fergus|prabhat)\b/i;
export function voiceGender(v) {
  const n = String(v.name || "");
  if (/\bfemale\b/i.test(n)) return "f";
  if (/\bmale\b/i.test(n)) return "m";
  const f = VF.test(n), m = VM.test(n);
  return f && !m ? "f" : m && !f ? "m" : "u";
}
const regionOf = v => { const l = String(v.lang || "").replace("_", "-").toUpperCase(); return l.split("-")[1] || ""; };

// Pick a voice for a profile. voices: the device's voices. used: Map voiceURI -> count already given out in this case.
export function pickVoice(voices, prof, used = new Map(), narratorVoice = null) {
  const en = voices.filter(v => /^en/i.test(v.lang || ""));
  const pool = (en.length ? en : voices).map(v => ({ v, q: voiceQuality(v), g: voiceGender(v), r: regionOf(v) })).filter(x => x.q > -100);
  if (!pool.length) return null;
  const best = Math.max(...pool.map(x => x.q));
  const human = pool.filter(x => x.q >= best - 40);   // stay with the most human tier the device has
  const scored = human.map(x => {
    let s = x.q;
    if (x.g === prof.gender) s += 60; else if (x.g === "u") s += 15; else s -= 60;
    if (x.r === prof.region) s += 25; else if (prof.region === "IE" && x.r === "GB") s += 12;
    s -= 40 * (used.get(x.v.voiceURI || x.v.name) || 0);   // spread the cast across voices
    if (!prof.narrator && narratorVoice && x.v === narratorVoice) s -= 30;   // the narrator's voice stays the narrator's
    return { ...x, s };
  }).sort((a, b) => b.s - a.s);
  const top = scored.filter(x => x.s >= scored[0].s - 8);   // near-ties: choose by name so each character keeps its voice
  const pick = top[hash32(prof.key) % top.length];
  return { voice: pick.v, genderMatch: pick.g === prof.gender || pick.g === "u" };
}

// Small, stable differences between characters that share a voice; bigger only when the gender could not be matched.
export function deliveryFor(prof, genderMatch = true) {
  const u = hash32(prof.key) / 0xffffffff;
  let pitch = 0.96 + u * 0.08, rate = 0.97 + ((u * 7) % 1) * 0.06;
  if (prof.narrator) { pitch = 0.93; rate = 0.93; }   // true-crime narrator: low and unhurried
  if (prof.age === "old") { pitch -= 0.04; rate -= 0.05; }
  if (prof.age === "young") { pitch += 0.05; rate += 0.03; }
  if (prof.playful) { pitch = 1.12; rate = 1.06; }
  if (!genderMatch) pitch += prof.gender === "f" ? 0.18 : -0.18;
  return { pitch: +Math.min(1.5, Math.max(0.6, pitch)).toFixed(3), rate: +rate.toFixed(3) };
}

// Long text in sentence-sized pieces: some browsers stop a single utterance after about 15 seconds.
export function chunks(text, max = 220) {
  const out = [];
  for (const sent of String(text).match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || []) {
    const t = sent.trim(); if (!t) continue;
    if (out.length && (out[out.length - 1] + " " + t).length <= max) out[out.length - 1] += " " + t;
    else if (t.length <= max) out.push(t);
    else for (let i = 0; i < t.length; i += max) out.push(t.slice(i, i + max));
  }
  return out;
}

const CORE = ["narrator", "jeri", "cass", "md"];
export function createVoice({ storage = null, synth = globalThis.speechSynthesis, Utterance = globalThis.SpeechSynthesisUtterance, getSpeed = () => "normal" } = {}) {
  const supported = !!(synth && typeof synth.speak === "function" && Utterance);
  let token = 0;
  let on = supported && loadReadAloud(storage);
  let caseId = "", cast = new Map(), used = new Map(), voices = [];
  let speaking = false, onState = () => {};
  const loadVoices = () => { try { const v = synth.getVoices(); if (v && v.length) { voices = v; cast = new Map(); used = new Map(); } } catch (e) { /* ignore */ } };
  if (supported) { loadVoices(); try { synth.addEventListener ? synth.addEventListener("voiceschanged", loadVoices) : (synth.onvoiceschanged = loadVoices); } catch (e) { /* ignore */ } }
  const setSpeaking = v => { if (speaking !== v) { speaking = v; try { onState(v); } catch (e) { /* ignore */ } } };
  function castFor(who, ctx) {
    const prof = profileFor(who, { caseId, ...ctx });
    if (cast.has(prof.key)) return cast.get(prof.key);
    if (!voices.length) loadVoices();
    if (!cast.has("narrator") && prof.key !== "narrator") {   // the regulars are cast first, in a fixed order, so they never swap voices
      for (const k of CORE) if (!cast.has(k)) castFor(k);
      if (cast.has(prof.key)) return cast.get(prof.key);
    }
    const nv = cast.get("narrator"), p = voices.length ? pickVoice(voices, prof, used, nv ? nv.voice : null) : null;
    const c = { voice: p ? p.voice : null, ...deliveryFor(prof, p ? p.genderMatch : true) };
    if (p) { const id = p.voice.voiceURI || p.voice.name; used.set(id, (used.get(id) || 0) + 1); }
    cast.set(prof.key, c);
    return c;
  }
  const cancel = () => { token++; stopMedia(); if (supported) { try { synth.cancel(); } catch (e) { /* ignore */ } } setSpeaking(false); };
  // --- recorded voices: audio/<caseId>.mp3 (every recorded sentence of the case, one after another) and
  // audio/index.json (case -> file, sentence key -> [start, length] in seconds), made by tools/voices.
  // A sentence with a recording plays it; any other sentence falls back to the device's voice in the same queue.
  // One media element per case streams the file and seeks to each sentence, so nothing is decoded up front.
  let rec = { id: "", cast: null, index: null }, allIndex = null, el = null, elFor = "", stopTimer = 0, clipOn = false;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const loadIndex = () => (allIndex = allIndex || (typeof fetch === "function"
    ? fetch("audio/index.json").then(r => (r.ok ? r.json() : null)).catch(() => null) : Promise.resolve(null)));
  if (typeof fetch === "function") setTimeout(loadIndex, 0);
  function loadCase(caseData) {
    const id = caseData && caseData.id || "";
    if (id === rec.id) return;
    rec = { id, cast: recordedCast(caseData && caseData.witnesses ? caseData : {}), index: null, common: null };
    const mine = rec;   // _common holds what is the same in every case: menu, help, notices, tutorial tips
    mine.loading = loadIndex().then(ix => { const cs = ix && ix.cases || {}; mine.index = cs[id] || null; mine.common = cs._common || null; return mine.index || mine.common; });
  }
  function media(file = rec.index ? rec.index.file : rec.common ? rec.common.file : "") {
    const A = globalThis.Audio;
    if (!A || !file) return null;
    if (!el) { el = new A(); el.preload = "auto"; }
    if (elFor !== file) { el.src = `audio/${file}`; elFor = file; try { el.load(); } catch (e) { /* ignore */ } }
    return el;
  }
  const stopMedia = () => { clearTimeout(stopTimer); clipOn = false; if (el) { try { el.pause(); } catch (e) { /* ignore */ } } };
  function playClip(item, my) {
    return new Promise(done => {
      const m = media(item.file); if (!m || my !== token) return done();
      let fin = false; const end = () => { if (!fin) { fin = true; clipOn = false; clearTimeout(stopTimer); try { m.pause(); } catch (e) { /* ignore */ } done(); } };
      const go = () => {
        if (my !== token) return end();
        clipOn = true;
        const startAt = () => { stopTimer = setTimeout(end, item.clip[1] * 1000 + 60); };
        let p; try { p = m.play(); } catch (e) { return end(); }
        if (p && p.then) p.then(startAt, end); else startAt();
      };
      const seekTo = item.clip[0];
      const ready = () => { try { m.currentTime = seekTo; } catch (e) { return end(); } if (m.seeking) m.addEventListener("seeked", go, { once: true }); else go(); };
      if (m.readyState >= 1) ready(); else { m.addEventListener("loadedmetadata", ready, { once: true }); m.addEventListener("error", end, { once: true }); }
      setTimeout(() => { if (!fin && m.paused) end(); }, 8000 + item.clip[1] * 1000);   // never stall the queue
    });
  }
  function playTts(item, my) {   // one passage in the device's voice (for sentences that have no recording)
    return new Promise(done => {
      if (my !== token) return done();
      const u = new Utterance(item.t), c = item.c;
      if (c.voice) { try { u.voice = c.voice; } catch (e) { /* not a real voice */ } u.lang = c.voice.lang; }
      u.pitch = c.pitch; u.rate = +(c.rate * rateFor(getSpeed())).toFixed(3);
      let fin = false; const end = () => { if (!fin) { fin = true; done(); } };
      u.onend = end; u.onerror = end;
      setTimeout(end, 4000 + item.t.length * 120);   // never stall the queue if the device drops an utterance
      try { synth.speak(u); } catch (e) { end(); }
    });
  }
  // parts: [{ who, text, witnessId?, role?, gender? }] read in order, each in its character's voice.
  function play(parts) {
    if (!supported && !globalThis.Audio) return false;
    const merged = [];
    for (const p of parts || []) {   // one character's consecutive lines are read as one passage
      const last = merged[merged.length - 1];
      if (last && last.who === p.who && last.witnessId === p.witnessId) last.text = `${last.text} ${p.text}`;
      else merged.push({ ...p });
    }
    const passages = merged.map(p => ({ p, text: speechText(p.text) })).filter(x => x.text);
    cancel();
    if (!passages.length) return false;
    const my = ++token;
    const m0 = media(); if (m0 && m0.paused && !clipOn) { try { const u = m0.play(); if (u && u.then) u.then(() => { if (!clipOn) m0.pause(); }, () => {}); } catch (e) { /* ignore */ } }   // inside the tap, so phones allow this element to play later
    setSpeaking(true);
    (async () => {
      if (rec.loading && !rec.index && !rec.common) await Promise.race([rec.loading, wait(1500)]);
      const ix = rec.index, cm = rec.common;
      const queue = [];
      for (const { p, text } of passages) {
        const ctxw = { witnessId: p.witnessId, role: p.role, gender: p.gender };
        const prof = profileFor(p.who, { caseId: rec.id, ...ctxw });
        const rc = (ix || cm) && rec.cast ? rec.cast(prof) : null;
        const fallback = () => castFor(p.who, ctxw);
        const sents = sentences(text);
        sents.forEach((s, i) => {
          const k = rc && clipKey(rc, s), own = k && ix && ix.clips[k], com = k && !own && cm && cm.clips[k];
          if (own || com) queue.push({ clip: own || com, file: own ? ix.file : cm.file, gap: i === sents.length - 1 ? 320 : 0 });
          else if (supported) { const last = queue[queue.length - 1];   // runs of unrecorded sentences go to the device voice together
            if (last && last.t != null && last.who === p.who) { last.t += " " + s; last.gap = i === sents.length - 1 ? 250 : 0; }
            else queue.push({ t: s, c: fallback(), who: p.who, gap: i === sents.length - 1 ? 250 : 0 }); }
        });
      }
      for (let i = 0; i < queue.length && my === token; i++) {
        const q = queue[i];
        try {
          if (q.clip) await playClip(q, my);
          else for (const t of chunks(q.t)) { if (my !== token) break; await playTts({ ...q, t }, my); }
        } catch (e) { /* a pack that failed to load: skip that sentence */ }
        if (q.gap && my === token) await wait(q.gap);
      }
      if (my === token) setSpeaking(false);
    })();
    return true;
  }
  return {
    supported,
    enabled: () => on,
    setEnabled(v) { on = supported && !!v; saveReadAloud(storage, on); if (!on) cancel(); return on; },
    cancel,
    speaking: () => speaking,
    onState(fn) { onState = typeof fn === "function" ? fn : () => {}; },
    setCase(c) {   // case data (or an id). Witnesses, judge and prosecutor are recast per case; the narrator, Jeri, Cass and MD keep their voices
      const id = c && typeof c === "object" ? c.id : c;
      if (c && typeof c === "object") loadCase(c);
      if (id === caseId) return;
      caseId = id || "";
      const keep = new Map([...cast].filter(([k]) => CORE.includes(k)));
      cast = keep; used = new Map();
      for (const c of keep.values()) if (c.voice) { const v = c.voice.voiceURI || c.voice.name; used.set(v, (used.get(v) || 0) + 1); }
    },
    // Automatic reading (only while Read aloud is on).
    speak(text, who = "", extra = {}) { return on && !!text ? play([{ who, text, ...extra }]) : false; },
    speakParts(parts) { return on ? play(parts) : false; },
    // On demand (speaker buttons): works whether or not Read aloud is on.
    playNow(parts) { return play(parts); },
    castFor,   // for tests and the voice list in settings
  };
}
