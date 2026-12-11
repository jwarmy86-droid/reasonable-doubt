// Guided coach marks for the tutorial case (cases/tutorial.js, "Case 0: The First Brief").
// Pure step logic first (no DOM, unit tested in test/tutorial.test.js), then a small DOM helper that outlines
// the control a step is about and places a short note next to it (never on top of it).
// How a step advances: src/main.js reports what the player did (coachEvent: "press", "bark", "record", ...) and
// the game state (coachSync: statements read, contradiction solved, phase). A step is done once its `on` event
// has been seen, in any order, so a player who runs ahead is never stuck. Steps the player cannot do (the
// optional scene when they went straight to court) are passed by the phase jumps.
// Steps with on: "ack" cannot be detected (reading the hearts); their note has a "Got it" button.
import { esc, PORTRAITS } from "./view.js";
import { TUTORIAL_ID } from "../cases/tutorial.js";

export { TUTORIAL_ID };
export const isTutorialCase = c => !!c && (c.tutorial === true || c.id === TUTORIAL_ID);
// Finished = the tutorial case reached a verdict that holds (win or partial) in the progress store (src/progress.js).
// First case to offer a new player after the tutorial: the first non-tutorial, non-sober fiction-track case (group lead);
// else the lowest minAge non-sober case; else the first non-tutorial case. -1 when there is none.
export function firstCaseIndex(cases) {
  const ok = (c, i) => !isTutorialCase(c) && (!c.roleGroup || cases.findIndex(x => x.roleGroup === c.roleGroup) === i);
  const idx = cases.map((c, i) => i).filter(i => ok(cases[i], i));
  const calm = idx.filter(i => cases[i].tone !== "sober");
  const pool = calm.length ? calm : idx;
  const f = pool.find(i => cases[i].track === "fiction");
  if (f !== undefined) return f;
  return pool.reduce((b, i) => b < 0 || (cases[i].minAge || 0) < (cases[b].minAge || 0) ? i : b, -1);
}
export const tutorialDone = progress => !!progress && (progress[TUTORIAL_ID] === "win" || progress[TUTORIAL_ID] === "partial");

export const PHASES = ["scene", "trial", "verdict", "end"];
const rank = p => PHASES.indexOf(p);

