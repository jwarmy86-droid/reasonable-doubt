// Browser UI. All rules live in engine.js / cass.js; this file only draws and handles input.
import cases from "../cases/index.js";
import {
  createGame, currentWitness, currentStatement, acceptedEvidence, step, press, present, bark, barksLeft,
  fetchEvidence, puppyEyes, courtRecord, chooseVerdict, retryFromWitness,
} from "./engine.js";
import {
  esc, portraitHtml, expressionStackHtml, heroPortraitHtml, trackLabel, trackNotice, heartsHtml, heartsText, menuAgeTagHtml, topicsLineHtml, minAgeOf, keyAction, HOW_TO_PLAY, plain, mistrialHint, wentWrong, presentAnnouncement,
  isDraft, draftBanner, draftBadgeHtml, DRAFT_TIP,
} from "./view.js";
import { loadEvidenceManifest, evidenceIconHtml, fallbackIconSvg } from "./evidence.js";
import { createAudio, shouldBlip, courtSoundOk, volumeLabel, srCueText } from "./audio.js";   // srCueText: [bugfix] W28-A
import { loadManifest, witnessArt, castArt, backgroundArt, stageCastFor, stageClasses, stageBgStyle, plateLabel, silhouetteSvg, placeholderCardSvg, witnessBustHtml, bannerFlash, bannerAnnounce, fadeFor } from "./stage.js";   // [present] W32-A
import { PORTRAITS } from "./view.js";
import { loadSteadyTags, updateSteadyTags, loadProgress, saveProgress, clearProgress, recordResult, progressBadgeHtml, loadModes, saveMode,
  saveRecord, latestResume, listResumes, findResume, saveResume, clearResume, snapshotGame, restoreGame, isResumable, isFinished, resumeSummary } from "./progress.js";   // [resume] [history]
import { endCardHtml } from "./endcard.js";   // [endcard] optional help-line card at the end of a case
import { isHistorical, effectiveMode, framingHtml, modeChooserHtml, verdictLocks, performance, whatHappenedHtml, hasHistory, playedLabel,
  REVIEW_HEADER, FROM_RECORD, WHAT_WE_KNOW, REVIEW_LOCK_NOTE, MODES, canArgueEarly, argueEarly, earlyNote, finishedResult, wrhSteps, ARGUE_EARLY_LABEL } from "./history.js";   // [history] play modes + What really happened
import { pickVariant, effectiveLevel, loadAgeOk, saveAgeOk, loadLevel, saveLevel, loadTopicsOff, saveTopicsOff, toggleTopic, allTopics, LEVELS, optOutLineHtml, noticeSummaryHtml, noticeSummaryText, noticeWarnings, gateHtml, leftHtml, settingsHtml } from "./detail.js";   // [detail] 18+ gate, detail level, topic opt-outs
import { ALERT_MS, cassPoseFor, alertStatusAfter, cassFrameHtml } from "./pose.js";
import { GUIDE_STEPS, guideStep, guideText, nudgeText, statementLineHtml } from "./guide.js";
import { createPractice, practiceEvent, practiceSync, practiceAck, practiceSkip, practiceTip, practiceTipHtml, practiceEligible, guideDismissed, dismissGuide } from "./guide.js";   // [guide] W26-B first-trial practice
import { resultFrameOf, resultLabel, exposedContradictions, shortOptionText, prosecutionName } from "./verdictview.js";
import { tensionFor, applyShake, breakLine } from "./drama.js";
import { recapHtml, replayRecord, replayHtml } from "./recap.js";   // [replay]
import { yourWayHtml } from "./yourway.js";   // [yourway]
import { hasColdOpen, startColdOpen, visitStation, stationsOf } from "./coldopen.js";   // [coldopen] optional scene walk before the trial
import { coldFocusFrom, coldOfferHtml, coldScreenHtml, coldStationLive, COLD_FOCUS, COLD_TRIAL_LIVE } from "./coldopenview.js";   // [coldopen]
import { startSecondLook, skipSecondLook, secondOffered } from "./secondlook.js";   // [secondlook] optional second cross-examination
import { secondOfferHtml, secondFailedHtml, secondSkipButtonHtml, secondStartLive, secondSkipLive, SECOND_TAKE_FOCUS, VERDICT_FOCUS, verdictArrivalFocus } from "./secondlookview.js";   // [secondlook]
import { withGateReading, SIZES, SIZE_LABELS, loadSize, saveSize, loadSpacing, saveSpacing, applyReading } from "./textsize.js";
import { loadSteady, saveSteady, setSteady, steadyHeartsHtml, steadyButtonHtml } from "./steady.js";   // [steady]
import { createVoice } from "./voice.js";   // [voice] optional Read aloud
import { sectionText } from "./cast.js";   // [voice] whole-section narration (case file, evidence, summaries)
import { SPEEDS, SPEED_LABELS, effectiveSpeed, speedTiming, loadSpeed, saveSpeed } from "./textspeed.js";
import { sceneFor, createScene, inspect as sceneInspect, sniff as sceneSniff, sceneOfferHtml, sceneScreenHtml } from "./scene.js";   // [scene] optional pre-trial investigation
import { casefileHtml, cfTabKey } from "./casefile.js";
import { sourceTrailHtml } from "./sourcetrail.js";   // [sources] W33-C
import { howWeKnowHtml } from "./howweknow.js";   // [howweknow] W51-B
import { mountAdultRecord } from "./diagramview.js";   // [diagram] adult record + schematic diagrams in the Case file
import { exhibitsHtml } from "./exhibit.js";   // [exhibit] redacted exhibit cards
import { notebookHtml, saveCaseNote } from "./notebook.js";   // [notebook] W23-A (src/notebook.js)
import { togglePin, setNote, pinButtonHtml } from "./pins.js";   // [notes] pin + note (src/pins.js)
import { hasIntroComic, introLayout, createIntro, introNext, introPrev, introSkip, relayoutIntro, atMission, nextLabel, pageAnnouncement, panelAnnouncement,
  revealedPanel, introScreenHtml } from "./introflow.js";   // [introflow] graphic-novel intro before every case
import { artResolver } from "./comic.js";
import { loadIntroSeen, markIntroSeen } from "./progress.js";
import { loadFilter, saveFilter, filterEntries, suggestNext, countInfo, chipsHtml, suggestedHtml, FILTERS } from "./menufilter.js";   // [menufilter] chips + Suggested next
import { shelfHtml, toolsHtml, countText, announceText } from "./continueshelf.js";   // [menu] W29-A
import { onboardSeen, markOnboardSeen, onboardHtml, onboardButtonHtml, ONBOARD_LIVE_OPEN, ONBOARD_LIVE_CLOSE, sessionLine, sessionLineFor, sessionHtml, notTriedHtml } from "./onboard.js";   // [onboard] W51-C
import { hasRoles, roleGroupOf, roleLabelOf, groupLead, menuCount, groupProgress, rolesPlayedHtml, rolesLineHtml, roleChooserHtml, nextCaseIndex,
  roleMembers, titleWithRole, introSource, loadLastRoles, saveLastRole, sameIntro, withRoleMission, groupSubtitle, CHOOSE_ROLE, CHOOSE_ROLE_BUTTON } from "./roles.js";   // [roles] one story, several playable roles
import { createMotion, screenKey, voiceFor } from "./motion.js";   // [motion] camera, transitions, voices, particles
import { createReactions, reactionCue, shoutDelay, witnessPitch, voiceKey } from "./reactions.js";   // [react] reactions, evidence card, gavel
import { canHint, useHint, hintButtonHtml, hintAnnouncement, HINT_KEY } from "./hints.js";   // [hints] W22-B
import { canReview, reviewWithAide, aideScreenHtml, aideButtonHtml, aideAnnouncement, offerAide, acceptAideOffer, aideOfferHtml } from "./aide.js";   // [aide]
import { poseFor, eventForAction, presentBeats, resultPose, POSE_MAP, CASS_ACTION_POSE, createArtState, loadArtState, preloadArt, preloadList, artAfter,
  expressionUrls, resolveExpression, resolveCass, resolveBody, resolveJuror, jurorHtml, bodyFrameHtml, bobDelay, outfitFor,
  reachableFrames, fieldFrames, resolvePose, talkFrames, createTalkFlap, SHOUT_FLAPS, REMARK_FLAPS, heavyPressPose } from "./poses.js";   // [poses]
import { firstCaseIndex, isTutorialCase, tutorialDone, createCoach, coachEvent, coachSync, coachTip, coachAck, coachSkip, eventForButton, sceneInspectEvent,
  placeCoach, clearCoach, positionCoach, tutorialCardHtml, pathsScreenHtml } from "./tutorial.js";   // [tutorial] Case 0 coach marks
import { attachGestures, swipeStep, evidenceDetailHtml, tuneImages, warmImage, preloadQueue, whenImagesSettled, onIdle, isFinger, lastPointerType, unreadScroll } from "./touch.js";   // [touch] swipes, taps, evidence detail, lazy art
import * as savecode from "./savecode.js";   // [savecode] W27-A
import { installWebp } from "./webp.js";   // sprites load as .webp with a .png fallback (tools/art/to_webp.py)
installWebp();
// [tutorial] coach = coach-mark state while the tutorial case runs (null otherwise); lastCoachId = step last announced.
let coach = null, lastCoachId = null;
let practice = null, lastPracticeId = null;   // [guide] W26-B practice-note state (null = not running)
// Case file screen (src/casefile.js): cfTab = section shown; cfReturn = selector focus goes back to on Back.
let cfTab = "people", cfReturn = null;
// [aide] "Review with MD" (src/aide.js): lines shown, where Back goes ("court" | "casefile"), focus target on Back.
let aideLines = [], aideBack = "court", aideReturn = null;
let aideOfferOn = false;   // [aide] MD's "Talk it through / Not now" prompt is showing (never in the tutorial case)

const app = document.getElementById("app");
const live = document.getElementById("live");   // persistent aria-live region (lives in index.html, never re-created)
let screen = "menu";      // menu | warning | play | record | end
let game = null;
let caseIdx = 0;
let line = "";            // dialogue text shown in the box (html); "" means "show the current statement"
let speaker = "";         // name on the name plate
let flash = "";           // "OBJECTION!" | "HOLD IT!" | ""
let presentMode = false;  // court record opened to present evidence
let helpOpen = false;     // How to play panel
let bannerOpen = false;   // first-witness tutorial banner
let bannerMore = false;   // banner expanded to show every tip
let leaveOpen = false;    // "Leave this case?" confirm dialog
let returnSel = null;      // selector of the control that opened the open dialog; focus goes back there on close
let pendingLive = "";     // text to announce after the next render
let typeNext = false;     // animate the next dialogue text
let manifest = { cases: {}, backgrounds: {}, judge: null, prosecutor: null, clerk: null };   // cast art; filled at runtime, empty = silhouettes
let poseEv = "idle";      // [poses] pose event (src/poses.js POSE_MAP): idle | press | present | correct | wrong | hint | breakdown | ...
let poseStmt = null;      // statement the pose is about (per-statement pose override); null = the statement on screen
let beatTimer = null;     // second beat of a Present (OBJECTION -> breakdown, Take that -> sweat)
let art = createArtState(); // optional v4 / outfit / full-body / juror art: listed in poses.json and preloaded; v3 until then
let shownExpr = "";        // [angles] frame url drawn by the last render (the crossfade starts from it)
const poseCount = {};      // [angles] repeats per pose event (src/poses.js poseFor n: alternate head angles)
let poseN = 0;             // [angles] repeat count of the current poseEv (0 = first time)
function setPoseEv(ev) { poseEv = ev; poseN = poseCount[ev] || 0; poseCount[ev] = poseN + 1; }
let cassBounce = false;   // one-shot bounce after Bark/Fetch/Eyes
let evManifest = {};      // evidence icons: {caseId: {evidenceId: path}}; empty = code-drawn fallback icons
let introOn = false;      // the case intro is in the dialogue box; the first Next then shows statement 1 in full
let hold = null;          // {witness} while the explain text waits for Continue (game state is already advanced)
// [introflow] intro = comic intro state (src/introflow.js) while screen === "intro"; introFresh = animate the panel just shown.
let intro = null, introFresh = false;
let evDetail = null;   // [touch] evidence id whose detail sheet is open (Court Record tap / long-press)

// --- [scene] optional "Investigate the scene" step before the trial (logic + HTML in src/scene.js) ---
// The game is created when the scene opens, so evidence found there is already in game.unlocked when the trial starts.
let sceneState = null;
// [coldopen] The optional scene walk: the game is created when it opens (like the scene) and "Go to the trial" / "Skip" start the trial
// with the same game. Visited stations live on game.coldOpen (saved in the resume snapshot, never in the save code). Back to the notice drops it.
let coldIdx = 0, coldFrom = "warning";
function coldShow(i) { const n = stationsOf(game.caseData).length; coldIdx = Math.max(0, Math.min(n - 1, i)); visitStation(game, stationsOf(game.caseData)[coldIdx].id); pendingLive = coldStationLive(game, coldIdx); returnSel = COLD_FOCUS; }
function handleColdClick(b) {   // true = handled
  if (b.hasAttribute("data-coldopen-start") && (screen === "warning" || screen === "intro") && hasColdOpen(cases[caseIdx])) {
    coldFrom = screen; game = makeGame(cases[caseIdx]); game.mode = playMode; startColdOpen(game); screen = "coldopen"; coldShow(0);
  } else if (screen !== "coldopen" || !game) return false;
  else if (b.hasAttribute("data-coldopen-next")) coldShow(coldIdx + 1);
  else if (b.hasAttribute("data-coldopen-prev")) coldShow(coldIdx - 1);
  else if (b.hasAttribute("data-coldopen-trial")) { intro = null; startTrial(); pendingLive = COLD_TRIAL_LIVE; }
  else if (b.hasAttribute("data-coldopen-back")) { game = null; screen = coldFrom; returnSel = "[data-coldopen-start]"; pendingLive = "Back to the notice."; }
  else return false;
  return true;
}
function startTrial() {   // shared by "I understand, begin the case" (game = null first) and the scene's "Go to trial"
  if (!game) game = makeGame(cases[caseIdx]);
  game.mode = playMode;   // [history] saved with the case by src/resume.js
  sceneState = null; hold = null; screen = "play"; bannerOpen = !isTutorialCase(game.caseData); resetGuide(); say("", para(game.caseData.intro)); introOn = true;   // [tutorial] coach marks replace the banner
  audio.setTension(tensionFor(game));   // fresh case: calm
}
function openScene() {
  game = makeGame(cases[caseIdx]); game.mode = playMode; sceneState = createScene(sceneFor(game.caseData.id)); screen = "scene";
  pendingLive = `Investigate the scene. ${sceneState.scene.title}. ${sceneState.message}`;
}
function handleSceneClick(b) {   // true = handled
  if (b.hasAttribute("data-scene-start")) openScene();
  else if (screen !== "scene" || !sceneState) return false;
  else if (b.dataset.sceneInspect) { const r = sceneInspect(sceneState, game, b.dataset.sceneInspect); pendingLive = r.text; if (coach) coachEvent(coach, sceneInspectEvent(r)); }
  else if (b.hasAttribute("data-scene-sniff")) { audio.event("cass"); pendingLive = "Cass: " + sceneSniff(sceneState).text; }
  else if (b.hasAttribute("data-scene-trial")) startTrial();
  else return false;
  return true;
}

// --- settings: text speed (src/textspeed.js), remembered in localStorage ('rd_textspeed') when available ---
let reducedMotion = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);   // [motion] let: the Motion setting / ?fast=1 may turn it on
let store; try { store = window.localStorage; } catch (e) { store = null; }
let textSpeed = loadSpeed(store);
const shownSpeed = () => effectiveSpeed(textSpeed, reducedMotion);
// Segmented Slow / Normal / Fast / Instant control (How to play dialog). Reduced motion forces Instant.
const speedControl = () => `<div class="speed" role="group" aria-labelledby="speed-label"><span class="speed-label" id="speed-label">Text speed${reducedMotion ? " (Instant: reduced motion)" : ""}</span><div class="speed-opts">${SPEEDS.map(s =>
  `<button data-textspeed="${s}" aria-pressed="${shownSpeed() === s}" ${reducedMotion ? "disabled" : ""}>${SPEED_LABELS[s]}</button>`).join("")}</div></div>`;

// Reading options (src/textsize.js): text size + wider line spacing, set on <html> (also applied by the inline script in index.html).
let textSize = loadSize(store), wideSpacing = loadSpacing(store);
let ageOk = loadAgeOk(store), detailLevel = loadLevel(store), topicsOff = loadTopicsOff(store);   // [detail] local only
applyReading(document.documentElement, textSize, wideSpacing);
const voice = createVoice({ storage: store, getSpeed: () => shownSpeed() });   // [voice]
let voiceParts = [];   // [voice] lines to speak after the next render ([] = cancel any speech, unless the screen reads itself)
let autoKey = "";      // [voice] screen content already read automatically (intro panel, scene message, MD review)
const readingControl = () => `<div class="speed reading" role="group" aria-labelledby="size-label"><span class="speed-label" id="size-label">Text size</span><div class="speed-opts">${SIZES.map(s =>
  `<button data-textsize="${s}" aria-pressed="${textSize === s}">${SIZE_LABELS[s]}</button>`).join("")}</div>
  <div class="speed-opts"><button data-linespacing aria-pressed="${wideSpacing}">Wider line spacing: ${wideSpacing ? "On" : "Off"}</button></div>
  <div class="speed-opts">${steadyButtonHtml(steadyNow())}</div>
  ${voice.supported ? `<div class="speed-opts"><button data-readaloud aria-pressed="${voice.enabled()}">Read aloud automatically: ${voice.enabled() ? "On" : "Off"}</button></div><p class="note say-note">Each character has their own voice. Tap the speaker on any text box to hear it, whether this is on or off. Every case has recorded voices, including hints, MD's reviews and the ending. Anything not recorded uses your device's voice.</p>` : ""}</div>`;

