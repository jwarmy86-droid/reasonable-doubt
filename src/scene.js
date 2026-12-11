// Optional pre-trial "Investigate the scene" step with Cass's Sniff-Vision. Pure logic plus HTML strings (no DOM),
// so it unit tests. A scene is plain data (see cases/scenes/ledger-scene.js):
//   { caseId, title, note, background, sniffs = 2, decoyOnSniff = 1, intro, sniffLines[], decoyLine,
//     hotspots: [{ id, label, x, y, w, h (percent of the stage), finds: evidenceId | null, decoy: text | null,
//                  hidden: bool, text, required? (default: true when it finds evidence) }] }
// inspect() puts the hotspot's evidence into the court record (g.unlocked, the same list Fetch uses), so skipping the
// scene changes nothing: locked evidence is still there for Fetch. Sniff-Vision reveals hidden hotspots, one per charge;
// its goofy flaw: on sniff number `decoyOnSniff` Cass locks onto a decoy (a snack) first, then finds the real clue.
// ADD A SCENE: write cases/scenes/<name>-scene.js and add it to SCENES below (keyed by the case id).
import { esc } from "./view.js";
import ledgerScene from "../cases/scenes/ledger-scene.js";
import fiction2Scene from "../cases/scenes/fiction2-scene.js";
import fiction3Scene from "../cases/scenes/fiction3-scene.js";
import fiction4Scene from "../cases/scenes/fiction4-scene.js";
import bordenScene from "../cases/scenes/borden-scene.js";     // real case: archived record, sourced per hotspot
import crippenScene from "../cases/scenes/crippen-scene.js";   // real case: archived record, sourced per hotspot
import tutorialScene from "../cases/scenes/tutorial-scene.js";   // guided scene of the tutorial case (src/tutorial.js)
import smithScene from "../cases/scenes/smith-scene.js";         // real case: archived record, sourced per hotspot
import slaterScene from "../cases/scenes/slater-scene.js";       // real case: archived record, sourced per hotspot
import maybrickScene from "../cases/scenes/maybrick-scene.js";   // real case: archived record, sourced per hotspot
import seddonScene from "../cases/scenes/seddon-scene.js";       // real case: archived record, sourced per hotspot
import bundyScene from "../cases/scenes/bundy-scene.js";         // real case (Investigator role): archived record, sourced per hotspot
import thompsonScene from "../cases/scenes/thompson-scene.js";   // real case: archived record, sourced per hotspot
import beckScene from "../cases/scenes/beck-scene.js";           // real case (not a murder): archived record, sourced per hotspot
import frankScene from "../cases/scenes/frank-scene.js";           // real case: archived record, sourced per hotspot
import maamtrasnaScene from "../cases/scenes/maamtrasna-scene.js"; // real case: archived record, sourced per hotspot
import websterScene from "../cases/scenes/webster-scene.js";       // real case: archived record, sourced per hotspot
import bartlettScene from "../cases/scenes/bartlett-scene.js";     // real case: archived record, sourced per hotspot
import sutcliffeScene from "../cases/scenes/sutcliffe-scene.js"; // real case (Investigator role): the review's archive room, documents only

export const SNIFF_CHARGES = 2;
export const SCENES = {
  [ledgerScene.caseId]: ledgerScene,
  [fiction2Scene.caseId]: fiction2Scene,
  [fiction3Scene.caseId]: fiction3Scene,
  [fiction4Scene.caseId]: fiction4Scene,
  [bordenScene.caseId]: bordenScene,
  [crippenScene.caseId]: crippenScene,
  [tutorialScene.caseId]: tutorialScene,
  [smithScene.caseId]: smithScene,
  [slaterScene.caseId]: slaterScene,
  [maybrickScene.caseId]: maybrickScene,
  [seddonScene.caseId]: seddonScene,
  [bundyScene.caseId]: bundyScene,
  [thompsonScene.caseId]: thompsonScene,
  [beckScene.caseId]: beckScene,
  [sutcliffeScene.caseId]: sutcliffeScene,
  [frankScene.caseId]: frankScene,
  [maamtrasnaScene.caseId]: maamtrasnaScene,
  [websterScene.caseId]: websterScene,
  [bartlettScene.caseId]: bartlettScene,
};