// where: screen key -> selector list (the first VISIBLE match is outlined). Screen keys come from main.js:
// warning, intro, scene, play, record, present (record opened to Present), casefile, aide, sheet (the Menu sheet), verdict, end.
// passOn: screens where the step counts as done (a "go back" step when the player already left another way, e.g. Escape).
// text: default note; texts: per-screen notes. "{read}" is replaced with "N of M read".
export const STEPS = [
  { id: "scene-offer", phase: "scene", on: "scene-open", where: { warning: "[data-scene-start]", intro: "[data-scene-start]" },   // [introflow] the scene offer sits on the intro's mission page
    text: "Before a trial you may investigate the scene. It is optional in every case. Tap Investigate the scene first, or begin the case to go straight to court." },
  { id: "scene-search", phase: "scene", on: "inspect", where: { scene: ".hotspot:not(.found):not(.sniffed)" },
    text: "Tap a marked spot to search it. Anything you find goes into your Court Record." },
  { id: "scene-sniff", phase: "scene", on: "sniff", where: { scene: "[data-scene-sniff]" },
    text: "Tap Sniff. Cass's Sniff-Vision reveals spots you cannot see. Her goofy flaw: she may lock onto a snack first." },
  { id: "scene-hidden", phase: "scene", on: "inspect-hidden", where: { scene: ".hotspot.sniffed:not(.found):not(.decoy)" },
    text: "Cass found something. Search the spot she points at. (The biscuit tin is not evidence. Tell her that.)" },
  { id: "scene-trial", phase: "scene", on: "trial", where: { scene: "[data-scene-trial]" },
    text: "Go to trial when you are ready. Anything you missed here, Cass can still Fetch in court." },

  { id: "read", phase: "trial", on: "read-all", where: { play: '[data-step="1"]' },
    text: "A witness speaks in statements. Tap Next to read every one ({read}). Prev goes back." },
  { id: "press", phase: "trial", on: "press", where: { play: "[data-press]" },
    text: "Tap Press to make the witness say more. Pressing is free. Try statement 2: Mr Vance lets slip exactly when it happened." },
  { id: "eyes", phase: "trial", on: "eyes", where: { play: "[data-eyes]" },
    text: "Eyes: Cass's Puppy Eyes soften a witness who likes dogs (once per witness). Then Press again for an extra line. Her flaw: it fails on people who do not like dogs." },
  { id: "bark", phase: "trial", on: "bark", where: { play: "[data-bark]" },
    text: "Bark: Cass growls when the statement on screen hides a contradiction, and barks at a squirrel when it does not. She only has a few." },
  { id: "record", phase: "trial", on: "record", where: { play: "[data-record]" },
    text: "Tap Record to open the Court Record: the evidence you hold." },
  { id: "record-back", phase: "trial", on: "record-close", passOn: ["play"], where: { record: "[data-close-record]" },
    text: "Read each item. Does anything say where Tom Asher was at a quarter past nine? When a record you need is missing, Cass can Fetch it. Back to the court." },
  { id: "fetch", phase: "trial", on: "fetch", where: { play: "[data-fetch]" },
    text: "Fetch: Cass brings back a record missing from your Court Record. Her flaw: the wrong item comes first. (If she sniffed it out at the scene already, she has nothing new to fetch.)" },
  { id: "casefile", phase: "trial", on: "casefile", where: { play: "[data-casefile], [data-leave]", sheet: ".dialog [data-casefile]" },
    texts: { sheet: "Tap Case file: people, timeline and your notes." },
    text: "The Case file holds the people, a timeline and your notes. Tap Case file (on a phone it is inside Menu)." },
  { id: "aide", phase: "trial", on: "aide", where: { casefile: "[data-aide]", play: ".cass-row [data-aide], [data-leave]", sheet: ".dialog [data-aide]" },
    texts: { casefile: "Now tap Review with MD. MD is your security and your secretary: he weighs what you hold and nudges you. Free: no hearts, no Cass uses." },
    text: "Tap Review with MD. MD weighs what you hold and nudges you. It is free (on a phone it is inside Menu)." },
  { id: "aide-back", phase: "trial", on: "aide-close", passOn: ["play", "casefile"], where: { aide: "[data-aide-close]" },
    text: "Ask MD again on the same statement and his nudge gets stronger. Tap Back when you are done." },
  { id: "casefile-back", phase: "trial", on: "casefile-close", passOn: ["play"], where: { casefile: "[data-casefile-close]" },
    text: "The tabs at the top hold People, Timeline and Notes. Back to the court when you are done." },
  { id: "hearts", phase: "trial", on: "ack", where: { play: ".hearts" },
    text: "These are your hearts. A wrong Present costs one. Lose them all and it is a mistrial, but you can retry from the last witness." },
  { id: "present", phase: "trial", on: "solved", where: { play: "[data-evid]", present: "[data-present]" },
    texts: { present: "Choose the record that breaks the statement. A wrong pick on purpose is allowed: it costs one heart and tells you why." },
    text: "Go to the statement that cannot be true, tap Present and choose the record that breaks it. Try a wrong one first if you like: it costs a heart, not the case." },
  { id: "explain", phase: "trial", on: "continue", where: { play: "[data-continue]" },
    text: "OBJECTION! The note says why your evidence works. Tap Continue." },

  { id: "verdict", phase: "verdict", on: "verdict", where: { verdict: "[data-verdict]" },
    text: "Closing argument. Pick the verdict your evidence supports. Claiming more than you proved costs you." },
  { id: "paths", phase: "end", on: "paths", where: { end: "[data-tutorial-paths]" },
    text: "Case closed. One last thing: the two ways to play the real cases." },
];