// --- sound (procedural WebAudio, off by default, remembered in localStorage) ---
const audio = createAudio({ storage: store });
const soundButton = () => `<button data-sound aria-pressed="${audio.on}">Sound: ${audio.on ? "On" : "Off"}</button>`;
// [sound] W25-A: volume + captions controls, cue captions (on screen, and a polite live region), court-only gate.
const soundExtras = () => `<button data-volume aria-label="${volumeLabel(audio.volume)}. Tap to change.">${volumeLabel(audio.volume)}</button><button data-sound-captions aria-pressed="${audio.captions}">Sound captions: ${audio.captions ? "On" : "Off"}</button>`;
const syncCourt = () => audio.setCourt(courtSoundOk({ screen, caseData: game ? game.caseData : null }));   // [sound] W25-A
{ // [sound] W25-A caption chip + its own polite live region (separate from #live so cues never replace a status line)
  const chip = document.createElement("div"); chip.className = "sound-cap"; chip.setAttribute("aria-hidden", "true"); chip.hidden = true;
  const sr = document.createElement("div"); sr.className = "sr-only"; sr.setAttribute("role", "status"); sr.setAttribute("aria-live", "polite");
  document.body.append(chip, sr); let capT = 0;
  audio.setOnCue(text => { chip.textContent = text; chip.hidden = false; sr.textContent = ""; const said = srCueText(audio.captions, text); /* [bugfix] W28-A */ if (said) setTimeout(() => { sr.textContent = said; }, 30); clearTimeout(capT); capT = setTimeout(() => { chip.hidden = true; }, 1400); });
}
const motion = createMotion({ app, audio, storage: store, prefersReduced: reducedMotion, search: location.search }); reducedMotion = motion.reduced;   // [motion]
const reactions = createReactions({ app, audio, isReduced: () => motion.reduced });   // [react]
let rxCue = "", rxCard = "";   // [react] reaction for the next render (src/reactions.js reactionCue) + the presented evidence icon
// [react] Per-witness voice: the witness on the stand (or a named speaker) gets a stable pitch.
const rxPitch = () => { const w = game && game.caseData.witnesses ? (hold ? hold.witness : currentWitness(game)) : null; return witnessPitch(voiceKey(game ? game.caseData.id : "", w, speaker)); };

// --- progress memory: best result per case (src/progress.js), shown as menu badges ---
let progress = loadProgress(store);
let steadyOn = loadSteady(store), steadyTags = loadSteadyTags(store);   // [steady] rd_steady + "Solved (Steady)" tags
const makeGame = c => setSteady(createGame(c), steadyOn);
const steadyNow = () => game ? !!game.steady : steadyOn;
let resetArmed = false;   // "Reset progress" needs a second tap
// [history] play mode for the case on screen ("review" | "free"; null = not chosen yet / fiction), remembered per case.
let modes = loadModes(store), playMode = null;
let sceneFirst = false;   // [history] chooser toggle: open the optional scene before the trial
let srcOpen = false;      // [history] Case review: the statement's source line expanded
let wrhStep = 0;          // [history] What really happened stepper: newest revealed comic step
const lvl = () => effectiveLevel(game ? game.caseData : cases[caseIdx], detailLevel);   // [child-cap] every in-play variant pick goes through this
const modeNow = () => effectiveMode(game ? game.caseData : cases[caseIdx], playMode);   // null for fiction
const reviewing = () => modeNow() === "review";
const needsMode = () => isHistorical(cases[caseIdx]) && !playMode;
let introSeen = loadIntroSeen(store);   // [introflow] {caseId: true}: replays offer "Skip intro" first
// [roles] roleChoose: the notice / mission page shows the role cards (caseIdx = the group's entry case until a role is picked).
let roleChoose = false, lastRoles = loadLastRoles(store);
const roleEntry = i => { const k = introSource(cases, i, hasIntroComic); return k >= 0 ? k : groupLead(cases, i); };
const roleChooser = () => roleChooserHtml(cases, caseIdx, lastRoles[roleGroupOf(cases[caseIdx])] || null);
const lastRoleSel = () => { const id = lastRoles[roleGroupOf(cases[caseIdx])], k = cases.findIndex(x => x.id === id && roleGroupOf(x) === roleGroupOf(cases[caseIdx])); return k >= 0 ? `[data-role="${k}"]` : "[data-role]"; };   // focus: the role played last
// [roles] A picked role whose own intro differs from the shared one: its mission page offers that intro (secondary).
const roleOwnIntro = () => { const c = cases[caseIdx]; return hasRoles(c) && !roleChoose && hasIntroComic(c) && !sameIntro(c, cases[roleEntry(caseIdx)]); };
const roleBack = () => (hasRoles(cases[caseIdx]) && !roleChoose
  ? (screen === "intro" && intro && !intro.replay && roleOwnIntro() ? btn("data-role-intro", "Watch this role's intro") : "") + btn("data-role-back", "Back to roles") : "");
// [detail] live-region text for the notice screen: title, then the summary (age, topics, opt-out hits)
function noticeLive(c) { return `Content notice for ${c.title}. ${noticeSummaryText(c, detailLevel, topicsOff, noticeWarnings(c))}`; }
function enterWarning(i) { roleChoose = hasRoles(cases[i]); if (roleChoose) i = roleEntry(i); enterCase(i); }
function enterCase(i) { caseIdx = i; warmCaseArt(); playMode = isHistorical(cases[i]) ? modes[cases[i].id] || null : null; sceneFirst = false; screen = "warning"; }
// [roles] A role card: save it as last played, then its own intro (if it differs from the one just shown), the mission page
// with Case review / Your way (historical, or a scene to offer), or straight into the trial.
function pickRole(k) {
  const shown = screen === "intro" && intro ? cases[caseIdx] : null, c = cases[k], g = roleGroupOf(c);
  roleChoose = false; enterCase(k);
  lastRoles = { ...lastRoles, [g]: c.id }; saveLastRole(store, g, c.id);
  if (hasIntroComic(c) && (!shown || !sameIntro(shown, c))) openIntro("mission");   // own intro: offered on the mission page, not forced
  else if (!isHistorical(c) && !sceneFor(c.id)) { intro = null; game = null; startTrial(); }
  else if (hasIntroComic(c)) openIntro("mission");
  else { intro = null; screen = "warning"; returnSel = isHistorical(c) ? '[data-mode="free"]' : "[data-accept]"; pendingLive = noticeLive(c); }
  pendingLive = `${roleLabelOf(c)}. ${pendingLive}`;
}
function backToRoles() {   // [roles] from a picked role's mission page / notice back to the role cards
  const from = caseIdx;
  roleChoose = true; enterCase(roleEntry(from));
  if (hasIntroComic(cases[caseIdx])) openIntro("mission"); else { intro = null; screen = "warning"; pendingLive = noticeLive(cases[caseIdx]); }
  returnSel = `[data-role="${from}"]`; pendingLive = `${CHOOSE_ROLE}. ${pendingLive}`;
}
function noteResult(caseId, result) {
  const next = recordResult(progress, caseId, result), tags = updateSteadyTags(steadyTags, progress, next, caseId, result, !!(game && game.steadyUsed));   // [steady]
  if (next[caseId] !== progress[caseId] || JSON.stringify(tags) !== JSON.stringify(steadyTags)) { progress = next; steadyTags = tags; saveProgress(store, progress, steadyTags); }
}
// --- [resume] save-and-resume of the case in progress (src/resume.js, key rd_resume_v1) ---
// Saved after every render that changed the engine state (statement, evidence, witness, Cass, hearts, scene),
// and on "Save and exit". Finishing a case clears it. If storage refuses, resumeOk turns false and the Menu
// sheet warns that leaving loses the case.
let resumeOk = !!store, lastSaved = "", discardArmed = false;   // one save per case (up to 5): src/resume.js
const devMode = [...new URLSearchParams(location.search).keys()].some(k => k !== "w" && k !== "fast");   // [motion] ?fast=1 still saves   // dev screenshot links never save
const savedCase = id => latestResume(store, cases, id);   // newest valid save, or the one for case id
function syncResume(force = false) {
  if (devMode || !game) return;
  if (isFinished(game)) { if (lastSaved !== "clear") { clearResume(store, game.caseData.id); lastSaved = "clear"; } return; }
  if (!isResumable(game) || !["play", "record", "casefile", "aide", "scene", "intro"].includes(screen)) return;
  const raw = JSON.stringify(currentSnapshot());
  if (!force && raw === lastSaved) return;
  resumeOk = saveResume(store, JSON.parse(raw));
  lastSaved = resumeOk ? raw : "";
}
// Engine + scene + screen state (pending Continue, first-case guide) for the snapshot.
const currentSnapshot = () => snapshotGame(game, sceneState, screen === "scene" ? "scene" : "play",
  { holdWitnessId: hold && hold.stmt ? hold.witness.id : null, holdStmtId: hold && hold.stmt ? hold.stmt.id : null, seen: [...seen], recordOpened, guideSolved });
function exitToMenu() {   // Save and exit: keep the case for Continue, then the main menu
  syncResume(true);
  const saved = !!game && isResumable(game) && resumeOk && !devMode;
  game = null; hold = null; sceneState = null; intro = null; screen = "menu"; line = ""; speaker = ""; leaveOpen = false; lastSaved = "";
  if (saved) returnSel = "[data-resume]";   // focus lands on Continue
  pendingLive = saved ? "Saved. Main menu. Continue your case from the top of the menu." : "Main menu"; audio.setTension(0);
}
function resumeCase(id) {
  const r = savedCase(id), back = r && restoreGame(r.snap, r.caseData);
  if (!back) { if (id) clearResume(store, id); pendingLive = "The saved case could not be loaded. Main menu."; return; }
  const summary = resumeSummary(r.snap, r.caseData), u = back.ui;
  caseIdx = r.idx; game = back.game; playMode = game.mode || null; hold = null; roleChoose = false;   // [roles] the saved role (by case id)   // [history] the saved play mode presentMode = false; bannerOpen = false; resetGuide();
  seen = new Set(u.seen); recordOpened = u.recordOpened; guideSolved = u.guideSolved || game.found.length > 0;
  if (back.place === "scene" && back.sceneState) { sceneState = back.sceneState; screen = "scene"; sceneState.message = "Welcome back. Your search is just as you left it."; pendingLive = `Resuming ${game.caseData.title}. ${summary}`; }
  else {
    sceneState = null; screen = "play"; say("", "", "", false);
    if (u.hold) {   // the player left before tapping Continue: show the explanation again
      const w = game.caseData.witnesses.find(x => x.id === u.hold.witnessId && x.statements.some(y => y.id === u.hold.stmtId)), st = w.statements.find(x => x.id === u.hold.stmtId);
      hold = { witness: w, stmt: st }; say(w.name, breakHtml(w, st), "", false);
    }
    pendingLive = `Resuming ${game.caseData.title}. ${summary}${hold ? " Tap Continue." : ""}`;
  }
  lastSaved = JSON.stringify(currentSnapshot());
  audio.setTension(tensionFor(game));
}
const exitButton = () => btn('data-exit aria-label="Save and exit to main menu"', "Save and exit");
// Small "Continue" button for a case row that has a save, else the row's normal button html (passed in).
const rowContinue = (c, normal) => savedCase(c.id) ? btn(`data-resume="${esc(c.id)}" aria-label="Continue saved case: ${esc(c.title)}"`, "Continue") : normal;
function resumeCardHtml() {
  const all = listResumes(store).map(sn => findResume(sn, cases)).filter(Boolean);   // [menu] W29-A the Continue shelf: every saved case (up to 5), newest first
  if (all.length) return shelfHtml(all, discardArmed, topicsOff);
  const r = savedCase();
  if (!r) return "";
  return `<section class="panel resume-card" aria-label="Saved case"><span class="tag">Saved case</span>
    <div class="row">${btn(`data-resume="${esc(r.snap.caseId)}" aria-describedby="resume-sub"`,`Continue: ${esc(titleWithRole(r.caseData)) /* [roles] names the role */}`, "primary")}
    ${btn("data-resume-discard", discardArmed ? "Tap again to discard" : "Discard saved case")}</div><p class="note resume-sub" id="resume-sub">${esc(resumeSummary(r.snap, r.caseData))}</p></section>`;
}

const resetButton = () => {
  const empty = !Object.keys(progress).length;
  return `<button data-reset-progress ${empty ? "disabled" : ""}>${empty ? "No progress saved" : resetArmed ? "Tap again to reset progress" : "Reset progress"}</button>`;
};

// --- Cass alert pose (src/pose.js): ~1.2 s after Bark/Fetch/Eyes, then back to goofy ---
let alertStatus = "unknown";   // "unknown" | "ok" | "failed" (a failed load is final for this page)
let cassAlertUntil = 0, cassAlertFresh = false, cassAlertTimer = null;
let cassPoseName = "alert";      // [poses] which Cass pose the overlay shows (src/poses.js CASS_POSES)
function triggerCassAlert(action) {
  if (cassPoseFor(action, { reducedMotion, status: alertStatus, hasAlert: !!PORTRAITS.cass.alert }) !== "alert") return;
  triggerCassPose(CASS_ACTION_POSE[action] || "alert");
}
function triggerCassPose(name) {   // also used by POSE_MAP events (proud on a breakdown, puppy eyes on a wrong answer)
  if (!name || name === "goofy" || cassPoseFor("bark", { reducedMotion, status: alertStatus, hasAlert: !!PORTRAITS.cass.alert }) !== "alert") return;
  cassPoseName = name;
  cassAlertUntil = Date.now() + ALERT_MS; cassAlertFresh = true;
  clearTimeout(cassAlertTimer);
  cassAlertTimer = setTimeout(() => { cassAlertUntil = 0; const f = app.querySelector(".cass-frame"); if (f) f.classList.remove("alerting"); }, ALERT_MS);
}
const cassAlertActive = () => alertStatus !== "failed" && Date.now() < cassAlertUntil;
// [poses] Cass frame config with the best loaded art (v4 when present, else the v3 renders in PORTRAITS).
const cassArt = () => { const p = PORTRAITS.cass; return { ...p, src: resolveCass("goofy", art), alert: p.alert && { ...p.alert, src: resolveCass(cassPoseName, art) } }; };
// Current pose (src/poses.js): event + statement override.
const curPose = () => { const st = poseStmt || (game && !hold && game.phase === "testimony" ? currentStatement(game) : null); return heavyPressPose(poseFor(poseEv, st, poseN), pressRun.n - 1, art, st); };   // [present] W32-A heavy press face (only if the frame is loaded)
// [present] W32-A: the banner only in court (never a child-victim case); its words are announced once per banner.
let bannerSeen = "";
const pressRun = { key: "", n: 0 };   // presses in a row on the same statement (heavy press = the third)
const bnr = () => bannerFlash(flash, { screen, caseData: game ? game.caseData : null });
let presentPrev = null;
const curFrame = () => resolvePose(curPose(), art);   // [angles] court face url (angle + expression, with fallbacks)
// Field outfit for the case (and scene) on screen; court screens never use it.
const fieldOutfitNow = () => outfitFor("field", game ? game.caseData : cases[caseIdx], sceneState ? sceneState.scene : null);
// Jeri on a flow screen: full-body pose when that art loaded, else the face stack. context: "court" | "field".
let remark = null;   // [angles] field-screen mouth flap queued by jeriFlow for the next render
const jeriFlow = (ev, context = "field") => {
  const o = context === "field" ? fieldOutfitNow() : null, b = resolveBody(POSE_MAP[ev].body, art, o);
  if (b) return bodyFrameHtml(b);
  const f = fieldFrames(ev, art, o), urls = { [f.url]: f.url };   // [angles] the event's head angle + face through the outfit chain
  for (const t of f.talk) urls[t] = t;
  if (ev !== "idle" && f.talk.length) remark = { frames: f.talk, url: f.url };   // [angles] a short remark flap when the screen opens
  return expressionStackHtml("wanjeri", f.url, "sprite", urls);
};

// --- guided tutorial for the first case (src/guide.js) ---
let seen = new Set();        // statement indexes of the first witness the player has read
let recordOpened = false, guideSolved = false;
function resetGuide() { seen = new Set(); recordOpened = false; guideSolved = false; }
// The guided banner and the "Play first" card belong to the case flagged guided: true (Borden), not to a position.
const guidedIdx = () => { const k = cases.findIndex(c => c.guided === true); return k < 0 ? 0 : k; };
const isGuided = c => cases.indexOf(c) === guidedIdx();
const firstWitnessTotal = () => game.caseData.witnesses[0].statements.length;

const para = lines => lines.map(esc).join("<br>");
const btn = (attrs, label, cls = "") => `<button ${attrs} ${cls ? `class="${cls}"` : ""}>${label}</button>`;