export const sceneFor = caseId => (caseId && Object.prototype.hasOwnProperty.call(SCENES, caseId) ? SCENES[caseId] : null);
export function registerScene(scene) { SCENES[scene.caseId] = scene; return scene; }

export function createScene(scene) {
  return { scene, found: [], revealed: [], fresh: [], sniffs: scene.sniffs ?? SNIFF_CHARGES, sniffCount: 0, message: scene.intro || "", speaker: "Jeri" };
}

const hotspot = (st, id) => st.scene.hotspots.find(h => h.id === id) || null;
export const isVisible = (st, h) => !h.hidden || st.revealed.includes(h.id);
export const visibleHotspots = st => st.scene.hotspots.filter(h => isVisible(st, h));
export const isRequired = h => !!h.finds && h.required !== false;
export const requiredHotspots = scene => scene.hotspots.filter(isRequired);
export const isDone = st => requiredHotspots(st.scene).every(h => st.found.includes(h.id));
export const progressText = st => {
  const req = requiredHotspots(st.scene);
  return `${req.filter(h => st.found.includes(h.id)).length} of ${req.length} clues found`;
};

// Inspect a hotspot. Real clue: its evidence joins the court record (like Fetch). Decoy: a funny line, nothing added.
export function inspect(st, g, id) {
  const h = hotspot(st, id);
  st.fresh = []; st.speaker = "Jeri";
  if (!h || !isVisible(st, h)) return { ok: false, text: st.message = "Nothing to see there." };
  const again = st.found.includes(h.id);
  if (!again) st.found.push(h.id);
  if (!h.finds) return { ok: true, decoy: true, hotspot: h, text: st.message = h.decoy || `${h.label}: nothing useful.` };
  const ev = g.caseData.evidence.find(e => e.id === h.finds);
  if (!ev) throw new Error(`Scene hotspot ${h.id} points at unknown evidence: ${h.finds}`);
  const added = !g.unlocked.includes(ev.id);
  if (added) g.unlocked.push(ev.id);
  const tail = added ? `Added to the court record: ${ev.name}.` : again ? `Already noted: ${ev.name}.` : `Noted: ${ev.name} (already in your court record).`;
  const text = st.message = `${h.text ? h.text + " " : ""}${tail}${isDone(st) && !again ? " That is everything here. Time for court." : ""}`;
  return { ok: true, hotspot: h, evidence: ev, added, again, done: isDone(st), text };
}

// Sniff-Vision: reveals the next hidden real hotspot. Costs a charge only when there was something left to find.
export function sniff(st) {
  st.fresh = []; st.speaker = "Cass";
  if (st.sniffs <= 0) return { ok: false, text: st.message = "Cass flops down on the cold floor. Her nose is done for tonight. (No sniffs left.)" };
  const real = st.scene.hotspots.filter(h => h.hidden && h.finds && !st.revealed.includes(h.id));
  if (!real.length) return { ok: false, text: st.message = "Cass sniffs every corner and wags. Nothing else is hidden here." };
  st.sniffs -= 1;
  st.sniffCount += 1;
  const decoy = st.scene.hotspots.find(h => h.hidden && !h.finds && !st.revealed.includes(h.id));
  const decoyTurn = !!decoy && st.sniffCount === (st.scene.decoyOnSniff ?? 1);
  const target = real[0];
  const lines = st.scene.sniffLines && st.scene.sniffLines.length ? st.scene.sniffLines : ["Cass sniffs the air."];
  const revealed = decoyTurn ? [decoy.id, target.id] : [target.id];
  st.revealed.push(...revealed);
  st.fresh = revealed;
  const text = decoyTurn
    ? `${st.scene.decoyLine || "Cass locks onto a snack first."} Then her nose swings round and she points: ${target.label}.`
    : `${lines[(st.sniffCount - 1) % lines.length]} She points: ${target.label}.`;
  return { ok: true, decoy: decoyTurn, revealed, hotspot: target, text: st.message = text };
}