// Coach state. off = skipped or finished (no more notes). phase = furthest phase reached.
export function createCoach() {
  return { seen: [], phase: "scene", scene: false, off: false, skipped: false, complete: false };
}

const has = (st, e) => st.seen.includes(e);
const isDoneStep = (st, s) => s.on === "ack" ? has(st, "ack:" + s.id) : has(st, s.on);

// Stable counters whichever way the player goes: the optional scene has its own "Scene: step k of 4" count, the
// court steps are always "Step k of N" (N the same with or without the scene), the scene offer has no number.
export const COURT_STEPS = STEPS.filter(s => s.phase !== "scene");
export const SCENE_STEPS = STEPS.filter(s => s.phase === "scene" && s.id !== "scene-offer");
export function stepLabel(s) {
  if (s.id === "scene-offer") return "Tutorial: before the trial";
  if (s.phase === "scene") return `Tutorial: scene, step ${SCENE_STEPS.indexOf(s) + 1} of ${SCENE_STEPS.length}`;
  return `Tutorial: step ${COURT_STEPS.indexOf(s) + 1} of ${COURT_STEPS.length}`;
}

// The step to show now (null = no note: finished or skipped).
export function coachStep(st) {
  if (!st || st.off) return null;
  const solved = has(st, "solved");   // solved early: the remaining court steps are passed, only the explain note is left
  return STEPS.find(s => rank(s.phase) >= rank(st.phase) && !isDoneStep(st, s) && (s.phase !== "scene" || s.id === "scene-offer" || st.scene)
    && !(solved && s.phase === "trial" && s.id !== "explain")) || null;
}

// Report what the player did. Returns true when the current step changed.
export function coachEvent(st, e) {
  if (!st || st.off || !e) return false;
  const before = coachStep(st);
  if (!has(st, e)) st.seen.push(e);
  if (e === "scene-open") st.scene = true;
  if (e === "trial") setPhase(st, "trial");
  if (e === "paths") { st.complete = true; st.off = true; }
  return coachStep(st) !== before;
}

function setPhase(st, p) { if (rank(p) > rank(st.phase)) st.phase = p; }

// Report the game state. ctx: { seen, total (statements read / count), solved, phase: "testimony" | "verdict" |
// "won" | "lost", inScene }. Returns true when the current step changed.
export function coachSync(st, ctx = {}) {
  if (!st || st.off) return false;
  const before = coachStep(st);
  if (ctx.total && ctx.seen >= ctx.total && !has(st, "read-all")) st.seen.push("read-all");
  if (ctx.solved && !has(st, "solved")) st.seen.push("solved");
  for (let s = coachStep(st); s && s.passOn && s.passOn.includes(ctx.screen); s = coachStep(st)) st.seen.push(s.on);
  if (ctx.phase === "testimony" && !ctx.inScene) setPhase(st, "trial");
  if (ctx.phase === "verdict" && !ctx.holding) setPhase(st, "verdict");
  if (ctx.phase === "won" || ctx.phase === "lost") setPhase(st, ctx.verdictChosen ? "end" : st.phase);
  return coachStep(st) !== before;
}

// "Got it" on a step that cannot be detected.
export function coachAck(st) {
  const s = coachStep(st);
  if (s && s.on === "ack") coachEvent(st, "ack:" + s.id);
  return coachStep(st);
}
export function coachSkip(st) { if (st) { st.off = true; st.skipped = true; } return st; }

// Note for the current step on this screen: { step, n, total, text, selector } or null when the step has no
// target on this screen (then nothing is drawn).
export function coachTip(st, screenKey, ctx = {}) {
  const s = coachStep(st);
  if (!s || !s.where[screenKey]) return null;
  const raw = (s.texts && s.texts[screenKey]) || s.text;
  const text = raw.replace("{read}", `${Math.min(ctx.seen || 0, ctx.total || 0)} of ${ctx.total || 0} read`);
  return { step: s, label: stepLabel(s), text, selector: s.where[screenKey], ack: s.on === "ack" };
}