// Menu: one hero banner (both portraits, uncropped), then cases grouped by track so the badge shows once per
// section. The first case is the big "Play first" card; the rest are compact list rows.
let menuSel = loadFilter(store);   // [menufilter] {f, t}, remembered in localStorage
function menu() {
  const visible = new Set(filterEntries(cases, progress, menuSel, isTutorialCase, topicsOff));   // [menufilter]
  const allAvoided = menuSel.t && visible.size === 0 && filterEntries(cases, progress, { ...menuSel, t: false }, isTutorialCase).length > 0;   // [menufilter] Hide topics would empty the list
  const heroOn = visible.has(guidedIdx()) && !hasRoles(cases[guidedIdx()]);   // [menufilter] the "Play first" card is on screen: no Suggested next
  const resumeHtml = resumeCardHtml();   // [resume] Continue is the primary action when a case is saved
  const groups = [];
  const ti = cases.findIndex(isTutorialCase), tutDone = tutorialDone(progress);   // [tutorial] shown first, above the tracks
  cases.forEach((c, i) => {
    if (i === ti || groupLead(cases, i) !== i || !visible.has(i)) return;   // [roles] a role group shows once, as its first member
    const t = trackLabel(c);
    let g = groups.find(x => x.t === t);
    if (!g) groups.push(g = { t, items: [] });
    g.items.push([c, i]);
  });
  const ORDER = ["Historical", "Modern", "Fiction"];
  groups.sort((a, b) => ORDER.indexOf(a.t) - ORDER.indexOf(b.t));
  const card = ([c, i]) => hasRoles(c)   // [roles] one card for the group: best result across roles, roles played, role labels
    ? `<section class="case-row role-group" aria-label="${esc(c.title)}: ${esc(CHOOSE_ROLE)}"><div class="case-text"><h3>${esc(c.title)} ${menuAgeTagHtml(c)}${draftBadgeHtml(c)} ${progressBadgeHtml(groupProgress(progress, cases, i).best, false, roleMembers(cases, i).every(k => resultFrameOf(cases[k])))}</h3><div class="sub">${esc(groupSubtitle(cases, i))}</div>${topicsLineHtml(c)}${optOutLineHtml(c, topicsOff)}${rolesLineHtml(cases, i)}${sessionHtml(sessionLineFor(cases, i)) /* [onboard] */}${rolesPlayedHtml(progress, cases, i)}</div>
        ${btn(`data-start="${i}" aria-label="${esc(CHOOSE_ROLE_BUTTON)}: ${esc(c.title)}"`, CHOOSE_ROLE_BUTTON)}</section>`
    : i === guidedIdx()
    ? `<section class="panel featured" aria-label="${esc(c.title)}"><span class="tag play-first">${ti >= 0 && !tutDone ? "First real case" : "Play first"}</span>
        <h2>${esc(c.title)} ${menuAgeTagHtml(c)}${draftBadgeHtml(c)} ${progressBadgeHtml(progress[c.id], steadyTags[c.id], !!resultFrameOf(c))}</h2><div class="sub">${esc(c.subtitle)}</div>${topicsLineHtml(c)}${optOutLineHtml(c, topicsOff)}${sessionHtml(sessionLine(c)) /* [onboard] */}
        <div class="row">${rowContinue(c, btn(`data-start="${i}" aria-label="Begin case: ${esc(c.title)}"`, "Begin case", resumeHtml ? "" : (ti < 0 || tutDone ? "primary" : "")))}</div></section>`
    : `<section class="case-row" aria-label="${esc(c.title)}"><div class="case-text"><h3>${esc(c.title)} ${menuAgeTagHtml(c)}${draftBadgeHtml(c)} ${progressBadgeHtml(progress[c.id], steadyTags[c.id], !!resultFrameOf(c))}</h3><div class="sub">${esc(c.subtitle)}</div>${topicsLineHtml(c)}${optOutLineHtml(c, topicsOff)}${sessionHtml(sessionLine(c)) /* [onboard] */}</div>
        ${rowContinue(c, btn(`data-start="${i}" aria-label="Begin case: ${esc(c.title)}"`, "Begin"))}</section>`;
  app.innerHTML = `<div class="screen menu">
    <header class="hero">${heroPortraitHtml("wanjeri", resolveExpression("neutral", art, outfitFor("field")))}
      <div class="titles"><h1>Reasonable Doubt</h1><div class="note">The Jeri &amp; Cass Files</div><div class="note count">${menuCount(cases) /* [roles] */} cases, scroll for all</div></div>${heroPortraitHtml("cass")}</header>
    <div class="scroll">${resumeHtml}${toolsHtml() /* [menu] W29-A */}${ti >= 0 ? tutorialCardHtml(cases[ti], ti, tutDone, progressBadgeHtml(progress[cases[ti].id], steadyTags[cases[ti].id]), !!resumeHtml) : ""}${heroOn ? "" : suggestedHtml(cases, suggestNext(cases, progress, menuSel, isTutorialCase, -1, topicsOff))}${chipsHtml(menuSel, visible.size, allAvoided, countInfo(cases, progress, menuSel, isTutorialCase, topicsOff))}${groups.map(g => `<div class="track" role="group" aria-label="${esc(g.t)}"><h2 class="track-head"><span class="tag">${esc(g.t)}</span></h2>${g.items.map(card).join("")}</div>`).join("")}</div>
    <footer>${[...new Set(cases.map(trackNotice))].map(n => `<p class="notice">${esc(n)}</p>`).join("")}<div class="row">${btn("data-help", "? How to play")}${btn("data-textdlg", "Aa Text size and speed")}${btn("data-content", "Content and settings")}${btn("data-savecode", "Save or load progress") /* [savecode] */}${soundButton()}${soundExtras() /* [sound] W25-A */}${motion.buttonHtml() /* [motion] */}</div></footer><div class="menu-fade" aria-hidden="true"></div></div>`;
}

// Portrait column for the flow screens (warning, verdict, end): a speaking face beside the card.
const flowArt = html => `<div class="flow-art" aria-hidden="true">${html}</div>`;
const judgeFrame = () => manifest.judge ? `<span class="frame judge"><img src="${esc(manifest.judge)}" alt="" style="object-position:50% 0%" onerror="this.parentNode.remove()"></span>` : expressionStackHtml("wanjeri", "neutral", "sprite");

// [introflow] Begin buttons for a fiction case (Begin, scene offer, back): on the intro's mission page, or on the notice when a
// case has no intro. Historical cases start from the mode cards instead (src/history.js modeChooserHtml).
const beginFooter = c => `${btn("data-accept", "I understand, begin the case", "primary")}${coldOfferHtml(c) /* [coldopen] */}${sceneOfferHtml(c) /* [scene] */}${roleBack() /* [roles] */}${btn("data-menu", "Back to menu")}`;
// Content notice footer with an intro: first time "continue" opens it; once seen, skipping it is the primary action.
const noticeIntroFooter = c => introSeen[c.id]
  ? `${btn("data-intro-skip-notice", "I understand, skip the intro", "primary")}${btn("data-intro-start", "Watch the intro")}${btn("data-menu", "Back to menu")}`
  : `${btn(`data-intro-start aria-label="I understand, continue to the introduction"`, "Continue", "primary")}${btn("data-menu", "Back to menu")}`;