// Data check for a scene against its case. Returns a list of problems ([] = fine).
export function validateScene(scene, caseData) {
  const errs = [], ids = new Set(), evIds = new Set((caseData.evidence || []).map(e => e.id));
  if (scene.caseId !== caseData.id) errs.push(`scene caseId ${scene.caseId} does not match case ${caseData.id}`);
  for (const h of scene.hotspots || []) {
    if (!h.id || ids.has(h.id)) errs.push(`hotspot id missing or duplicate: ${h.id}`);
    ids.add(h.id);
    if (!h.label) errs.push(`${h.id}: no label`);
    if (h.finds && !evIds.has(h.finds)) errs.push(`${h.id}: unknown evidence ${h.finds}`);
    if (!h.finds && !h.decoy) errs.push(`${h.id}: needs finds or decoy`);
    for (const k of ["x", "y", "w", "h"]) if (typeof h[k] !== "number" || h[k] < 0 || h[k] > 100) errs.push(`${h.id}: ${k} must be 0..100`);
    if (h.x + h.w > 100 || h.y + h.h > 100) errs.push(`${h.id}: box leaves the stage`);
  }
  const hiddenReal = (scene.hotspots || []).filter(h => h.hidden && isRequired(h)).length;
  if (hiddenReal > (scene.sniffs ?? SNIFF_CHARGES)) errs.push(`${hiddenReal} hidden clues but only ${scene.sniffs ?? SNIFF_CHARGES} sniffs`);
  return errs;
}

// --- HTML (strings only; src/main.js draws them and routes clicks on data-scene-* buttons) ---

// Extra button for the content-warning screen; "" when the case has no scene.
export const sceneOfferHtml = caseData => sceneFor(caseData && caseData.id)
  ? `<button data-scene-start aria-label="Investigate the scene first (optional)">Investigate the scene first (optional)</button>` : "";

function hotspotHtml(st, h) {
  const found = st.found.includes(h.id), fresh = st.fresh.includes(h.id);
  const cls = ["hotspot", found ? "found" : "", fresh ? "fresh" : "", h.finds ? "" : "decoy", h.hidden ? "sniffed" : ""].filter(Boolean).join(" ");
  const aria = found ? `${h.label} (searched)` : `Search: ${h.label}`;
  return `<button class="${cls}" data-scene-inspect="${esc(h.id)}" style="left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%" aria-label="${esc(aria)}">`
    + `<span class="hs-label" aria-hidden="true">${found ? esc(h.label) : "?"}</span>${found ? `<span class="hs-check" aria-hidden="true">&#10003;</span>` : ""}</button>`;
}

// bg: background image path or null (then the dark gradient alone).
export function sceneScreenHtml(st, caseData, bg = null) {
  const s = st.scene, done = isDone(st);
  const foundEv = st.found.map(id => hotspot(st, id)).filter(h => h && h.finds)
    .map(h => caseData.evidence.find(e => e.id === h.finds)).filter(Boolean);
  const decoys = st.found.map(id => hotspot(st, id)).filter(h => h && !h.finds);
  const bgStyle = bg ? ` style="background-image:url(&quot;${esc(bg)}&quot;)"` : "";
  return `<div class="screen scene-screen">
    <header class="scene-head"><h1>Investigate the scene</h1><p class="note">${esc(s.title)}. ${esc(s.note || "")}</p></header>
    <div class="scene-body">
      <section class="scene-stage${bg ? " has-bg" : ""}" aria-label="Crime scene: ${esc(s.title)}"${bgStyle}><div class="scene-dark" aria-hidden="true"></div>
        ${visibleHotspots(st).map(h => hotspotHtml(st, h)).join("")}</section>
      <div class="scene-side">
        <div class="dialogue has-plate scene-msg"><div class="plate">${esc(st.speaker)}</div><div class="text">${esc(st.message)}</div></div>
        <div class="row scene-actions">
          <button data-scene-sniff aria-label="Sniff (${st.sniffs} left): Cass's Sniff-Vision shows hidden clues" ${st.sniffs <= 0 ? "disabled" : ""}>Sniff (${st.sniffs})</button>
          <button data-scene-trial class="${done ? "primary" : ""}">Go to trial</button>
          <button data-exit aria-label="Save and exit to main menu">Save and exit</button></div>
        <section class="panel scene-found" aria-label="Found items" tabindex="0"><h2>${esc(progressText(st))}</h2>
          ${foundEv.length || decoys.length ? `<ul>${foundEv.map(e => `<li>${esc(e.name)}</li>`).join("")}${decoys.map(h => `<li class="decoy-item">${esc(h.label)} (not evidence)</li>`).join("")}</ul>` : `<p class="note">Nothing yet. Tap a marked spot to search it.</p>`}</section>
      </div>
    </div></div>`;
}