// Map a clicked button (its data attributes) to a coach event; null when it is not one.
export function eventForButton(attrs) {
  const a = new Set(attrs);
  const map = [["data-scene-start", "scene-open"], ["data-scene-sniff", "sniff"], ["data-scene-trial", "trial"], ["data-accept", "trial"],
    ["data-press", "press"], ["data-eyes", "eyes"], ["data-bark", "bark"], ["data-fetch", "fetch"], ["data-record", "record"],
    ["data-close-record", "record-close"], ["data-casefile-close", "casefile-close"], ["data-casefile", "casefile"], ["data-aide", "aide"], ["data-aide-close", "aide-close"],
    ["data-continue", "continue"], ["data-verdict", "verdict"], ["data-tutorial-paths", "paths"]];
  for (const [k, e] of map) if (a.has(k)) return e;
  return null;
}

// Scene inspect result (src/scene.js inspect) -> coach event: a hidden real clue counts as "inspect-hidden".
export const sceneInspectEvent = r => (r && r.hotspot && r.hotspot.hidden && r.evidence ? "inspect-hidden" : "inspect");

// --- HTML ---
export function coachTipHtml(tip) {
  return `<div class="coach-tip" role="region" aria-label="${esc(tip.label)}" data-coach-step="${esc(tip.step.id)}">
    <p class="coach-n">${esc(tip.label)}</p><p class="coach-text" id="coach-text">${esc(tip.text)}</p>
    <div class="coach-row">${tip.ack ? `<button data-coach-ack class="primary">Got it</button>` : ""}<button data-coach-skip>Skip tutorial</button></div></div>`;
}

// Menu card for the tutorial, shown above every other case. done: tutorialDone(progress).
export function tutorialCardHtml(c, i, done, badge = "", quiet = false) {   // quiet: a saved case owns the primary action
  return `<section class="panel featured tutorial-card" aria-label="${esc(c.title)}">${done ? "" : `<span class="tag start-here">Start here</span>`}
    <h2>${esc(c.title)} ${badge}</h2><div class="sub">A short guided case: every tool, step by step, before the real files. Nobody dies.</div>
    <div class="row"><button data-start="${i}" ${done || quiet ? "" : `class="primary"`} aria-label="${done ? "Replay the tutorial" : "Begin the tutorial"}: ${esc(c.title)}">${done ? "Replay tutorial" : "Begin tutorial"}</button>
    <button data-tutorial-paths>Two ways to play</button></div></section>`;
}

// The closing explainer: Case review (history) vs Your way, plus a CSS-only sample comic strip that reuses the
// existing Jeri and Cass renders (src/view.js PORTRAITS) and the courtroom background. No new image files.
export function pathsScreenHtml({ firstCase = 0, bg = null } = {}) {
  const J = PORTRAITS.wanjeri, C = PORTRAITS.cass;
  const img = (p, cls) => `<img class="${cls}" src="${esc(p.src)}" alt="" onerror="this.onerror=null;this.src='${esc(p.fallback)}'">`;
  const bgStyle = bg ? ` style="background-image:url(&quot;${esc(bg)}&quot;)"` : "";
  const panel = (inner, cap, bubble, k) => `<figure class="comic-panel p${k}"${bgStyle}><div class="comic-art" aria-hidden="true">${inner}</div>
    ${bubble ? `<span class="comic-bubble" aria-hidden="true">${esc(bubble)}</span>` : ""}<figcaption>${esc(cap)}</figcaption></figure>`;
  return `<div class="screen flow paths"><header><h1 id="paths-title" tabindex="-1">Two ways to play</h1>
    <p class="note">Every real case can be played two ways. You choose when you begin it.</p></header>
    <div class="scrollwrap"><div class="scroll">
      <div class="paths-grid">
        <section class="panel path-card"><h2>Case review (history)</h2>
          <p>Review the archived record of the real trial. Point out what we know now that the court missed. The verdict is locked to history: you cannot change what happened.</p>
          <p class="note">It ends with a comic-book <strong>What really happened</strong>.</p></section>
        <section class="panel path-card"><h2>Your way</h2>
          <p>A live court. Press, Present and use Cass as you just did. Your performance unlocks the verdicts you can argue, and it can change the outcome.</p>
          <p class="note">Hearts, hints and MD work the same way.</p></section>
      </div>
      <section class="panel comic-sample" aria-label="Sample comic recap"><h2>Sample: What really happened</h2>
        <div class="comic-strip">${panel(img(J, "c-jeri"), "The record said one thing.", "Hm.", 1)}${panel(img(C, "c-cass"), "Cass sniffed out another.", "Woof!", 2)}${panel(img(J, "c-jeri") + img(C, "c-cass"), "The truth, in three panels.", "", 3)}</div></section>
    </div></div>
    <footer class="row"><button data-start="${firstCase}" class="primary">Start the first case</button><button data-menu>Back to menu</button></footer></div>`;
}