function warningScreen() {
  const c = cases[caseIdx], withIntro = hasIntroComic(c);
  const w = noticeWarnings(c).map(x => pickVariant(x, effectiveLevel(c, detailLevel)));   // [detail] wording follows the detail level
  const sum = noticeSummaryHtml(c, detailLevel, topicsOff, noticeWarnings(c));   // [detail] summary sits above the buttons
  if (isHistorical(c)) {   // [history] framing, a short content line + "Read notice", then the two mode cards (each starts the case)
    app.innerHTML = `<div class="screen flow notice-hist"><header><h1>Content notice</h1></header>
    <div class="flow-body">${flowArt(jeriFlow("idle"))}<div class="flow-main">
    <div class="scrollwrap"><div class="scroll"><section class="panel notice-panel"><h2>${esc(c.title)} ${draftBadgeHtml(c)}</h2>${sum}${framingHtml(c)}
    ${minAgeOf(c)   // mature case (minAge): the whole list up front, nothing collapsed
      ? `<div class="cw-mature"><p class="cw-lead"><strong>Content (${minAgeOf(c)}+)</strong></p><p class="notice">${esc(trackNotice(c))}</p><ul>${w.map(x => `<li>${esc(x)}</li>`).join("")}</ul>${isDraft(c) ? `<p class="draft-banner">${esc(draftBanner(c))}</p>` : ""}</div>`   /* order: age lead, real-events line, list, then the draft banner (kept below the fold-critical lines) */
      : `<p class="cw-short"><strong>Content:</strong> ${esc(w[0])}</p>
    <details class="notice-more"><summary>Read notice${w.length > 1 ? ` (${w.length} items)` : ""}</summary>${isDraft(c) ? `<p class="draft-banner">${esc(draftBanner(c))}</p>` : ""}<ul>${w.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p class="notice">${esc(trackNotice(c))}</p></details>`}</section></div></div>
    ${withIntro ? "" : roleChoose ? roleChooser() /* [roles] */ : modeChooserHtml(c, playMode, { scene: !!sceneFor(c.id), sceneFirst }) /* [introflow] with an intro: on its mission page */}
    <footer class="row">${withIntro ? noticeIntroFooter(c) : roleBack() + btn("data-menu", "Back to menu")}</footer></div></div></div>`;
    return;
  }
  // "flow" screens: the action buttons sit directly under the card; only a long card scrolls inside its own box.
  app.innerHTML = `<div class="screen flow"><header><h1>Content notice</h1></header>
    <div class="flow-body">${flowArt(jeriFlow("idle"))}<div class="flow-main">
    <div class="scrollwrap"><div class="scroll"><section class="panel notice-panel"><h2>${esc(c.title)}</h2>${sum}${isDraft(c) ? `<p class="draft-banner">${esc(draftBanner(c))}</p>` : ""}
    ${framingHtml(c) /* [history] */}<ul>${w.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p class="notice">${esc(trackNotice(c))}</p></section></div></div>
    ${!withIntro && roleChoose ? roleChooser() : "" /* [roles] */}
    <footer class="row">${withIntro ? noticeIntroFooter(c) : roleChoose ? btn("data-menu", "Back to menu") : beginFooter(c)}</footer></div></div></div>`;
}

// --- [introflow] the comic intro screen (src/introflow.js) ---
const introCase = () => (intro && intro.replay && game ? game.caseData : roleChoose ? withRoleMission(cases, caseIdx) /* [roles] */ : cases[caseIdx]);
const charsFor = c => ({ jeriSrc: resolveExpression("neutral", art, outfitFor("field", c)), cassSrc: resolveCass("goofy", art) });
function noteIntroSeen(c) { if (!introSeen[c.id]) { introSeen = { ...introSeen, [c.id]: true }; if (!devMode) markIntroSeen(store, c.id); } }
function openIntro(at = "start", replay = false) {
  intro = createIntro(replay && game ? game.caseData : cases[caseIdx], introLayout(innerWidth, innerHeight), { replay, reduced: reducedMotion, at });
  screen = "intro"; introFresh = !atMission(intro); introDrawn = "";
  if (atMission(intro)) { noteIntroSeen(introCase()); returnSel = missionFocus(); }
  pendingLive = pageAnnouncement(introCase(), intro);
}
const missionFocus = () => (intro && intro.replay ? "[data-intro-close]" : roleChoose ? lastRoleSel() : isHistorical(introCase()) ? '[data-mode="free"]' : "[data-accept]");
function closeIntro() { intro = null; screen = "casefile"; returnSel = "[data-intro-replay]"; pendingLive = "Back to the case file"; }
let introDrawn = "";   // page last drawn: the page-turn plays only when it changes (not when art arrives or a toggle redraws)
let missionOpened = false;   // [mobile] the mission page was just drawn: render() scrolls its mode / role cards into view once
function introScreen() {
  const c = introCase(), key = `${c.id}:${intro.replay}:${intro.page}`;
  app.innerHTML = introScreenHtml(c, intro, { resolveArt: artResolver(c, { manifest, evManifest, ...charsFor(c) }), turn: key !== introDrawn,
    missionHtml: intro.replay ? "" : roleChoose ? roleChooser() /* [roles] role cards first */ : modeChooserHtml(c, playMode, { scene: !!sceneFor(c.id), sceneFirst }),   // [history] mode cards start the case
    missionFooter: intro.replay ? btn("data-intro-close", "Back to the case file", "primary") : roleChoose ? btn("data-menu", "Back to menu") : isHistorical(c) ? roleBack() + btn("data-menu", "Back to menu") : beginFooter(c),
    headerHtml: intro.replay ? exitButton() : "" });   // [resume] Save and exit beside Skip on a replay (resume lands on the court)
  if (key !== introDrawn && atMission(intro)) missionOpened = true;
  introDrawn = key;
}
// Captions type in quickly (off under reduced motion / Instant text); a tap or Enter finishes the caption.
let capTimer = null, capEl = null, capText = "";
function finishCaption() {
  if (capTimer) { clearInterval(capTimer); capTimer = null; }
  if (capEl) { capEl.textContent = capText; capEl.classList.remove("typing"); capEl = null; }
}
function freshPanel() {
  const f = app.querySelectorAll(".intro-page .cpanel")[intro.shown - 1];
  if (!f || reducedMotion) return;
  f.classList.remove("fresh"); void f.offsetWidth; f.classList.add("fresh");
  const el = f.querySelector(".caption");
  if (!el || shownSpeed() === "instant") return;
  finishCaption(); capEl = el; capText = el.textContent; el.textContent = ""; el.classList.add("typing");
  let k = 0;
  capTimer = setInterval(() => { k += 4; if (capEl) capEl.textContent = capText.slice(0, k); if (k >= capText.length) finishCaption(); }, 16);
}
function introAdvance() {
  finishCaption();
  const c = introCase(), r = introNext(intro);
  if (r === "reveal") {   // in place: no redraw, so the panels already shown keep their motion
    const pg = app.querySelector(".intro-page"), nb = app.querySelector("[data-intro-next]");
    if (pg) pg.dataset.shown = String(intro.shown);
    if (nb) nb.innerHTML = `${esc(nextLabel(intro))} &#9654;`;
    freshPanel(); announce(panelAnnouncement(revealedPanel(c, intro)));
    autoScreenSpeech();   // [voice] read the panel just revealed
    return;
  }
  if (r !== "page") return;
  introFresh = true; pendingLive = pageAnnouncement(c, intro);
  if (atMission(intro)) { noteIntroSeen(c); returnSel = missionFocus(); }
  render(app.querySelector("[data-intro-next]"));
}
function introSkipNow() {
  finishCaption();
  if (intro.replay) { closeIntro(); return; }
  introSkip(intro); noteIntroSeen(introCase()); introFresh = false; returnSel = missionFocus();
  pendingLive = pageAnnouncement(introCase(), intro);
}
// The page size class changed (rotate, resize): rebuild the pages and stay on the same panel.
window.addEventListener("resize", () => {
  if (screen !== "intro" || !intro) return;
  const L = introLayout(innerWidth, innerHeight);
  if (L.name === intro.layout.name) return;
  finishCaption(); relayoutIntro(intro, introCase(), L); introFresh = false;
  render(app.contains(document.activeElement) ? document.activeElement : null);
});

function recordScreen() {
  const g = game, s = currentStatement(g);
  app.innerHTML = `<div class="screen flow"><header><h1>Court Record</h1>
    <p class="note">${presentMode ? `Choose evidence to present against this statement: &ldquo;${esc(pickVariant(s.text, lvl()))}&rdquo;` : "Evidence collected so far."}</p></header>
    <div class="scroll">${courtRecord(g).map(e => `<section class="panel ev-item" data-ev="${esc(e.id)}"><button class="ev-zoom" data-evd="${esc(e.id)}" aria-label="Details: ${esc(e.name)}">${evidenceIconHtml(evManifest, g.caseData.id, e)}</button><div class="ev-body"><div class="who" ${presentMode ? 'aria-hidden="true"' : ""}>${esc(e.name)}</div><div>${esc(e.desc)}</div>
      ${presentMode ? `<div class="row">${btn(`data-present="${esc(e.id)}" aria-label="Present ${esc(e.name)}"`, "Present")}</div>` : ""}</div></section>`).join("")}</div>
    <footer class="row">${btn("data-close-record", "Back to the court", "primary")}${exitButton()}</footer></div>`;
}

// One dialogue box: it shows the statement itself unless a reply (intro, press, Cass, judge) replaced it.
const dramTag = s => s.dramatization ? ` <span class="dram" title="Invented wording based on the sources">dramatized</span>` : "";
// Replies (intro, Cass, prosecutor) keep a compact "Statement N of M" line above them, so the statement never
// disappears; press replies already quote it. withNudge: show the "Tap Next" nudge (tutorial banner closed).
function dialogueBox(withNudge = false) {
  const g = game, w = hold ? hold.witness : currentWitness(g), s = hold ? { text: "" } : currentStatement(g);
  if (hold) return `<div class="dialogue explain has-plate"><div class="plate">${reviewing() ? WHAT_WE_KNOW : "Why that works"}</div><div class="text">${line}</div></div>`;
  const showing = line === "";
  const plate = showing ? `${reviewing() ? FROM_RECORD + ": " : ""}${w.name}${w.secondLook ? ", second look" : ""} (statement ${g.stmtIdx + 1} of ${w.statements.length})` : speaker;
  const srcText = showing && reviewing() && (s.source || s.sources) ? [].concat(s.source || s.sources).join("; ") : "";   // [history] Case review: source behind a toggle
  const src = srcText ? `<div class="rec-src${srcOpen ? " open" : ""}"><button data-src-toggle aria-expanded="${srcOpen}">${srcOpen ? "Hide source" : "Source"}</button><span class="rec-src-text">${esc(srcText)}</span></div>` : "";
  const stmt = !showing && !line.includes('class="quote"') ? statementLineHtml(g.stmtIdx, w.statements.length, pickVariant(s.text, lvl())).replace('class="stmt-line"', introOn ? 'class="stmt-line full"' : 'class="stmt-line"') : "";   // under the intro the new statement is shown unclamped
  const nudge = withNudge && g.witnessIdx === 0 ? nudgeText(seen.size, w.statements.length) : "";
  return `<div class="dialogue ${plate ? "has-plate" : ""}"${introOn ? " data-intro" : ""}>${plate ? `<div class="plate">${esc(plate)}</div>` : ""}${stmt}${nudge ? `<div class="nudge">${esc(nudge)}</div>` : ""}<div class="text">${showing ? `&ldquo;${esc(pickVariant(s.text, lvl()))}&rdquo;${dramTag(s)}` : line}</div>${src}${showing && s.id ? pinButtonHtml(g, "s", s.id, "pin-stmt") : ""}</div>`;
}

// Tutorial card. The first case gets the guided steps (advancing as the player acts); every case shows its hints in full.
function bannerHtml() {
  const hints = game.caseData.tutorialHints;
  const shown = bannerMore ? hints : hints.slice(0, 1);
  let guide = "";
  if (isGuided(game.caseData)) {
    const st = guideStep({ seen: seen.size, total: firstWitnessTotal(), record: recordOpened, solved: guideSolved });
    if (st < GUIDE_STEPS.length) guide = `<p class="guide-step"><strong>Step ${st + 1} of ${GUIDE_STEPS.length}:</strong> ${esc(guideText(st, seen.size, firstWitnessTotal()))}</p>`;
  }
  return `<div class="banner${bannerMore ? " open" : ""}" role="region" aria-label="Tutorial"><div class="banner-head"><h2>How this works</h2>
    <div class="row">${btn("data-banner-close", "Got it")}${btn(`data-banner-more aria-expanded="${bannerMore}"`, bannerMore ? "Less" : "More tips")}</div></div>
    ${guide}<ul>${shown.map(h => `<li>${esc(h)}</li>`).join("")}</ul></div>`;
}

// Stage with named slots: caption (witness plate), witness (large bust), player (Jeri), companion (Cass).
function stageHtml() {
  const g = game, w = hold ? hold.witness : currentWitness(g);
  const cast = stageCastFor(speaker, line, manifest);
  const who = cast ? { name: cast === "judge" ? "Judge" : "Prosecutor", role: cast === "judge" ? "Presiding" : "For " + prosecutionName(game.caseData), art: castArt(manifest, cast) }
    : { name: w.name, role: w.role, art: witnessArt(manifest, g.caseData.id, w.id) };
  const bg = backgroundArt(manifest, g.caseData);
  const bust = witnessBustHtml(who.art, who.name, who.role);   // [present] W32-A: portrait, else the code-drawn placeholder card
  const shout = bnr();
  const label = esc(plateLabel(who.name, who.role));
  return `<section class="${stageClasses(bg)}" aria-label="Courtroom" ${stageBgStyle(bg)}>
      ${shout ? `<div class="flash ${shout === "OBJECTION!" ? "obj" : "hold"}" aria-hidden="true">${shout}</div>` : ""}
      <div class="slot caption witness-card" title="${label}" aria-label="${label}"><span class="name">${esc(who.name)}</span><span class="role">${esc(who.role)}</span></div>
      ${jurorHtml(resolveJuror(art, curPose().juror)) /* [poses] background juror, '' without art */}
      <div class="slot witness">${bust}</div>
      <div class="slot player" style="animation-delay:${bobDelay(Date.now())}">${playerStackHtml()}</div>
      <div class="slot companion${cassBounce ? " bounce" : ""}">${cassFrameHtml(cassArt(), { alert: cassAlertActive(), on: cassAlertActive() && !cassAlertFresh, ready: alertStatus === "ok" })}</div>
      ${aideOfferOn && !hold && g.phase === "testimony" ? aideOfferHtml() /* [aide] compact strip overlaid on the stage, so the statement keeps its room */ : ""}</section>`;
}

// [angles] Jeri on the court stage: one stacked <img> per distinct angle/expression frame (preloaded, so swaps never flicker).
function playerStackHtml() {
  const urls = reachableFrames(art, { stmts: game ? game.caseData.witnesses.flatMap(w => w.statements || []) : [] });   // bounded: no ~96-image stack on phones
  if (!urls[shownExpr]) shownExpr = curFrame();
  urls[shownExpr] = shownExpr;
  return expressionStackHtml("wanjeri", shownExpr, "sprite", urls);
}
// [angles] A frame the stack does not hold yet (rare: a late override) is added on demand, hidden, next to the others.
function ensureFrame(url, scope = ".player") {
  const stack = app.querySelector(`${scope} .stack`);
  if (!stack || !url || [...stack.querySelectorAll(".expr")].some(i => i.dataset.expr === url)) return;
  const first = stack.querySelector(".expr"); if (!first) return;
  const im = first.cloneNode(false); im.classList.remove("on"); im.dataset.expr = url; im.alt = ""; im.setAttribute("aria-hidden", "true"); im.src = url;
  stack.appendChild(im);
}
// [angles] Show one frame of the stack (mouth flaps, settle) without the snap animation.
function showFrame(url, scope = ".player") { ensureFrame(url, scope); app.querySelectorAll(`${scope} .expr`).forEach(i => i.classList.toggle("on", i.dataset.expr === url)); }
// Crossfade Jeri to the expression for the current mood (the previous one was drawn by this render).
// [poses] plus a short "pose snap" (CSS .snap, ~120 ms; none under reduced motion).
function swapExpression(first) {
  const next = curFrame();
  if (next === shownExpr) return;
  shownExpr = next;
  const flip = () => {
    ensureFrame(next);
    app.querySelectorAll(".player .expr").forEach(i => i.classList.toggle("on", i.dataset.expr === next));
    const f = app.querySelector(".player .frame");
    if (f && !first && !reducedMotion) { f.classList.remove("snap"); void f.offsetWidth; f.classList.add("snap"); }
  };
  if (first) flip(); else requestAnimationFrame(() => requestAnimationFrame(flip));
}
// [poses] Apply the current pose to the stage without a full redraw (the second Present beat, late-loading art).
function applyPose() {
  if (!game || screen !== "play" || !app.querySelector(".player")) return;
  swapExpression(false);
  const old = app.querySelector(".slot.juror"), html = jurorHtml(resolveJuror(art, curPose().juror));
  if (old) old.outerHTML = html; else if (html) { const w = app.querySelector(".slot.witness"); if (w) w.insertAdjacentHTML("beforebegin", html); }
  triggerCassPose(curPose().cass);
  if (cassAlertFresh) {
    cassAlertFresh = false;
    const f = app.querySelector(".cass-frame");
    if (f) { f.outerHTML = cassFrameHtml(cassArt(), { alert: true, on: false, ready: alertStatus === "ok" }); requestAnimationFrame(() => requestAnimationFrame(() => { const n = app.querySelector(".cass-frame"); if (n && cassAlertActive()) n.classList.add("alerting"); })); }
  }
}

function playScreen() {
  const g = game, w = hold ? hold.witness : currentWitness(g);
  const eyesDone = g.cass.eyes[w.id];
  const hints = g.caseData.tutorialHints;
  // A statement counts as read once it is shown in full (or quoted by a press reply), not while the intro covers it.
  if (!hold && g.witnessIdx === 0 && g.phase === "testimony" && !introOn && (line === "" || line.includes('class="quote"'))) seen.add(g.stmtIdx);
  const banner = bannerOpen && hints && hints.length && g.witnessIdx === 0;
  // Top bar: one named grid (title / hearts / controls). How to play lives in the Menu sheet.
  app.innerHTML = `<div class="screen court${hold ? " holding" : ""}${banner ? " has-banner tut" : ""}">
    <a class="skip" href="#controls" data-skip>Skip to controls</a>
    <header class="topbar"><div class="tb-title"><h1 class="case-title">${esc(g.caseData.title)}</h1>${reviewing() ? `<span class="review-tag" title="${REVIEW_HEADER}"><span class="sr-only">${REVIEW_HEADER}</span><span aria-hidden="true">Case review</span></span>` : ""}${isDraft(g.caseData) ? `<span class="draft-tag" title="${DRAFT_TIP}" aria-label="${DRAFT_TIP}">DRAFT</span>` : ""}</div>${(g.steady ? steadyHeartsHtml : heartsHtml)(g.caseData.maxPenalties, g.penalties)}
      <div class="tb-controls">${btn(`data-record aria-label="Court Record"`, "Record")}${btn("data-casefile", "Case file", "tb-casefile")}${btn(`data-leave aria-label="Menu: exit to main menu, how to play"`, "Menu")}${soundButton()}</div></header>
    ${stageHtml()}
    <div class="mid">${banner ? bannerHtml() : ""}
    ${dialogueBox(!banner && !(coach && !coach.off)) /* [tutorial] the coach note already counts */}</div>
    ${hold ? `<div class="controls" id="controls">${btn("data-continue", "Continue", "primary")}${canArgueEarly(g, modeNow()) ? btn("data-argue", ARGUE_EARLY_LABEL, "argue") : ""}</div>` : `<div class="controls" id="controls">
      <button data-step="-1" aria-keyshortcuts="ArrowLeft">&#9664; Prev</button>
      <button data-press class="primary" aria-keyshortcuts="P">Press</button>
      <button data-step="1" aria-keyshortcuts="ArrowRight">Next &#9654;</button>
      <button data-evid aria-keyshortcuts="E">Present</button></div>`}
    ${hold ? "" : `<div class="cass-row${canReview(g) ? " has-aide" : ""}${canHint(g) ? " has-hint" : ""}">
      <button data-bark aria-keyshortcuts="B" ${barksLeft(g) <= 0 ? "disabled" : ""}>Bark (${barksLeft(g)})</button>
      <button data-fetch aria-keyshortcuts="F" ${g.cass.uses.fetch <= 0 ? "disabled" : ""}>Fetch (${g.cass.uses.fetch})</button>
      <button data-eyes aria-keyshortcuts="Y" ${eyesDone ? "disabled" : ""}>Eyes (${eyesDone ? 0 : 1})</button>${canHint(g) ? hintButtonHtml(g, "hint-btn") : ""}${canReview(g) ? aideButtonHtml("aide-btn") : ""}</div>`}</div>`;
}

function verdictScreen() {
  const c = game.caseData;
  const ex = exposedContradictions(game);
  const locks = verdictLocks(c, modeNow(), performance(game));   // [history] review: real verdict only; Your way: win needs every contradiction
  // Each option with a one-line explanation (first sentence of its text), then a recap of what the player exposed.
  const recap = ex.length ? `<section class="panel verdict-recap"><h2>What you exposed</h2><ul>${ex.map(x =>
    `<li><strong>${esc(x.witness)}:</strong> &ldquo;${esc(x.text)}&rdquo; <span class="by">Broken by: ${esc(x.evidence)}</span></li>`).join("")}</ul></section>` : "";
  app.innerHTML = `<div class="screen flow verdict"><header><h1>Closing argument</h1><p class="note">${reviewing() ? esc(REVIEW_LOCK_NOTE) : earlyNote(game) ? esc(earlyNote(game)) : "The contradictions are exposed. What do you argue the verdict should be?"}</p></header>
    <div class="flow-body">${flowArt(judgeFrame())}<div class="flow-main"><div class="scrollwrap"><div class="scroll">${secondOfferHtml(game) + secondFailedHtml(game) /* [secondlook] optional, skippable; W44-A notice after the hearts ran out inside it */}<section class="panel verdict-card"><h2>Your verdict</h2>
    ${c.verdictOptions.map((o, k) => `<div class="opt${locks[o.id] ? " locked" : ""}">${btn(`data-verdict="${esc(o.id)}" aria-describedby="vopt-${k}"${locks[o.id] ? " disabled" : ""}`, esc(o.label), "wide")}${locks[o.id] ? `<p class="opt-lock">${esc(locks[o.id])}</p>` : ""}<p class="opt-note" id="vopt-${k}">${esc(shortOptionText(o.text))}</p></div>`).join("")}</section>${recap}</div></div><footer class="row">${exitButton() /* [resume] */}</footer></div></div></div>`;
}

function endScreen() {
  const g = game, c = g.caseData, won = g.phase === "won";
  const epi = Array.isArray(c.epilogue) ? c.epilogue : c.epilogue ? [c.epilogue] : [];
  const result = g.verdict ? finishedResult(c, modeNow(), g.verdict.result) : won ? "win" : "lose";   // [history] Case review -> "reviewed"
  noteResult(c.id, result);   // progress memory: keeps the best result reached for this case
  const rrec = replayRecord(g); if (rrec) { rrec.result = result; saveRecord(store, c.id, rrec); }   // [replay] neutral record line, local only
  const lw = !won && !g.verdict && g.caseData.witnesses ? g.caseData.witnesses[g.witnessIdx] : null;
  const lostAt = lw ? lw.name : "";
  const mh = !won && !g.verdict ? mistrialHint(g) : null;
  const tut = isTutorialCase(c) && !!g.verdict;   // [tutorial] closing explainer instead of "next case"
  const next = won && nextCaseIndex(cases, caseIdx) >= 0 && !tut;   // [roles] skips sibling roles
  const wrh = (won || g.verdict) && hasHistory(c);   // [history] What really happened comes after the player's own ending
  const played = playedLabel(modeNow());
  app.innerHTML = `<div class="screen flow end"><header><h1>${result === "reviewed" ? "Case reviewed" : won ? "Case complete" : (g.verdict ? "Verdict: " + esc(g.verdict.label) : "Mistrial")}</h1>
    <span class="tag result ${esc(result)}">${esc(result === "reviewed" ? "Reviewed: the real court's verdict" : resultLabel(result, c))}</span>${played ? `<span class="tag played">${esc(played)}</span>` : ""}</header>
    <div class="flow-body">${flowArt(jeriFlow(resultPose(result === "reviewed" ? "partial" : result)))}<div class="flow-main">
    <div class="scrollwrap"><div class="scroll"><section class="panel end-card ${esc(result)}">${g.verdict ? `<p>${esc(g.verdict.text)}</p>` : !won ? `<p>Too many failed objections. The jury has lost faith${lostAt ? ` while ${esc(lostAt)} was on the stand` : ""}.</p><p>Every case can be won: press each statement, check the Court Record, and use Cass's Bark when unsure. Retrying starts again from the last witness.</p>${mh ? `<p class="hint"><strong>${esc(mh)}</strong> (free hint)</p>` : ""}<p class="wrong">${esc(wentWrong(g))}</p>` : resultFrameOf(c) ? `<p>You exposed the contradictions; the real ${resultFrameOf(c) === "record" ? "record" : "verdict"} stands.</p>` : "<p>Reasonable doubt is established.</p>"}
    ${won || g.verdict ? recapHtml(g, topicsOff) + howWeKnowHtml(c, topicsOff) /* [howweknow] W51-B */ + sourceTrailHtml(g, topicsOff) /* [sources] W33-C */ : ""}${replayHtml(g, rrec) /* [replay] */}${won || g.verdict ? yourWayHtml(g, topicsOff) : "" /* [yourway] */}
    ${(won || g.verdict) && epi.length ? (wrh ? `<p class="epi">${esc(epi[0])}</p><p class="wrh-cta">The full story, from the real record, is in What really happened.</p>`   // [history] the comic carries the history
      : `<h2>What really happened</h2>${epi.map(p => `<p class="epi">${esc(p)}</p>`).join("")}`) : ""}${won || g.verdict ? notTriedHtml(g, cases, progress, topicsOff) : "" /* [onboard] W51-C after the epilogue */}</section>${endCardHtml(c) /* [endcard] */}</div></div>
    <footer class="row">${wrh ? btn("data-wrh", "What really happened", "primary") : ""}${won ? "" : btn("data-retry", "Retry from last witness", wrh ? "" : "primary")}${next ? btn("data-next", "Play next case", wrh ? "" : "primary") : ""}${tut && firstCaseIndex(cases) >= 0 ? btn("data-first-case", "Play your first case", won && !wrh ? "primary" : "") : ""}${tut ? btn("data-tutorial-paths", "Next: two ways to play", "") : ""}${btn("data-menu", "Back to menu", won && !next && !tut && !wrh ? "primary" : "")}</footer></div></div></div>`;
}

// [history] What really happened (src/history.js): after the player's ending, then back to the menu.
// Jeri (field outfit) and Cass for the comic; the screen is redrawn only when these urls change (not per preloaded image).
const comicChars = () => ({ jeriSrc: fieldFrames("idle", art, outfitFor("field", game.caseData)).url, cassSrc: resolveCass("goofy", art) });
const comicCharKey = () => { const k = comicChars(); return k.jeriSrc + "|" + k.cassSrc; };
let shownComicKey = "";
function historyScreen() {
  const g = game, c = g.caseData, played = playedLabel(modeNow());
  shownComicKey = comicCharKey();
  const steps = wrhSteps(c), more = steps > 0 && wrhStep < steps - 1;   // [history] Telltale-style: one panel per tap
  const next = g.phase === "won" && nextCaseIndex(cases, caseIdx) >= 0 && !isTutorialCase(c);   // [roles]
  app.innerHTML = `<div class="screen flow wrh"><header><h1 class="sr-only">What really happened</h1>${played ? `<span class="tag played">${esc(played)}</span>` : ""}</header>
    <div class="flow-body"><div class="flow-main"><div class="scrollwrap"><div class="scroll" tabindex="0" role="region" aria-label="What really happened">${whatHappenedHtml(c, g.verdict ? g.verdict.id : null,
      { manifest, evManifest, ...comicChars() }, steps ? wrhStep : undefined)}</div></div>
    <footer class="row">${more ? btn("data-wrh-next", `Next panel (${wrhStep + 1} of ${steps})`, "primary") + btn("data-wrh-all", "Show all") : next ? btn("data-next", "Play next case", "primary") + btn("data-menu", "Back to menu") : btn("data-menu", "Back to menu", "primary")}${btn("data-wrh-back", "Back to your ending", "quiet")}</footer></div></div></div>`;
}

function leaveDialog() {
  return `<div class="overlay" data-overlay><div class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="leave-title">
    <h2 id="leave-title">Menu</h2><p>${resumeOk ? "Your progress is saved as you play. Continue this case any time from the main menu." : "How to play, the case file, or exit to the main menu."}</p>
    <div class="row">${btn("data-leave-stay", "Stay in the case", "primary")}${btn("data-help", "? How to play")}${btn("data-textdlg", "Aa Text size and speed")}${btn("data-casefile", "Case file")}${steadyButtonHtml(steadyNow())}${motion.buttonHtml() /* [motion] */}${game && canReview(game) ? aideButtonHtml() : ""}${game && canArgueEarly(game, modeNow()) ? btn("data-argue", ARGUE_EARLY_LABEL) : ""}${game ? secondSkipButtonHtml(game) : "" /* [secondlook] */}${btn(`data-leave-confirm aria-label="${resumeOk ? "Save and exit to main menu" : "Exit to main menu (progress is lost)"}"`, resumeOk ? "Save and exit to main menu" : "Exit to main menu")}</div>${resumeOk ? "" : `<p class="warn">Progress can't be saved in this browser: exiting loses this case's progress.</p>`}</div></div>`;
}

// [detail] Content and settings: age confirmation, detail level, topics to avoid.
function contentDialog() {
  return `<div class="overlay" data-overlay><div class="dialog content-dialog" role="dialog" aria-modal="true" aria-labelledby="content-title">${settingsHtml({ level: detailLevel, off: topicsOff, topics: allTopics(cases), ageOk })}</div></div>`;
}

function textDialog() {
  return `<div class="overlay" data-overlay><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="text-title">
    <h2 id="text-title">Text size and speed</h2>
    ${readingControl()}
    ${speedControl()}
    <div class="row">${btn("data-help-close", "Close", "primary")}</div></div></div>`;
}

function helpDialog() {
  if (helpOpen === "content") return contentDialog();   // [detail]
  if (helpOpen === "savecode") return `<div class="overlay" data-overlay><div class="dialog sc-dialog" role="dialog" aria-modal="true" aria-labelledby="sc-title">${savecode.dialogHtml()}</div></div>`;   // [savecode]
  if (helpOpen === "onboard") return `<div class="overlay" data-overlay><div class="dialog onboard-dialog" role="dialog" aria-modal="true" aria-labelledby="onboard-title">${onboardHtml()}</div></div>`;   // [onboard] W51-C
  if (helpOpen === "text") return textDialog();   // the small reading-options dialog shares the help dialog's open state and focus handling
  return `<div class="overlay" data-overlay><div class="dialog help-dialog" role="dialog" aria-modal="true" aria-labelledby="help-title">
    <h2 id="help-title">How to play</h2>
    ${readingControl()}
    ${speedControl()}
    <dl>${HOW_TO_PLAY.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
    <p class="note">Keys: P press, E present, B bark, F fetch, Y eyes, arrow keys change statement.</p>
    <div class="row">${onboardButtonHtml() /* [onboard] */}${soundButton()}${soundExtras() /* [sound] W25-A */}${motion.buttonHtml("", { showLocked: true }) /* [motion] locked state shown only here */}${audio.on ? `<button data-ambience aria-pressed="${audio.ambience}">Ambient drone: ${audio.ambience ? "On" : "Off"}</button>` : ""}${resetButton()}${btn("data-help-close", "Close", "primary")}</div></div></div>`;
}

// --- focus: remember the control by its data attribute and put focus back after every render ---
const dataAttr = el => el && el.getAttributeNames ? el.getAttributeNames().find(n => n.startsWith("data-")) : null;
function focusSelector(el) {
  const n = dataAttr(el);
  return n ? `[${n}="${CSS.escape(el.getAttribute(n))}"]` : null;
}
function restoreFocus(sel) {
  let target = null;
  const dlg = leaveOpen || helpOpen || !!evDetail;
  if (dlg && sel) { target = app.querySelector(".dialog " + sel); if (target && target.disabled) target = null; }   // e.g. a Text speed option inside the dialog
  if (!target && evDetail) target = app.querySelector(".evd [data-present], [data-evd-close]");   // [touch]
  else if (!target && leaveOpen) target = app.querySelector("[data-leave-stay]");
  else if (!target && helpOpen) target = app.querySelector("[data-help-close]");
  else if (!target && !dlg && sel) { target = app.querySelector(sel); if (target && target.disabled) target = null; }
  if (!target && !dlg && returnSel) { target = app.querySelector(returnSel); if (target && target.disabled) target = null; }
  if (!dlg) returnSel = null;
  if (!target) target = app.querySelector("[data-press], .primary, h1, button");
  if (target) { if (!target.matches("button")) target.setAttribute("tabindex", "-1"); target.focus({ preventScroll: true }); }
}

function announce(text) {
  live.textContent = "";
  setTimeout(() => { live.textContent = text; }, 30);
}

// --- typewriter: reveal the text nodes of .dialogue .text a few characters at a time ---
let typer = null;
let flap = null;   // [angles] mouth flaps while Jeri's own line types
function stopFlap() { if (flap) { const f = flap; flap = null; f.stop(); } }
function stopTyping() { if (typer) { typer.finish(); typer = null; } stopFlap(); }
function startTyping() {
  const box = app.querySelector(".dialogue .text");
  const timing = speedTiming(textSpeed, reducedMotion);   // null = Instant: the text is already drawn whole
  if (!box || !timing) return;
  const step = timing.chars;
  stopFlap();
  if (screen === "play" && game && voiceFor(speaker, { line }) === "jeri" && app.querySelector(".player .stack"))   // [angles] only Jeri's own lines
    flap = createTalkFlap({ frames: talkFrames(curPose(), art), settle: () => { shownExpr = curFrame(); return shownExpr; }, show: showFrame, reduced: reducedMotion });
  const nodes = [], walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) nodes.push([walker.currentNode, walker.currentNode.data]);
  nodes.forEach(([n]) => { n.data = ""; });
  let ni = 0, ci = 0;
  const timer = setInterval(() => {
    if (ni >= nodes.length) return typer && typer.finish();
    const before = nodes.slice(0, ni).reduce((n, x) => n + x[1].length, 0) + ci;
    ci += step;
    if (shouldBlip(before, before + step)) motion.blip(speaker, line, { pitch: rxPitch() });   // [motion] per-speaker voice, [react] per-witness pitch
    nodes[ni][0].data = nodes[ni][1].slice(0, ci);
    if (ci >= nodes[ni][1].length) { ni++; ci = 0; }
  }, timing.ms);
  typer = { finish() { clearInterval(timer); nodes.forEach(([n, t]) => { n.data = t; }); typer = null; stopFlap(); } };
}

// [resume] "Save and exit" in the footer of the case file and the MD review (their HTML lives in casefile.js / aide.js).
function addExit() { const f = app.querySelector(".screen > footer.row"); if (f && !f.querySelector("[data-exit]")) f.insertAdjacentHTML("beforeend", exitButton()); }
function drawScreen() {
  if (screen === "gate") { app.innerHTML = withGateReading(gateHtml(), textSize); return; }   /* [a11y] text size on the gate */   // [detail] first-run 18+ gate
  if (screen === "left") { app.innerHTML = leftHtml(); return; }
  if (screen === "paths") { app.innerHTML = pathsScreenHtml({ firstCase: 0, bg: backgroundArt(manifest, { background: "courtroom" }) }); return; }   // [tutorial]
  if (screen === "intro" && intro) return introScreen();   // [introflow]
  if (screen === "menu" || !game && screen !== "warning") return menu();
  if (screen === "warning") return warningScreen();
  if (screen === "scene" && sceneState) { app.innerHTML = sceneScreenHtml(sceneState, game.caseData, backgroundArt(manifest, { background: sceneState.scene.background })); return; }   // [scene]
  if (screen === "coldopen" && game && hasColdOpen(game.caseData)) { app.innerHTML = coldScreenHtml(game, coldIdx); return; }   // [coldopen]
  if (screen === "record") return recordScreen();
  if (screen === "casefile") { app.innerHTML = casefileHtml(game, manifest, cfTab, { jeriSrc: fieldFrames("idle", art, fieldOutfitNow()).url, introReplay: hasIntroComic(game.caseData), topicsOff }); if (ageOk || qs.get("nogate") === "1") app.querySelector(".cf-body")?.insertAdjacentHTML("afterend", exhibitsHtml(game.caseData, detailLevel, topicsOff)); /* [exhibit] after the 18+ gate only */ mountAdultRecord(app, game.caseData, detailLevel, topicsOff, cfTab); /* [diagram] */ app.querySelector(".cf-body")?.insertAdjacentHTML("beforeend", notebookHtml(game, cfTab, { store, off: topicsOff, level: lvl() })); /* [notebook] */ addExit(); return; }
  if (screen === "aide") { app.innerHTML = aideScreenHtml(aideLines, manifest, aideBack, e => resolveExpression(e, art, fieldOutfitNow())); addExit(); return; }   // [aide]
  if (screen === "history" && hasHistory(game.caseData)) return historyScreen();   // [history]
  if (hold) return playScreen();
  if (game.phase === "verdict") return verdictScreen();
  if (game.phase === "won" || game.phase === "lost") return endScreen();
  playScreen();
}

// focusEl: the control the user was on; focus returns to the same control after the redraw.
function render(focusEl = document.activeElement) {
  stopTyping(); finishCaption();
  const sel = focusSelector(focusEl);
  syncResume();   // [resume] autosave the case in progress (or clear it once finished)
  drawScreen();
  if (helpOpen) app.insertAdjacentHTML("beforeend", helpDialog());
  if (leaveOpen) app.insertAdjacentHTML("beforeend", leaveDialog());
  if (evDetail && screen !== "record") evDetail = null;
  if (evDetail) app.insertAdjacentHTML("beforeend", evDetailDialog());   // [touch]
  tuneImages(app);   // [touch] async decode, lazy evidence icons
  const dlgOpen = helpOpen || leaveOpen || !!evDetail;
  app.querySelectorAll(".screen").forEach(el => { if (dlgOpen) el.setAttribute("inert", ""); else el.removeAttribute("inert"); });
  drawCoach();   // [tutorial] before focus, so focus can land on its "Got it"
  drawPractice();   // [guide]
  if (focusEl !== null || helpOpen || leaveOpen) restoreFocus(sel);   // null = first paint: do not steal focus on page load ([bugfix] W28-A: except into an open dialog, e.g. ?textdlg=1)
  { const dl = (helpOpen || leaveOpen) && app.querySelector(".dialog"); if (dl && !dl.contains(document.activeElement)) { const c = dl.querySelector("[data-help-close], [data-leave-stay]"); if (c) c.focus({ preventScroll: true }); } }   // [bugfix] W28-A: an open dialog always holds focus
  if (screen === "gate" || screen === "left") { const gt = app.querySelector("#gate-title"); if (gt && !(document.activeElement && document.activeElement.hasAttribute && document.activeElement.hasAttribute("data-textsize"))) gt.focus({ preventScroll: true }); }   // [detail] focus the gate heading
  if (game && screen === "play" && app.querySelector(".player")) swapExpression(focusEl === null);
  cassBounce = false;
  if (cassAlertFresh) {   // fade the alert pose in on the next frames (CSS transition, <= 150 ms)
    cassAlertFresh = false;
    requestAnimationFrame(() => requestAnimationFrame(() => { const f = app.querySelector(".cass-frame"); if (f && cassAlertActive() && f.querySelector("[data-alert]")) f.classList.add("alerting"); }));
  }
  if (missionOpened) {   // [mobile] focus uses preventScroll, so bring the whole chooser on screen explicitly (390x844, 360x640)
    missionOpened = false;
    const ch = screen === "intro" && app.querySelector(".intro-mission .mode-wrap");
    if (ch) ch.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  if (screen === "intro" && intro && introFresh) freshPanel();   // [introflow]
  introFresh = false;
  if (typeNext && shownSpeed() !== "instant" && !helpOpen && !leaveOpen && app.querySelector(".dialogue .text")) startTyping();
  typeNext = false;
  if (!flap && flash && screen === "play" && game && app.querySelector(".player .stack"))   // [angles] Jeri's mouth on HOLD IT! / OBJECTION!
    flap = createTalkFlap({ frames: talkFrames(curPose(), art), settle: () => { shownExpr = curFrame(); return shownExpr; }, show: u => showFrame(u), reduced: reducedMotion, count: SHOUT_FLAPS });
  if (remark && !flap && app.querySelector(".flow-body .stack")) {   // [angles] field screens: a short remark when the screen opens
    const r = remark;
    flap = createTalkFlap({ frames: r.frames, settle: () => r.url, show: u => showFrame(u, ".flow-body"), reduced: reducedMotion, count: REMARK_FLAPS });
  }
  remark = null;
  { const b = bnr(), txt = bannerAnnounce(b, pendingLive, bannerSeen); bannerSeen = b; pendingLive = txt; }   // [present] W32-A: the banner word, once, in the existing polite live region
  if (pendingLive) { announce(pendingLive); pendingLive = ""; }
  addSpeakers();   // [voice] speaker button on every text box
  voice.setCase(game ? game.caseData : screen === "intro" && intro ? introCase() : cases[caseIdx] || "");
  if (voiceParts.length) { autoKey = ""; voice.speakParts(voiceParts); } else if (!autoScreenSpeech()) voice.cancel();   // [voice] every screen change cancels; a new line replaces it
  voiceParts = [];
  syncCourt();   // [sound] W25-A
  const rx = reactions.afterRender(screen === "play" ? rxCue : "", { cardHtml: rxCard, slumped: !!(hold && hold.stmt) }); rxCue = ""; rxCard = "";   // [react]
  motion.afterRender({ ...motionState(), punchDelay: shoutDelay(rx) });   // [motion] ([react] the shout waits for the evidence card)
  { const ms = motionState(), f = fadeFor(presentPrev, ms, motion.reduced); presentPrev = ms;   // [present] W32-A short fade (CSS off under reduced motion)
    const el = f === "screen" ? app : f === "witness" ? app.querySelector(".slot.witness") : null;
    if (el) { const c = `pr-fade-${f}`; el.classList.remove(c); void el.offsetWidth; el.classList.add(c); setTimeout(() => el.classList.remove(c), 300); } }
  updateMore();
  requestAnimationFrame(updateMore);
}

// [motion] What the camera needs to know about this render (src/motion.js afterRender).
function motionState() {
  const key = screenKey({ screen, phase: game ? game.phase : "", hold: !!hold });
  const w = game && (screen === "play" || hold) && game.caseData.witnesses ? (hold ? hold.witness : currentWitness(game)) : null;
  const shown = app.querySelector(".slot.caption .name");
  return { key, witness: w ? w.name : "", role: w ? w.role : "", cast: shown ? shown.textContent : "", flash: bnr(),   // [present] W32-A: no punch / banner in child-victim cases
    testimony: screen === "play" && !hold && !!game && game.phase === "testimony",
    bgKey: sceneState ? sceneState.scene.background : game ? game.caseData.background : "", caseData: game ? game.caseData : cases[caseIdx] };
}

// [tutorial] Coach marks (src/tutorial.js): sync with the game, then outline the step's control and place its note.
function coachScreenKey() {
  if (helpOpen) return null;
  if (leaveOpen) return "sheet";
  if (screen === "record") return presentMode ? "present" : "record";
  if (screen === "play" && game && !hold && game.phase === "verdict") return "verdict";
  if (screen === "play" && game && !hold && (game.phase === "won" || game.phase === "lost")) return "end";
  return screen;
}
// [guide] W26-B: the first-trial practice note (src/guide.js). Same placement helpers as the tutorial coach.
function drawPractice() {
  if (!practice) return;
  if (practice.off) { if (practice.complete) { dismissGuide(store); pendingLive = (pendingLive ? pendingLive + " " : "") + "Practice finished."; } practice = null; return; }
  if (!game || !practiceEligible(game.caseData, firstCaseIndex(cases), cases.indexOf(game.caseData))) return;   // never on another case
  const ctx = { screen: coachScreenKey(), hint: canHint(game), presented: false };
  practiceSync(practice, ctx);
  if (practice.off) { drawPractice(); return; }
  const tip = ctx.screen ? practiceTip(practice, ctx.screen, ctx) : null;
  if (tip) tip.html = practiceTipHtml(tip);
  if (!placeCoach(app, tip)) return;
  if (tip.step.id !== lastPracticeId) { lastPracticeId = tip.step.id; pendingLive = (pendingLive ? pendingLive + " " : "") + `${tip.label}: ${tip.text}`; }
}
function drawCoach() {
  if (!coach || coach.off) { clearCoach(app); return; }
  const w0 = game && game.caseData.witnesses[0];
  const ctx = { seen: seen.size, total: w0 ? w0.statements.length : 0, solved: !!game && game.found.length > 0,
    phase: game ? game.phase : null, holding: !!hold, inScene: screen === "scene", verdictChosen: !!(game && game.verdict), screen: coachScreenKey() };
  coachSync(coach, ctx);
  const key = coachScreenKey(), tip = key ? coachTip(coach, key, ctx) : null;
  if (!placeCoach(app, tip)) return;
  if (tip.step.id !== lastCoachId) { lastCoachId = tip.step.id; pendingLive = (pendingLive ? pendingLive + " " : "") + `Tutorial: ${tip.text}`; }
}
window.addEventListener("resize", () => positionCoach(app));
setInterval(() => { if ((coach || practice) && !document.hidden) positionCoach(app); }, 250);   // [touch] idle CPU: only while the tutorial runs   // late art and typing can move the target a little
// [tutorial] Clicks that belong to the tutorial. true = handled (the click needs nothing else).
function handleCoachClick(b) {
  if (b.hasAttribute("data-guide-skip")) { practiceSkip(practice); dismissGuide(store); practice = null; clearCoach(app); pendingLive = "Guide skipped. It will not show again."; return true; }   // [guide]
  if (b.hasAttribute("data-guide-ack")) { practiceAck(practice, { hint: !!game && canHint(game) }); return true; }   // [guide]
  if (coach) coachEvent(coach, eventForButton(b.getAttributeNames()));
  if (b.hasAttribute("data-coach-skip")) { coachSkip(coach); clearCoach(app); pendingLive = "Tutorial skipped. The case carries on; replay the tutorial any time from the menu."; return true; }
  if (b.hasAttribute("data-coach-ack")) { coachAck(coach); return true; }
  if (b.hasAttribute("data-tutorial-paths")) { leaveOpen = false; helpOpen = false; screen = "paths"; pendingLive = "Two ways to play: Case review (history) and Your way."; return true; }
  return false;
}

function closeAide() {   // [aide] back to the court or the case file, focus on the control that opened the review
  screen = aideBack === "casefile" ? "casefile" : "play"; returnSel = aideReturn;
  pendingLive = aideBack === "casefile" ? "Back to the case file" : "Back to the court";
}

function say(who, html, fl = "", animate = true) {
  introOn = false;   // any new line replaces the case intro
  speaker = who; line = html; flash = fl; bannerSeen = ""; typeNext = animate && html !== "";
  pendingLive = html ? plain(`${who ? who + ": " : ""}${html}`) : "";
  voiceParts = html ? partsFor(who, html) : [];   // [voice] in the speaker's own voice
}

// [voice] Who says what, for read aloud: the witness in their voice, Jeri / Cass / MD / judge / prosecutor in theirs,
// and the explanations ("Why that works", the verdict, comic captions) in the narrator's.
const witnessPart = (w, text) => ({ who: w.name, witnessId: w.id, role: w.role, gender: w.gender, text });
function witnessNamed(name) {
  if (hold && hold.witness && hold.witness.name === name) return hold.witness;
  return game && game.caseData.witnesses ? game.caseData.witnesses.find(x => x.name === name) || null : null;
}
function partsFor(who, html) {
  const w = witnessNamed(who);
  if (w && html.includes('class="break-line"')) {   // the broken line in the witness's voice, then why it breaks
    const d = document.createElement("div"); d.innerHTML = html;
    const bl = d.querySelector(".break-line"), good = d.querySelector(".good");
    const said = bl ? bl.textContent.replace(/^[^:]*:\s*/, "") : "";
    return [witnessPart(w, said), { who: "Narrator", text: good ? good.textContent : "" }];
  }
  if (w) return [witnessPart(w, html)];
  return [{ who: who || "Jeri", text: html }];
}
// The court box as it stands (the statement, or the reply that replaced it).
function courtParts() {
  if (!game || !game.caseData.witnesses) return [];
  const w = hold ? hold.witness : currentWitness(game);
  if (line === "") { const s = currentStatement(game); return s ? [witnessPart(w, pickVariant(s.text, lvl()))] : []; }
  return partsFor(hold ? w.name : speaker, line);
}
// The speaker button reads a whole section: a witness's full testimony (every statement, in order), a whole reply,
// a whole comic page, the rest of MD's review. Automatic reading still reads each new line as it appears.
function courtSection() {
  if (!game || !game.caseData.witnesses) return [];
  const w = hold ? hold.witness : currentWitness(game);
  if (line === "" && !hold && w.statements) return [witnessPart(w, w.statements.map(s => pickVariant(s.text, lvl())).join(" "))];
  return courtParts();
}
function sectionParts(el) {
  if (el.classList.contains("cpanel")) {
    const page = el.closest(".intro-page") || el.parentElement, all = page ? [...page.querySelectorAll(".cpanel")] : [el];
    const n = page && page.classList.contains("intro-page") && intro ? Math.max(1, intro.shown || all.length) : all.length;
    return all.slice(0, n).flatMap(boxParts);
  }
  if (el.classList.contains("dialogue") && screen === "play" && el.closest(".court")) return courtSection();
  const row = el.closest(".aide-line");
  if (row) { const rows = [...app.querySelectorAll(".aide-line .dialogue")]; return rows.slice(rows.indexOf(el)).flatMap(boxParts); }
  return boxParts(el);
}
// Any other box, read from the page: comic panels (caption, then the speech bubble), dialogue boxes, panels of text.
function boxParts(el) {
  if (el.classList.contains("cpanel")) {
    const cap = el.querySelector(".caption"), bub = el.querySelector(".bubble"), bw = bub && bub.querySelector(".bubble-who");
    const out = [{ who: "Narrator", text: cap ? (cap === capEl ? capText : cap.textContent) : "" }];
    if (bub) out.push({ who: bw ? bw.textContent.replace(/:\s*$/, "") : "Narrator", text: bub.textContent.replace(bw ? bw.textContent : "", "") });
    return out;
  }
  if (el.classList.contains("dialogue")) {
    if (screen === "play" && el.closest(".court")) return courtParts();
    const plate = el.querySelector(".plate"), t = el.querySelector(".text");
    const who = plate ? plate.textContent.trim() : "Jeri", w = witnessNamed(who);
    const text = t ? t.textContent : "";
    return w ? [witnessPart(w, text)] : [{ who, text }];
  }
  if (el.classList.contains("end-card")) {   // the ending as a narrator reads it: title, outcome, what went wrong, epilogue (not the stats)
    const h = app.querySelector(".screen.end h1"), out = [], end = t => t.trim().replace(/([^.!?])$/, "$1.");
    if (h) out.push(end(h.textContent));
    for (const x of el.children) {
      if (x.matches("p.hint")) { const st = x.querySelector("strong"); if (st) out.push(end(st.textContent)); }
      else if (x.matches("p:not([class]), p.epi, p.wrong, p.wrh-cta") || (x.matches("h2") && /what really happened/i.test(x.textContent))) out.push(end(x.textContent));
    }
    return [{ who: "Narrator", text: out.join(" ") }];
  }
  if (el.matches(SAY_SECTIONS)) return [{ who: "Narrator", text: sectionText(el) }];
  const c = el.cloneNode(true); c.querySelectorAll("button, .say-btn, .sr-only, [aria-hidden=true]").forEach(x => x.remove());
  return [{ who: "Narrator", text: c.innerText || c.textContent }];
}
// Read-in-full sections (case file tabs, evidence, exhibits, the end screen's recap, sources and how we know):
// one narrated passage each, recorded by tools/voices from the same markup (src/cast.js sectionText).
const SAY_SECTIONS = ".cf-body, .ev-body, .evd-desc, .ex-desc, .recap, .hwk, .src-trail, .notice-panel, .gate-card, .onboard-dialog, .help-dialog, .path-card, .coach-tip, div.banner[role=region], .case-row .case-text, .panel.featured";
const SAY_NESTED = ".recap, .hwk, .src-trail, .ex-desc";   // these get their own speaker inside a larger box
const SAY_BOXES = ".dialogue, .cpanel, .end-card, .co-lines, .intro-mission-text, .wrh-step, .notice-summary, " + SAY_SECTIONS;
const SAY_ICON = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M16 9.5a3.5 3.5 0 0 1 0 5"/><path class="w2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M18.5 7a7 7 0 0 1 0 10"/></svg>`;
function addSpeakers() {
  if (!voice.supported && !globalThis.Audio) return;
  app.querySelectorAll(SAY_BOXES).forEach(el => {
    if (el.querySelector(":scope > .say-btn") || el.closest(".say-btn") || (el.parentElement && el.parentElement.closest(SAY_BOXES) && !el.matches(SAY_NESTED))) return;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.insertAdjacentHTML("beforeend", `<button type="button" class="say-btn" data-say aria-label="Read this aloud" title="Read this aloud">${SAY_ICON}</button>`);
    const pin = el.querySelector(":scope > .pin-stmt"), sb = el.querySelector(":scope > .say-btn");
    if (pin && sb) sb.style.right = `${pin.offsetWidth + 16}px`;
  });
}
let sayOn = null;   // the speaker button that is playing
voice.onState(v => { if (!v && sayOn) { sayOn.classList.remove("on"); sayOn.setAttribute("aria-label", "Read this aloud"); sayOn = null; } });
function sayClick(b) {
  if (sayOn === b && voice.speaking()) { voice.cancel(); return; }   // second tap stops
  const box = b.parentElement;
  if (box.closest(".dialogue") && typer) stopTyping();   // show the whole line first
  if (box.classList.contains("cpanel")) finishCaption();
  const parts = sectionParts(box);
  voice.cancel();
  if (voice.playNow(parts)) { sayOn = b; b.classList.add("on"); b.setAttribute("aria-label", "Stop reading"); }
}
// Screens that read themselves while Read aloud is on: each intro panel as it appears, the scene's message, MD's review.
function autoScreenSpeech() {
  let key = "", parts = null;
  if (screen === "intro" && intro) {
    const panels = app.querySelectorAll(".intro-page .cpanel"), el = panels[Math.max(0, (intro.shown || 1) - 1)];
    if (el) { key = `intro:${introCase().id}:${intro.page}:${intro.shown}`; parts = () => boxParts(el); }
    else { const m = app.querySelector(".intro-mission-text"); if (m) { key = `mission:${introCase().id}`; parts = () => boxParts(m); } }
  } else if (screen === "scene") {
    const m = app.querySelector(".scene-msg"); if (m) { key = `scene:${m.textContent}`; parts = () => boxParts(m); }
  } else if (screen === "aide") {
    const rows = [...app.querySelectorAll(".aide-line .dialogue")]; if (rows.length) { key = `aide:${rows.map(r => r.textContent).join("|")}`; parts = () => rows.flatMap(boxParts); }
  } else if (screen === "coldopen") {
    const m = app.querySelector(".co-lines"); if (m) { key = `cold:${m.textContent}`; parts = () => boxParts(m); }
  }
  if (!key) { autoKey = ""; return false; }
  if (key === autoKey) return true;   // same content redrawn: keep reading
  autoKey = key;
  if (!voice.enabled()) return false;
  return voice.speakParts(parts());
}

function doAction(a) {
  const g = game, w = currentWitness(g), s = currentStatement(g);
  { const k = `${w.id}:${g.stmtIdx}`; pressRun.n = a === "press" ? (pressRun.key === k ? pressRun.n + 1 : 1) : 0; pressRun.key = a === "press" ? k : ""; }   // [present] W32-A
  clearTimeout(beatTimer); setPoseEv(eventForAction(a)); poseStmt = a === "prev" || a === "next" ? null : s;   // [poses]
  if (practice && ["press", "hint", "record"].includes(a)) practiceEvent(practice, a, { hint: canHint(game) });   // [guide]
  if (coach && ["press", "bark", "fetch", "eyes"].includes(a)) coachEvent(coach, a);   // [tutorial] keyboard shortcuts count too
  const quote = `<span class="quote">&ldquo;${esc(pickVariant(s.text, lvl()))}&rdquo;${dramTag(s)}</span>`;
  if (a === "press") { audio.event("press"); say(w.name, quote + para(press(g).lines), "HOLD IT!"); rxCue = reactionCue("press"); }   // [react]
  else if (a === "hint") { const r = useHint(g); if (r) { say("Hint", esc(r.text)); pendingLive = hintAnnouncement(r); } }   // [hints] free ladder, never hearts
  else if (a === "bark") { cassBounce = true; triggerCassAlert(a); audio.event("cass"); say("Cass", esc(bark(g).text)); }
  else if (a === "fetch") { cassBounce = true; triggerCassAlert(a); audio.event("cass"); const f = fetchEvidence(g); say("Cass", esc(f.text)); rxCue = reactionCue("fetch", { ok: f.ok }); }   // [react]
  else if (a === "eyes") { cassBounce = true; triggerCassAlert(a); audio.event("cass"); say("Cass", esc(puppyEyes(g).text)); rxCue = reactionCue("eyes"); }   // [react]
  else if (a === "prev" || a === "next") {
    srcOpen = false;   // [history]
    if (!introOn) step(g, a === "next" ? 1 : -1);   // after the intro, the first Next/Prev shows statement 1 in full
    say("", "", "", false); typeNext = true;   // [motion] type the statement too
    const ns = currentStatement(g); pendingLive = `${w.name}, statement ${g.stmtIdx + 1} of ${w.statements.length}: ${pickVariant(ns.text, lvl())}`;
    voiceParts = [witnessPart(w, pickVariant(ns.text, lvl()))];   // [voice]
  }
  else if (a === "evidence") { presentMode = true; recordOpened = true; screen = "record"; pendingLive = "Court Record. Choose evidence to present."; }
}

// The broken statement's line plus why the evidence works (also redrawn when a saved case resumes on Continue).
const breakHtml = (w, stmt) => `<em class="break-line">${esc(w.name)}: &ldquo;${esc(breakLine(game.caseData, stmt))}&rdquo;</em><span class="good">${reviewing() ? `<strong class="wkn">${WHAT_WE_KNOW}:</strong> ` : ""}${esc(stmt.explain)}</span>`;   // [history] Case review label
function handlePresent(id) {
  const before = currentWitness(game);
  const stmt = currentStatement(game);   // captured first: present() may move on to the next witness
  const r = present(game, id);
  if (practice) practiceEvent(practice, "present", { hint: canHint(game) });   // [guide]
  screen = "play";
  const ev = game.caseData.evidence.find(e => e.id === id); rxCard = ev ? evidenceIconHtml(evManifest, game.caseData.id, ev) : "";   // [react] TAKE THAT! card
  rxCue = reactionCue("present", { correct: r.correct, breakdown: r.correct && (currentWitness(game) !== before || game.phase !== "testimony") });   // [react]
  const beats = presentBeats(r.correct);   // [poses] two-beat Present pose (src/poses.js)
  clearTimeout(beatTimer); setPoseEv(beats[0].pose); poseStmt = stmt;
  triggerCassPose(curPose().cass);
  beatTimer = setTimeout(() => { setPoseEv(beats[1].pose); applyPose(); }, beats[1].ms);
  syncCourt();   // [sound] W25-A (screen just became "play")
  audio.event(r.correct ? "correct" : "wrong");
  audio.setTension(tensionFor(game));
  if (r.correct) {
    if (!guideSolved) { guideSolved = true; if (isGuided(game.caseData)) bannerOpen = false; }   // guided tutorial finished
    if (curPose().shake) applyShake(app, { reducedMotion });   // [poses] OBJECTION shake (drama.js; none under reduced motion)
    audio.breakSting();
    // The engine already moved on; keep showing the old witness until the player taps Continue.
    const changed = currentWitness(game) !== before || game.phase !== "testimony";
    if (changed) hold = { witness: before, stmt };   // [resume] stmt: lets a saved case show this explanation again
    say(before.name, breakHtml(before, stmt), "OBJECTION!");
    pendingLive = `${before.name}: ${breakLine(game.caseData, stmt)} ` + presentAnnouncement(r, "");
    return;
  }
  if (game.secondLook === "failed" && game.phase === "verdict") {   // [secondlook] W44-A hearts ran out inside the optional pass: back to the verdict, no mistrial, nothing recorded
    hold = null; returnSel = null; say("", "", "", false);   // focus falls to the screen heading, never a verdict button
    pendingLive = "Second look ended: the hearts ran out. This is not a mistrial. Your first examination stands. Closing argument: choose your verdict.";
    return;
  }
  const c = game.caseData;
  const hearts = game.steady ? "Steady mode: no hearts lost" : heartsText(c.maxPenalties, game.penalties);   // [steady]
  const msg = `<span class="bad">Not quite.</span> ${esc(hearts)}. ${esc(r.text)}`
    + (r.hint ? `<br><span class="good">${esc(r.hint)}</span>` : "");
  say("Prosecutor", msg);
  pendingLive = presentAnnouncement(r, hearts) + (r.hint ? " " + plain(r.hint) : "");
  if (!isTutorialCase(c) && offerAide(game)) { aideOfferOn = true; pendingLive += " MD offers to talk it through."; }   // [aide] 2 wrong presents across the witness's statements
}

app.addEventListener("click", ev => {
  const sayB = ev.target.closest("[data-say]");   // [voice] speaker button: read this box now (toggle)
  if (sayB) { ev.preventDefault(); sayClick(sayB); return; }
  const cb = ev.target.closest("input[data-topic]");   // [detail] topic opt-out checkbox
  if (cb) { topicsOff = toggleTopic(topicsOff, cb.dataset.topic); saveTopicsOff(store, topicsOff); pendingLive = `${cb.dataset.topic}: ${topicsOff.includes(cb.dataset.topic) ? "will be flagged" : "no longer flagged"}`; render(cb); return; }
  const skip = ev.target.closest("[data-skip]");
  if (skip) { ev.preventDefault(); const t = app.querySelector("#controls button:not(:disabled)"); if (t) t.focus(); return; }
  const b = ev.target.closest("button");
  if (!b && screen === "intro" && intro && ev.target.closest("[data-intro-stage]") && !atMission(intro)) { if (capTimer) finishCaption(); else introAdvance(); return; }   // [introflow] tap the page
  if (!b && evDetail && ev.target.matches(".evd-overlay")) { closeEvDetail(); return; }   // [touch] tap outside the sheet closes it
  if (!b && screen === "record" && !evDetail && isFinger(lastPointerType()) && ev.target.closest(".ev-item[data-ev]")) { openEvDetail(ev.target.closest(".ev-item").dataset.ev); return; }   // [touch] tap evidence: detail sheet
  if (!b) { if (ev.target.closest(".dialogue")) { const waited = reactions.skipText(); if (typer) stopTyping(); else if (!waited && ev.isTrusted && isFinger(lastPointerType())) tapAdvance(); } return; }   // tap the text box: skip typing, else [touch] advance
  flash = ""; poseEv = "idle"; poseN = 0; poseStmt = null; clearTimeout(beatTimer);   // [angles] poseN: plain idle until an action picks a pose
  if (b.hasAttribute("data-overlay")) return;
  if (b.dataset.evd) { openEvDetail(b.dataset.evd); return; }   // [touch]
  if (b.hasAttribute("data-evd-close")) { closeEvDetail(); return; }
  if (b.dataset.present) evDetail = null;
  if (((b.hasAttribute("data-help") || b.hasAttribute("data-textdlg") || b.hasAttribute("data-content") || b.hasAttribute("data-savecode") || b.hasAttribute("data-content-top") || b.hasAttribute("data-savecode-top")) && !leaveOpen) || b.hasAttribute("data-leave")) returnSel = focusSelector(b);   // from the Menu sheet, focus returns to Menu
  if (!b.hasAttribute("data-reset-progress")) resetArmed = false;
  if (handleCoachClick(b)) { render(b); if (screen === "paths") { const h = app.querySelector("#paths-title"); if (h) h.focus(); } return; }   // [tutorial]
  if (b.hasAttribute("data-scene-start") && (screen === "warning" || screen === "intro") && needsMode()) return;   // [history] pick a mode first
  // [introflow] intro buttons
  if (b.hasAttribute("data-intro-next")) { if (intro) introAdvance(); return; }
  if (b.hasAttribute("data-intro-start")) { openIntro("start"); render(b); return; }
  if (b.hasAttribute("data-intro-skip-notice")) { openIntro("mission"); render(b); return; }
  if (b.hasAttribute("data-intro-replay") && game) { openIntro("start", true); render(b); return; }
  if (b.hasAttribute("data-intro-skip") && intro) { introSkipNow(); render(b); return; }
  if (b.hasAttribute("data-intro-prev") && intro) { finishCaption(); introPrev(intro); pendingLive = pageAnnouncement(introCase(), intro); render(b); return; }
  if (b.hasAttribute("data-intro-close")) { closeIntro(); render(b); return; }
  if (handleColdClick(b)) { render(coldFocusFrom(screen, b, app)); return; }   // [coldopen] on a station the heading (returnSel) takes focus, not the clicked button
  if (handleSceneClick(b)) { render(b); return; }   // [scene]
  if (!b.hasAttribute("data-resume-discard")) discardArmed = false;
  if (b.dataset.role !== undefined && roleChoose && (screen === "warning" || screen === "intro") && cases[+b.dataset.role]) pickRole(+b.dataset.role);   // [roles]
  else if (b.hasAttribute("data-role-back") && (screen === "warning" || screen === "intro")) backToRoles();   // [roles]
  else if (b.hasAttribute("data-role-intro") && screen === "intro" && !roleChoose) { openIntro("start"); pendingLive = `${roleLabelOf(cases[caseIdx])} intro. ${pendingLive}`; }   // [roles] the role's own intro, from page 1
  else if (b.dataset.mode && (screen === "warning" || screen === "intro")) {   // [history] Case review / Your way: the card starts the case (or the optional scene)
    intro = null;   // [introflow]
    playMode = b.dataset.mode; modes = { ...modes, [cases[caseIdx].id]: playMode }; saveMode(store, cases[caseIdx].id, playMode);
    if (sceneFirst && sceneFor(cases[caseIdx].id)) openScene(); else { game = null; startTrial(); }
    pendingLive = `${MODES[playMode] ? MODES[playMode].label : playMode}. ${pendingLive}`;
  }
  else if (b.hasAttribute("data-scene-first")) { sceneFirst = !sceneFirst; pendingLive = sceneFirst ? "The scene comes first. Now choose how to play." : "Straight to the trial."; }
  else if (b.hasAttribute("data-src-toggle")) { srcOpen = !srcOpen; }   // [history] Case review source line
  else if (b.hasAttribute("data-argue")) {   // [history] Your way: close early
    leaveOpen = false; hold = null;
    if (argueEarly(game, modeNow())) { say("", "", "", false); pendingLive = `Closing argument. ${earlyNote(game)} Choose your verdict.`; }
  }
  else if (b.hasAttribute("data-second-start")) {   // [secondlook] recall the witness
    if (startSecondLook(game)) { hold = null; say("", "", "", false); typeNext = true; seen = new Set(); returnSel = SECOND_TAKE_FOCUS; pendingLive = secondStartLive(game); audio.setTension(tensionFor(game)); }
  }
  else if (b.hasAttribute("data-second-skip")) {   // [secondlook] offer or Menu: back to the closing argument
    leaveOpen = false; hold = null;
    if (skipSecondLook(game)) { say("", "", "", false); pendingLive = secondSkipLive; returnSel = VERDICT_FOCUS; audio.setTension(tensionFor(game)); }
  }
  else if (b.hasAttribute("data-wrh-next") || b.hasAttribute("data-wrh-all")) {
    wrhStep = b.hasAttribute("data-wrh-all") ? Math.max(0, wrhSteps(game.caseData) - 1) : wrhStep + 1;
    render(b);
    const cur = app.querySelector(".cstep-current"); if (cur) cur.scrollIntoView({ block: "nearest", behavior: reducedMotion ? "auto" : "smooth" });
    if (b.hasAttribute("data-wrh-all") || !app.querySelector("[data-wrh-next]")) { const f = app.querySelector(".wrh footer .primary"); if (f) f.focus(); }
    const cap = cur && cur.querySelector(".caption, .comic-title"); announce(cap ? cap.textContent : "What really happened");
    return;
  }
  else if (b.dataset.start !== undefined && cases[+b.dataset.start] && savedCase(cases[+b.dataset.start].id)) resumeCase(cases[+b.dataset.start].id);   // [resume] a case with a save continues it
  else if (b.dataset.start !== undefined) { enterWarning(+b.dataset.start); pendingLive = noticeLive(cases[caseIdx]);
    coach = isTutorialCase(cases[caseIdx]) ? createCoach() : null; lastCoachId = null;
    practice = !coach && !guideDismissed(store) && practiceEligible(cases[caseIdx], firstCaseIndex(cases), caseIdx) ? createPractice() : null; lastPracticeId = null; }   // [guide] once, first fiction case only   // [tutorial] a fresh coach on every (re)play
  else if (b.hasAttribute("data-resume")) resumeCase(b.getAttribute("data-resume") || undefined);
  else if (b.hasAttribute("data-resume-discard")) {
    const did = b.getAttribute("data-resume-discard") || (savedCase() || { snap: {} }).snap.caseId || "";   // [menu] W29-A each shelf row discards its own case
    if (discardArmed !== did) { discardArmed = did; pendingLive = "Tap again to discard the saved case"; }
    else { discardArmed = false; if (did) clearResume(store, did); pendingLive = "Save discarded"; returnSel = listResumes(store).some(s => findResume(s, cases)) ? ".shelf-head" : "[data-content-top]"; }   // [menu] W29-A focus to the shelf heading (or the top links when the shelf is gone)
  }
  else if (b.hasAttribute("data-exit")) exitToMenu();
  else if (b.hasAttribute("data-accept")) { if (needsMode()) return; game = null; intro = null; startTrial(); }   // [scene] body moved into startTrial()
  else if (b.hasAttribute("data-first-case")) { const fx = firstCaseIndex(cases); if (fx >= 0) { enterWarning(fx); game = null; hold = null; practice = !guideDismissed(store) ? createPractice() : null; lastPracticeId = null;   /* [guide] */ pendingLive = `Content notice for ${cases[fx].title}`; audio.setTension(0); } }   // [tutorial] first real case
  else if (b.hasAttribute("data-next")) { const nx = nextCaseIndex(cases, caseIdx); enterWarning(nx >= 0 ? nx : Math.min(cases.length - 1, caseIdx + 1)); game = null; hold = null; pendingLive = noticeLive(cases[caseIdx]); audio.setTension(0); }   // [roles] skips sibling roles
  else if (b.hasAttribute("data-menu")) exitToMenu();   // [resume] saves a case in progress (scene, mistrial); a finished case is already cleared
  else if (b.hasAttribute("data-help")) { leaveOpen = false; helpOpen = true; pendingLive = "How to play dialog opened"; }
  else if (b.hasAttribute("data-gate-yes")) { ageOk = true; saveAgeOk(store, true); screen = "menu"; returnSel = null; pendingLive = "Thank you. Main menu."; if (!onboardSeen(store)) { helpOpen = "onboard"; returnSel = "h1"; markOnboardSeen(store); pendingLive = "Thank you. " + ONBOARD_LIVE_OPEN; /* [onboard] once, after the gate; Got it or Escape closes, focus then goes to the menu heading */ } render(null); if (helpOpen === "onboard") return; const h = app.querySelector("h1"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } return; }   // [detail]
  else if (b.hasAttribute("data-gate-no")) { screen = "left"; pendingLive = "You have left. Nothing was saved."; render(null); const h = app.querySelector("#gate-title"); if (h) h.focus(); return; }
  else if (b.hasAttribute("data-gate-back")) { screen = "gate"; pendingLive = "Age check. Adults only, 18 or older."; render(null); const h = app.querySelector("#gate-title"); if (h) h.focus(); return; }
  else if (b.hasAttribute("data-gate-revoke")) { ageOk = false; saveAgeOk(store, false); helpOpen = false; syncResume(true); game = null; hold = null; sceneState = null; intro = null; screen = "gate"; pendingLive = "Your 18+ confirmation was removed. Age check."; render(null); const h = app.querySelector("#gate-title"); if (h) h.focus(); return; }
  else if (b.hasAttribute("data-savecode") || b.hasAttribute("data-savecode-top")) { savecode.reopenState(); leaveOpen = false; helpOpen = "savecode"; pendingLive = "Save and load progress dialog opened"; }   // [savecode]
  else if (b.hasAttribute("data-sc")) {   // [savecode]
    const r = savecode.click(b, store); pendingLive = r.live;
    if (r.reload) { render(b); setTimeout(() => { try { location.reload(); } catch (e) { /* stay on the page */ } }, 900); return; }
    if (r.done) r.done.then(t => { announce(t); const m = app.querySelector("#sc-msg"); if (m) m.textContent = t; });
  }
  else if (b.hasAttribute("data-content") || b.hasAttribute("data-content-top")) { leaveOpen = false; helpOpen = "content"; pendingLive = "Content and settings dialog opened"; }
  else if (b.dataset.detail && LEVELS.includes(b.dataset.detail)) { detailLevel = b.dataset.detail; saveLevel(store, detailLevel); pendingLive = `Detail level ${b.dataset.detail}`; }
  else if (b.hasAttribute("data-textdlg")) { leaveOpen = false; helpOpen = "text"; pendingLive = "Text size dialog opened"; }
  else if (b.hasAttribute("data-onboard-open")) { helpOpen = "onboard"; markOnboardSeen(store); pendingLive = ONBOARD_LIVE_OPEN; }   // [onboard] from How to play
  else if (b.hasAttribute("data-help-close")) { pendingLive = helpOpen === "onboard" ? ONBOARD_LIVE_CLOSE : "How to play closed"; helpOpen = false; }   // [onboard] wording
  else if (b.hasAttribute("data-reset-progress")) {
    if (!resetArmed) { resetArmed = true; pendingLive = "Tap again to reset progress for every case"; }
    else { resetArmed = false; progress = {}; clearProgress(store); pendingLive = "Progress reset"; }
  }
  else if (b.hasAttribute("data-banner-close")) { bannerOpen = false; pendingLive = "Tutorial closed"; }
  else if (b.hasAttribute("data-banner-more")) { bannerMore = !bannerMore; }
  else if (b.hasAttribute("data-leave")) { leaveOpen = true; pendingLive = resumeOk ? "Menu. Your progress is saved." : "Menu."; }
  else if (b.hasAttribute("data-leave-stay")) { leaveOpen = false; pendingLive = "Staying in the case"; }
  else if (b.hasAttribute("data-leave-confirm")) exitToMenu();   // [resume]
  else if (b.hasAttribute("data-motion")) { motion.toggle(); reducedMotion = motion.reduced; pendingLive = `Motion ${reducedMotion ? "reduced" : "on"}`; }   // [motion]
  else if (b.dataset.menuFilter) { menuSel = { ...menuSel, f: FILTERS.some(x => x[0] === b.dataset.menuFilter) ? b.dataset.menuFilter : "all" }; saveFilter(store, menuSel); returnSel = "#chip-" + menuSel.f; const ci = countInfo(cases, progress, menuSel, isTutorialCase, topicsOff); pendingLive = ci.shown === 0 ? "No cases match" : countText(ci.shown, ci.total, ci.hidden, menuSel.t); }   // [menu] W29-A   // [menufilter] focus stays on the clicked chip
  else if (b.hasAttribute("data-menu-topics")) { menuSel = { ...menuSel, t: !menuSel.t }; saveFilter(store, menuSel); returnSel = "#chip-topics"; const ci = countInfo(cases, progress, menuSel, isTutorialCase, topicsOff); pendingLive = announceText(menuSel.t, ci.shown === 0 ? "No cases shown" : countText(ci.shown, ci.total, ci.hidden, menuSel.t)); }   // [menu] W29-A polite count every toggle
  else if (b.hasAttribute("data-volume")) { audio.cycleVolume(); pendingLive = volumeLabel(audio.volume); }   // [sound] W25-A
  else if (b.hasAttribute("data-sound-captions")) { audio.setCaptions(!audio.captions); pendingLive = `Sound captions ${audio.captions ? "on" : "off"}`; }   // [sound] W25-A
  else if (b.hasAttribute("data-sound")) { audio.toggle(); pendingLive = `Sound ${audio.on ? "on" : "off"}`; }
  else if (b.hasAttribute("data-ambience")) {   // the pressure heartbeat rides along with the ambient drone
    audio.setAmbience(!audio.ambience); audio.setHeartbeat(audio.ambience); pendingLive = `Ambient drone ${audio.ambience ? "on" : "off"}`;
  }
  else if (b.dataset.textsize) { textSize = b.dataset.textsize; saveSize(store, textSize); applyReading(document.documentElement, textSize, wideSpacing); pendingLive = `Text size ${SIZE_LABELS[textSize]}`; }
  else if (b.hasAttribute("data-linespacing")) { wideSpacing = !wideSpacing; saveSpacing(store, wideSpacing); applyReading(document.documentElement, textSize, wideSpacing); pendingLive = `Wider line spacing ${wideSpacing ? "on" : "off"}`; }
  else if (b.hasAttribute("data-steady")) { const on = !steadyNow(); steadyOn = on; if (game) setSteady(game, on); saveSteady(store, on); pendingLive = `Steady mode ${on ? "on: wrong presents cost no hearts" : "off"}`; }   // [steady]
  else if (b.hasAttribute("data-readaloud")) { voice.setEnabled(!voice.enabled()); pendingLive = `Read aloud ${voice.enabled() ? "on" : "off"}`; if (voice.enabled() && screen === "play" && game) voiceParts = courtParts(); else autoKey = ""; }   // [voice]
  else if (b.dataset.textspeed) { textSpeed = b.dataset.textspeed; saveSpeed(store, textSpeed); pendingLive = `Text speed ${SPEED_LABELS[shownSpeed()]}`; }
  else if (b.dataset.step) { doAction(+b.dataset.step > 0 ? "next" : "prev"); }
  else if (b.hasAttribute("data-press")) doAction("press");
  else if (b.hasAttribute("data-hint")) doAction("hint");   // [hints]
  else if (b.hasAttribute("data-bark")) doAction("bark");
  else if (b.hasAttribute("data-fetch")) doAction("fetch");
  else if (b.hasAttribute("data-eyes")) doAction("eyes");
  else if (b.hasAttribute("data-evid")) doAction("evidence");
  else if (b.hasAttribute("data-record")) { presentMode = false; recordOpened = true; screen = "record"; pendingLive = "Court Record"; }
  else if (b.hasAttribute("data-casefile")) {   // open the Case file; from the Menu sheet, Back returns focus to Menu
    cfReturn = leaveOpen ? "[data-leave]" : focusSelector(b); leaveOpen = false; cfTab = "people"; screen = "casefile"; pendingLive = "Case file opened: People";
    render(b); const h = app.querySelector("#cf-title"); if (h) h.focus(); return;
  }
  else if (b.hasAttribute("data-aide")) {   // [aide] free review: no hearts, no Cass uses; Back returns to where the player was
    aideBack = screen === "casefile" ? "casefile" : "court";
    aideReturn = leaveOpen ? "[data-leave]" : aideBack === "casefile" ? "[data-aide]" : focusSelector(b);
    leaveOpen = false; aideOfferOn = false; aideLines = reviewWithAide(game).lines; screen = "aide"; pendingLive = aideAnnouncement(aideLines);
    render(b); const h = app.querySelector("#aide-title"); if (h) h.focus(); return;
  }
  else if (b.hasAttribute("data-aide-offer-no")) { aideOfferOn = false; pendingLive = "Not now."; }   // [aide] declined: not re-offered for this witness
  else if (b.hasAttribute("data-aide-offer-yes")) {   // [aide] accepted: the normal free review (tiered nudges)
    aideOfferOn = false; acceptAideOffer(game); aideBack = "court"; aideReturn = "[data-evid]";
    aideLines = reviewWithAide(game).lines; screen = "aide"; pendingLive = aideAnnouncement(aideLines);
    render(b); const h = app.querySelector("#aide-title"); if (h) h.focus(); return;
  }
  else if (b.hasAttribute("data-aide-close")) closeAide();
  else if (b.dataset.pin) { const [k, ...r] = b.dataset.pin.split(":"), on = togglePin(game, k, r.join(":")); pendingLive = on ? "Pinned" : "Unpinned"; }   // [notes]
  else if (b.hasAttribute("data-nb-clear")) { saveCaseNote(store, game.caseData.id, ""); pendingLive = "Note cleared"; }   // [notebook]
  else if (b.dataset.cfTab) { cfTab = cfTabKey(b.dataset.cfTab); pendingLive = `Case file: ${b.textContent}`; }
  else if (b.hasAttribute("data-casefile-close")) { screen = "play"; returnSel = cfReturn; pendingLive = "Back to the court"; }
  else if (b.hasAttribute("data-close-record")) { screen = "play"; pendingLive = "Back to the court"; }
  else if (b.dataset.present) handlePresent(b.dataset.present);
  else if (b.hasAttribute("data-continue")) {
    audio.event("continue"); hold = null; say("", "", "", false); typeNext = true;   // [motion]
    if (game.phase === "testimony") {   // next witness takes the stand: announce them
      const nw = currentWitness(game);
      pendingLive = `New witness: ${nw.name}, ${nw.role}. Statement 1 of ${nw.statements.length}: ${currentStatement(game).text}`;
    } else {   // [secondlook] W40-A focus lands on the offer or the first enabled verdict, not the heading
      if (game.phase === "verdict") returnSel = verdictArrivalFocus(game);
      pendingLive = game.phase === "verdict" ? `Closing argument. ${secondOffered(game) ? "A second look is offered. " : ""}Choose your verdict.` : "Case ended.";
    }
  }
  else if (b.hasAttribute("data-wrh")) { screen = "history"; wrhStep = 0; pendingLive = "What really happened"; }   // [history]
  else if (b.hasAttribute("data-wrh-back")) { screen = "play"; pendingLive = "Your ending"; }
  else if (b.dataset.verdict) { if (verdictLocks(game.caseData, modeNow(), performance(game))[b.dataset.verdict]) return; chooseVerdict(game, b.dataset.verdict); if (reviewing()) game.phase = "won"; pendingLive = `Verdict: ${game.verdict.label}. ${game.verdict.text}`; voiceParts = [{ who: "Narrator", text: `Verdict: ${game.verdict.label}. ${game.verdict.text}` }]; }   // [voice]
  else if (b.hasAttribute("data-retry")) { retryFromWitness(game); hold = null; screen = "play"; say("", "Back to the last witness. Take a breath."); audio.setTension(tensionFor(game)); }
  render(b);
});

// [notes] typing in a note box saves the text as it changes (no re-render, so the cursor stays put)
app.addEventListener("input", ev => {
  if (ev.target.dataset && "scInput" in ev.target.dataset) { savecode.sc.input = ev.target.value; return; }   // [savecode]
  if (ev.target.dataset && "nbNote" in ev.target.dataset && game) { saveCaseNote(store, game.caseData.id, ev.target.value); return; }   // [notebook]
  const n = ev.target.dataset && ev.target.dataset.note;
  if (!n || !game) return;
  const [k, ...r] = n.split(":"); setNote(game, k, r.join(":"), ev.target.value); syncResume();
});
// [savecode] choose-a-file import: read the file, then show the preview or the error
app.addEventListener("change", ev => {
  if (!ev.target.dataset || !("scFile" in ev.target.dataset)) return;
  savecode.readFile(ev.target.files && ev.target.files[0]).then(t => { pendingLive = t; render(null); const m = app.querySelector("[data-sc=\"confirm\"]") || app.querySelector("#sc-file"); if (m) m.focus(); });
});
document.addEventListener("keydown", ev => {
  if (ev.key === "Escape" && evDetail) { closeEvDetail(); return; }   // [touch]
  if (ev.key === "Escape" && leaveOpen) { leaveOpen = false; pendingLive = "Staying in the case"; render(app.querySelector("[data-leave-stay]")); return; }
  if (ev.key === "Escape" && screen === "aide" && !helpOpen && !leaveOpen) { closeAide(); render(); return; }   // [aide]
  if (ev.key === "Escape" && screen === "record" && !helpOpen && !leaveOpen) { screen = "play"; presentMode = false; pendingLive = "Back to the court"; render(); return; }   // [resume]
  if (ev.key === "Escape" && screen === "casefile" && !helpOpen && !leaveOpen) { screen = "play"; returnSel = cfReturn; pendingLive = "Back to the court"; render(); return; }
  if (ev.key === "Escape" && helpOpen) { pendingLive = helpOpen === "onboard" ? ONBOARD_LIVE_CLOSE : "How to play closed"; helpOpen = false;   /* [onboard] */ render(app.querySelector("[data-help-close]")); return; }
  // [resume] Escape on the court (nothing else open) opens the Menu sheet: Save and exit lives there.
  if (ev.key === "Escape" && screen === "play" && game && (game.phase === "testimony" || game.phase === "verdict") && !helpOpen) {
    returnSel = "[data-leave]"; leaveOpen = true; pendingLive = resumeOk ? "Menu. Your progress is saved." : "Menu."; render(); return;
  }
  if ((helpOpen || leaveOpen || evDetail || screen === "gate" || screen === "left") && ev.key === "Tab") {   // keep Tab inside the open dialog (and the 18+ gate)
    const items = [...app.querySelectorAll(".dialog button:not(:disabled), .dialog input:not(:disabled), .dialog textarea:not(:disabled), .gate button:not(:disabled)")];
    const first = items[0], last = items[items.length - 1];
    if (!items.includes(document.activeElement)) { ev.preventDefault(); (ev.shiftKey ? last : first).focus(); }
    else if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
    else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    return;
  }
  if (screen === "intro" && intro && !helpOpen && !leaveOpen && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {   // [introflow]
    const onCtl = /^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(ev.target.tagName);
    if (ev.key === "Escape" && !atMission(intro)) { introSkipNow(); render(); return; }
    if (ev.key === "Escape" && intro.replay) { closeIntro(); render(); return; }
    if (!atMission(intro) && (ev.key === "ArrowRight" || (!onCtl && (ev.key === "Enter" || ev.key === " ")))) {
      ev.preventDefault(); if (capTimer && ev.key !== "ArrowRight") finishCaption(); else introAdvance(); return;
    }
    if (!atMission(intro) && ev.key === "ArrowLeft" && intro.page > 0) { ev.preventDefault(); finishCaption(); introPrev(intro); pendingLive = pageAnnouncement(introCase(), intro); render(); return; }
  }
  if (ev.key === "Enter" && !/^(BUTTON|A)$/.test(ev.target.tagName) && (reactions.skipText() || typer)) { stopTyping(); return; }   // Enter skips typing ([react] and the breakdown text wait)
  if (helpOpen || leaveOpen || screen !== "play" || !game || game.phase !== "testimony" || hold || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) return;
  const a = String(ev.key).toLowerCase() === HINT_KEY && canHint(game) ? "hint" : keyAction(ev.key); if (!a) return;   // [hints] H
  ev.preventDefault();
  flash = ""; doAction(a); render();
});

// Dev shortcuts for screenshots (not linked anywhere in the UI):
//   ?play=0 jumps into case 0 (&flash=1 shows the flash, &banner=1 the tutorial banner, &help=1 the guide)
//   ?screen=menu|warning|record|verdict|end   ?w=375 narrows the page to a phone width
const qs = new URLSearchParams(location.search);
if (qs.has("w")) app.style.maxWidth = `${+qs.get("w")}px`;
if (qs.has("play") && cases[+qs.get("play")]) {
  caseIdx = +qs.get("play"); game = makeGame(cases[caseIdx]); screen = "play";
  bannerOpen = qs.has("banner"); helpOpen = qs.has("textdlg") ? "text" : qs.has("help");
  say("", para(game.caseData.intro), qs.has("flash") ? "OBJECTION!" : "", false);
}
if (!game && qs.has("textdlg")) helpOpen = "text";   // ?textdlg=1 opens the Text size dialog over the menu
if (game && qs.has("stmt")) { game.stmtIdx = +qs.get("stmt"); say("", "", "", false); }   // ?stmt=N shows statement N (e.g. a dramatized one)
if (game && qs.has("explain")) {   // ?explain=1 solves the first witness so the Continue state shows
  for (const st of currentWitness(game).statements) {
    if (!st.contradictedBy) continue;
    game.stmtIdx = currentWitness(game).statements.indexOf(st);
    const ev = game.caseData.evidence.find(e => e.id === st.contradictedBy);
    if (!game.unlocked.includes(ev.id)) game.unlocked.push(ev.id);
    handlePresent(ev.id);
  }
}
if (qs.get("screen") === "warning") screen = "warning";
if (!ageOk && qs.get("nogate") !== "1") { screen = "gate"; helpOpen = false; }   // [detail] first-run 18+ gate; ONLY ?nogate=1 skips it (dev/QA). Any other query string still shows the gate
if (qs.has("mode")) playMode = qs.get("mode");   // [history] &mode=review|free for screenshots
// [introflow] ?intro=N opens case N's comic intro (&ipage=K jumps to page K, &all=1 reveals the whole page)
if (qs.has("intro") && cases[+qs.get("intro")]) {
  caseIdx = +qs.get("intro"); game = null; roleChoose = hasRoles(cases[caseIdx]); openIntro("start");   // [roles] a role case shows the role cards
  intro.page = Math.max(0, Math.min(intro.pages.length - 1, +(qs.get("ipage") || 0)));
  const pg = intro.pages[intro.page]; intro.shown = qs.has("all") || pg.kind !== "panels" ? (pg.panels ? pg.panels.length : 1) : 1;
  pendingLive = "";
}
// [scene] ?scene=4 opens case 4's investigation scene (&sniff=N uses N sniffs, &inspect=all searches every visible spot)
if (qs.has("scene") && cases[+qs.get("scene")] && sceneFor(cases[+qs.get("scene")].id)) {
  caseIdx = +qs.get("scene"); openScene();
  for (let k = 0; k < +(qs.get("sniff") || 0); k++) sceneSniff(sceneState);
  if (qs.get("inspect") === "all") sceneState.scene.hotspots.filter(h => !h.hidden || sceneState.revealed.includes(h.id)).forEach(h => sceneInspect(sceneState, game, h.id));
}
if (game && qs.has("casefile")) { screen = "casefile"; cfTab = cfTabKey(qs.get("cftab")); }   // ?play=0&casefile=1[&cftab=timeline|notes|sources]
if (game && qs.has("aideoffer")) {   // [aide] ?play=0&aideoffer=1 shows MD's offer (2 wrong presents on statements 1 and 2; screenshots only)
  for (let k = 0; k < 2; k++) { game.stmtIdx = k; const s = currentStatement(game), id = game.unlocked.find(e => !acceptedEvidence(s).includes(e)); if (id) present(game, id); }
  game.stmtIdx = 0; say("", "", "", false); aideOfferOn = offerAide(game);
}
if (game && qs.has("aide")) { for (let k = 0; k < Math.max(1, +qs.get("aide") || 1); k++) aideLines = reviewWithAide(game).lines; screen = "aide"; }   // [aide] ?play=0&aide=1 (2 = second review)
if (qs.get("screen") === "record" || qs.get("screen") === "verdict" || qs.get("screen") === "end" || qs.get("screen") === "history") {
  const vi = cases.findIndex(c => c.verdictOptions);
  caseIdx = qs.get("screen") === "record" ? 0 : qs.has("case") && cases[+qs.get("case")] ? +qs.get("case") : Math.max(0, vi);
  game = makeGame(cases[caseIdx]);
  if (qs.get("screen") === "record") { screen = "record"; presentMode = true; }
  else { screen = "play"; game.phase = "verdict"; if (qs.get("screen") === "end" || qs.get("screen") === "history") { const rv = playMode === "review" && hasHistory(game.caseData) ? game.caseData.history.realVerdict : null; chooseVerdict(game, rv || (cases[caseIdx].verdictOptions.some(o => o.id === qs.get("verdict")) ? qs.get("verdict") : cases[caseIdx].verdictOptions[0].id)); if (rv) game.phase = "won"; } if (qs.get("screen") === "history") { screen = "history"; wrhStep = +(qs.get("step") || 0); } }
}
// "More" cue: when the dialogue text overflows and is not scrolled to its end, fade its bottom edge.
function updateMore() {
  const t = app.querySelector(".dialogue .text"), d = t && t.parentNode;
  const over = el => el.scrollHeight > el.clientHeight + 4, more = el => over(el) && el.scrollTop + el.clientHeight < el.scrollHeight - 4;
  if (d) d.classList.toggle("more", more(t));
  if (t) { if (over(t)) { t.tabIndex = 0; t.setAttribute("role", "region"); t.setAttribute("aria-label", "Dialogue (scrollable)"); } else { t.removeAttribute("tabindex"); t.removeAttribute("role"); t.removeAttribute("aria-label"); } }
  app.querySelectorAll(".scrollwrap").forEach(w => {
    const sc = w.querySelector(".scroll");
    w.classList.toggle("more", !!sc && more(sc));
    if (sc) { if (over(sc)) { sc.tabIndex = 0; sc.setAttribute("role", "region"); sc.setAttribute("aria-label", "Scrollable text"); } else { sc.removeAttribute("tabindex"); sc.removeAttribute("role"); sc.removeAttribute("aria-label"); } }
  });
}
setInterval(() => { if (!document.hidden) updateMore(); }, 200);
app.addEventListener("scroll", updateMore, true);
// A missing/broken cast image becomes the silhouette bust.
app.addEventListener("error", ev => {
  const t = ev.target;
  if (t && t.matches && t.matches("img[data-bust]")) t.outerHTML = placeholderCardSvg(t.dataset.name, t.dataset.role);   // [present] W32-A
  if (t && t.matches && t.matches("img[data-evicon]")) t.closest(".ev-icon").innerHTML = fallbackIconSvg(t.dataset.cat);
  if (t && t.matches && t.matches("img[data-alert]")) {   // Cass alert render missing: stay goofy, silently, for this page load
    alertStatus = alertStatusAfter(alertStatus, "error");
    const f = t.closest(".cass-frame"); if (f) f.classList.remove("alerting", "ready");
    t.remove();
  }
}, true);
app.addEventListener("load", ev => {   // the alert render loaded: from now on the goofy base may fade out under it
  const t = ev.target;
  if (t && t.matches && t.matches("img[data-alert]")) { alertStatus = alertStatusAfter(alertStatus, "load"); const f = t.closest(".cass-frame"); if (f) f.classList.add("ready"); }
}, true);
// --- [touch] phone gestures (src/touch.js): swipe the dialogue for Next / Prev, swipe the comic intro, tap or
// long-press evidence for its detail sheet. Every gesture presses the same on-screen button, so nothing new to learn.
function pressButton(sel) { const nb = app.querySelector(sel); if (!nb || nb.disabled) return false; nb.click(); return true; }
function tapAdvance() {   // a real tap on the dialogue (typing already finished): Continue, else Next statement
  if (screen !== "play" || !game || helpOpen || leaveOpen) return;
  const sel = window.getSelection && String(window.getSelection() || ""); if (sel) return;   // the player is selecting text
  for (const t of [app.querySelector(".dialogue .text"), app.querySelector(".court.tut .mid")]) {   // unread text below: show it first
    const top = t ? unreadScroll(t) : null;
    if (top !== null) { t.scrollTop = top; updateMore(); return; }
  }
  if (hold) pressButton("[data-continue]"); else if (game.phase === "testimony") pressButton('[data-step="1"]');
}
function openEvDetail(id) {
  if (!game || !courtRecord(game).some(e => e.id === id)) return;
  evDetail = id;
  const e = courtRecord(game).find(x => x.id === id); pendingLive = `${e.name}. ${e.desc}`;
  render(null); restoreFocus(null);
}
function closeEvDetail() { const id = evDetail; evDetail = null; pendingLive = "Court Record"; render(null); const b = app.querySelector(`[data-evd="${CSS.escape(id || "")}"]`); if (b) b.focus({ preventScroll: true }); }
function evDetailDialog() {
  const e = game && courtRecord(game).find(x => x.id === evDetail);
  return evidenceDetailHtml(e, { esc, iconHtml: e ? evidenceIconHtml(evManifest, game.caseData.id, e) : "", presenting: presentMode, pinHtml: e ? pinButtonHtml(game, "e", e.id) : "" });
}
function warmCaseArt() {   // the background of the case being opened (and its scene) only
  const c = cases[caseIdx]; if (!c) return;
  warmImage(backgroundArt(manifest, c), undefined, "high");   // the court background is first-paint art
  const sc = sceneFor(c.id); if (sc && sc.background) warmImage(backgroundArt(manifest, { background: sc.background }));
}
const gestureZone = t => {
  if (!t || !t.closest || helpOpen || leaveOpen || evDetail || t.closest("button, a, summary, input, select, textarea, .coach")) return null;
  if (screen === "play" && game && t.closest(".dialogue")) return "dialogue";
  if (screen === "intro" && intro && t.closest("[data-intro-stage]")) return "intro";
  if (screen === "record" && t.closest(".ev-item[data-ev]")) return "evidence";
  return null;
};
attachGestures(app, {
  zone: gestureZone,
  onSwipe(dir, zone) {
    const d = swipeStep(dir);
    if (zone === "dialogue" && !hold && game.phase === "testimony") return pressButton(d > 0 ? '[data-step="1"]' : '[data-step="-1"]');
    if (zone === "intro" && !atMission(intro)) return pressButton(d > 0 ? "[data-intro-next]" : "[data-intro-prev]");
    return false;
  },
  onLongPress(zone, target) {
    if (zone !== "evidence") return false;
    const it = target.closest(".ev-item[data-ev]"); if (!it) return false;
    openEvDetail(it.dataset.ev); return true;
  },
});
render(null);
// [poses] Optional pose art: only files listed in assets/characters/poses.json are preloaded; each one that loads
// replaces its v3 stand-in on the next refresh, a failed one is never used.
let artRefresh = null;
// [touch] First paint: the court stage's own images (background, witness, Jeri) go first; the big pose preload waits
// until they have loaded (4 s cap) and the browser is idle. Off the court it just waits for idle.
function afterStagePaint(cb) {
  const sb = screen === "play" && game && app.querySelector(".stagebox");
  if (!sb) { onIdle(cb); return; }
  const imgs = [...sb.querySelectorAll("img.bust-img, .slot.player img.expr.on")];
  const bg = backgroundArt(manifest, game.caseData);
  if (bg) { const im = new Image(); im.fetchPriority = "high"; im.decoding = "async"; im.src = bg; imgs.push(im); }   // same URL as the CSS background
  whenImagesSettled(imgs, () => onIdle(cb));
}
let manifestReady = null;   // set below: the cast manifest has arrived and the stage has been redrawn with it
loadArtState().then(st => {
  art = st;
  const go = () => afterStagePaint(() => preloadQueue(preloadList(st), (u, e) => {   // [touch] a few at a time, async decode
    art = artAfter(art, u, e);
    clearTimeout(artRefresh);
    artRefresh = setTimeout(() => {
      if (screen === "play" && game && !["verdict", "won", "lost"].includes(game.phase) || hold) { const sb = app.querySelector(".stagebox"); if (sb) { sb.outerHTML = stageHtml(); applyPose(); } }
      else if (screen === "history" && game && comicCharKey() !== shownComicKey) refreshHistory();   // [history] only when Jeri / Cass art changed
      else if (screen === "menu" || (!game && screen !== "warning")) { const h = app.querySelector(".hero .hero-img"); if (h) h.src = resolveExpression("neutral", art, outfitFor("field")); }
    }, 60);
  }));
  Promise.resolve(manifestReady).then(go, go);   // wait for the stage to hold its witness bust before timing its paint
});
loadEvidenceManifest().then(m => {   // optional evidence icons; failure leaves the drawn fallbacks
  evManifest = m;
  if (screen === "record" && game) { const sc = app.querySelector(".scroll"), top = sc ? sc.scrollTop : 0; render(); const n = app.querySelector(".scroll"); if (n) n.scrollTop = top; }
  refreshHistory();   // [history]
  if (screen === "intro" && intro) render(app.contains(document.activeElement) ? document.activeElement : null);   // [introflow] evidence art
});
manifestReady = loadManifest().then(m => {   // optional cast art; failure leaves the silhouettes in place
  manifest = m;
  warmCaseArt();   // [touch] only the case on screen (not every case's background at boot)
  if (game && screen === "play" && !hold && ["verdict", "won", "lost"].includes(game.phase)) render(null);   // judge bust for the verdict screen
  const sb = app.querySelector(".stagebox");
  if (sb && game && screen === "play") sb.outerHTML = stageHtml();
  if (screen === "scene" && sceneState) render(null);   // [scene] background art arrived
  if (screen === "intro" && intro) render(app.contains(document.activeElement) ? document.activeElement : null);   // [introflow] panel art arrived
  if (game && (screen === "casefile" || screen === "aide")) render(app.contains(document.activeElement) ? document.activeElement : null);   // case file busts
  refreshHistory();
});
// [history] comic art arrived (cast / evidence manifests): redraw the What really happened screen, keeping the scroll.
function refreshHistory() {
  if (screen !== "history" || !game) return;
  const sc = app.querySelector(".scroll"), top = sc ? sc.scrollTop : 0;
  render(app.contains(document.activeElement) ? document.activeElement : null);
  const n = app.querySelector(".scroll"); if (n) n.scrollTop = top;
}