// --- DOM helper (browser only) ---
const visible = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden"; };
export function findTarget(root, selector) {
  for (const sel of selector.split(/,\s*(?![^()]*\))/)) {
    const el = [...root.querySelectorAll(sel)].find(e => !e.closest(".coach-tip") && visible(e));
    if (el) return el;
  }
  return null;
}

export function clearCoach(root) {
  root.querySelectorAll(".coach-tip").forEach(n => n.remove());
  root.querySelectorAll(".coach-target").forEach(n => { n.classList.remove("coach-target"); if (n.getAttribute("aria-describedby") === "coach-text") n.removeAttribute("aria-describedby"); });
}

// Pure placement: where a box of size (w, h) goes next to target rect r inside a vw x vh viewport, gap g.
// Prefers below / above (whichever fits, below first for top-half targets), then the side with room; the box
// never overlaps the target. maxH is set when it has to shrink to fit.
export function placeBox(r, w, h, vw, vh, g = 10, m = 8) {
  const left = Math.max(m, Math.min(vw - w - m, r.left + r.width / 2 - w / 2));
  const below = vh - r.bottom - g - m, above = r.top - g - m;
  const order = r.top + r.height / 2 < vh / 2 ? ["below", "above"] : ["above", "below"];
  for (const o of order) {
    if (o === "below" && below >= h) return { left, top: r.bottom + g, side: "below" };
    if (o === "above" && above >= h) return { left, top: r.top - g - h, side: "above" };
  }
  const right = vw - r.right - g - m, lft = r.left - g - m;
  if (right >= Math.min(w, 260) && h <= vh - 2 * m) { const ww = Math.min(w, right); return { left: r.right + g, top: Math.max(m, Math.min(vh - h - m, r.top)), side: "right", maxW: ww }; }
  if (lft >= Math.min(w, 260) && h <= vh - 2 * m) { const ww = Math.min(w, lft); return { left: r.left - g - ww, top: Math.max(m, Math.min(vh - h - m, r.top)), side: "left", maxW: ww }; }
  // Not enough room anywhere: take the bigger of above / below and scroll inside the note.
  return above > below ? { left, top: m, side: "above", maxH: Math.max(80, above) } : { left, top: r.bottom + g, side: "below", maxH: Math.max(80, below) };
}

const rectOf = q => ({ left: q.left, top: q.top, width: q.width, height: q.height, right: q.left + q.width, bottom: q.top + q.height });
const overlapArea = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));

// Pure placement with areas to keep clear: avoid = [{left, top, right, bottom, w (weight)}]. Tries positions below,
// above and beside the target (and beside the target joined with each avoid area, e.g. above the whole dialogue box),
// keeps those inside the viewport that never touch the target, and picks the one covering the least weighted area.
// Falls back to placeBox (which may shrink the note) when nothing fits whole.
export function placeBest(r, w, h, vw, vh, avoid = [], g = 10, m = 8) {
  const anchors = [r, ...avoid.map(a => rectOf({ left: Math.min(r.left, a.left), top: Math.min(r.top, a.top),
    width: Math.max(r.right, a.right) - Math.min(r.left, a.left), height: Math.max(r.bottom, a.bottom) - Math.min(r.top, a.top) }))];
  const clampX = x => Math.max(m, Math.min(vw - w - m, x)), clampY = y => Math.max(m, Math.min(vh - h - m, y));
  const cands = [];
  anchors.forEach((a, k) => {
    for (const left of [clampX(r.left + r.width / 2 - w / 2), clampX(r.left), clampX(r.right - w)]) {
      cands.push({ left, top: a.bottom + g, side: "below", k }, { left, top: a.top - g - h, side: "above", k });
    }
    for (const top of [clampY(r.top), clampY(r.bottom - h), clampY(r.top + r.height / 2 - h / 2)]) {
      cands.push({ left: a.right + g, top, side: "right", k }, { left: a.left - g - w, top, side: "left", k });
    }
  });
  let best = null;
  for (const c of cands) {
    const box = rectOf({ left: c.left, top: c.top, width: w, height: h });
    if (box.left < m - 0.5 || box.top < m - 0.5 || box.right > vw - m + 0.5 || box.bottom > vh - m + 0.5) continue;
    if (overlapArea(box, r) > 0) continue;
    const dist = Math.abs(box.top + h / 2 - (r.top + r.height / 2)) + Math.abs(box.left + w / 2 - (r.left + r.width / 2));
    const score = avoid.reduce((s, a) => s + overlapArea(box, a) * a.w, 0) * 10 + dist + c.k * 40;
    if (!best || score < best.score) best = { ...c, score };
  }
  return best ? { left: best.left, top: best.top, side: best.side } : placeBox(r, w, h, vw, vh, g, m);
}

// Draw the note for `tip` (from coachTip) inside root. Returns the target element or null.
export function placeCoach(root, tip) {
  clearCoach(root);
  if (!tip) return null;
  const target = findTarget(root, tip.selector);
  if (!target) return null;
  target.classList.add("coach-target");
  if (!target.hasAttribute("aria-describedby")) target.setAttribute("aria-describedby", "coach-text");
  root.insertAdjacentHTML("beforeend", tip.html || coachTipHtml(tip));   // [guide] tip.html: the first-trial practice supplies its own note markup
  positionCoach(root);
  return target;
}

export function positionCoach(root) {
  const box = root.querySelector(".coach-tip"), target = root.querySelector(".coach-target");
  if (!box || !target) return;
  box.style.maxHeight = ""; box.style.maxWidth = "";
  const vw = document.documentElement.clientWidth, vh = window.innerHeight;
  const r = rectOf(target.getBoundingClientRect()), b = box.getBoundingClientRect();
  // Areas the note should keep off: the dialogue box with its name tag (weight 3), the scene board (2), other buttons (1).
  const avoid = [];
  const add = (el, wgt) => { if (el && !el.contains(target) && !el.closest(".coach-tip")) { const q = el.getBoundingClientRect(); if (q.width && q.height) avoid.push({ ...rectOf(q), w: wgt }); } };
  root.querySelectorAll(".dialogue").forEach(d => {
    if (d.contains(target)) return;
    const pl = d.querySelector(".plate"), dr = rectOf(d.getBoundingClientRect());
    const top = pl ? Math.min(dr.top, pl.getBoundingClientRect().top) : dr.top - 16;
    avoid.push({ ...rectOf({ left: dr.left, top, width: dr.width, height: dr.bottom - top }), w: 3 });
  });
  root.querySelectorAll(".scene-stage").forEach(s => add(s, 2));
  root.querySelectorAll(".screen button").forEach(x => { if (x !== target) add(x, 1); });
  const p = placeBest(r, b.width, b.height, vw, vh, avoid);
  if (p.maxW) box.style.maxWidth = p.maxW + "px";
  if (p.maxH) box.style.maxHeight = p.maxH + "px";
  box.style.left = p.left + "px"; box.style.top = p.top + "px";
  box.dataset.side = p.side;
}
