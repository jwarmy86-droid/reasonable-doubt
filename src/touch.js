// [touch] Phone gestures: swipe left/right, tap, long-press. Pure classifiers (tested in test/touch.test.js) plus one
// delegated pointer listener. Buttons keep working as before; gestures are extra ways to reach the same buttons.
export const SWIPE_MIN_PX = 50;      // horizontal travel needed for a swipe
export const SWIPE_RATIO = 1.5;      // |dx| must beat |dy| by this much (a vertical scroll is never a swipe)
export const SWIPE_MAX_MS = 800;     // slower drags are reading / selecting, not swiping
export const TAP_SLOP_PX = 10;       // a finger may wobble this much and still be a tap
export const TAP_MAX_MS = 500;
export const LONG_PRESS_MS = 450;

// "left" (finger moved left: next), "right" (previous) or null.
export function classifySwipe({ dx = 0, dy = 0, dt = 0 } = {}, o = {}) {
  const min = o.min ?? SWIPE_MIN_PX, ratio = o.ratio ?? SWIPE_RATIO, max = o.maxMs ?? SWIPE_MAX_MS;
  if (!Number.isFinite(dx) || !Number.isFinite(dy) || !(dt >= 0) || dt > max) return null;
  if (Math.abs(dx) < min || Math.abs(dx) <= Math.abs(dy) * ratio) return null;
  return dx < 0 ? "left" : "right";
}
// Swipe direction -> game step: left = next (+1), right = previous (-1), none = 0.
export const swipeStep = dir => (dir === "left" ? 1 : dir === "right" ? -1 : 0);
export function isTap({ dx = 0, dy = 0, dt = 0 } = {}) { return Math.hypot(dx, dy) <= TAP_SLOP_PX && dt >= 0 && dt <= TAP_MAX_MS; }
export function isLongPress({ dx = 0, dy = 0, dt = 0 } = {}) { return Math.hypot(dx, dy) <= TAP_SLOP_PX && dt >= LONG_PRESS_MS; }

// Gestures (swipe, tap-to-advance, long-press) are for fingers and pens only; a mouse behaves exactly as on desktop.
export const isFinger = type => type === "touch" || type === "pen";
let lastType = "";
export const lastPointerType = () => lastType;   // pointerType of the most recent pointerdown anywhere on the root
const hasSelection = () => { try { return !!(globalThis.getSelection && String(globalThis.getSelection() || "")); } catch (e) { return false; } };
// Delegated gestures on root. zone(target) names the area under the finger ("dialogue", "intro", "evidence") or null.
// onSwipe(dir, zone, target) / onLongPress(zone, target) return true when they acted: the click that follows is swallowed.
export function attachGestures(root, { zone, onSwipe = () => false, onLongPress = () => false, now = () => Date.now(), setTimer = setTimeout, clearTimer = clearTimeout } = {}) {
  let start = null, timer = null, swallowUntil = 0;
  const reset = () => { if (timer) clearTimer(timer); timer = null; start = null; };
  const down = ev => {
    lastType = ev.pointerType || "";
    swallowUntil = 0;   // a new touch: only the click of the gesture that swiped is swallowed, never the next tap
    if (ev.isPrimary === false || !isFinger(lastType)) return;   // mouse: drag-select and double-click stay as on desktop
    reset();
    const z = zone(ev.target);
    if (!z) return;
    start = { x: ev.clientX, y: ev.clientY, t: now(), z, target: ev.target, moved: false };
    timer = setTimer(() => {
      timer = null;
      if (start && !start.moved && onLongPress(start.z, start.target)) { swallowUntil = now() + 700; start = null; }
    }, LONG_PRESS_MS);
  };
  const move = ev => {
    if (!start) return;
    if (Math.hypot(ev.clientX - start.x, ev.clientY - start.y) > TAP_SLOP_PX) { start.moved = true; if (timer) { clearTimer(timer); timer = null; } }
  };
  const up = ev => {
    if (!start) return;
    const s = start; reset();
    if (hasSelection()) return;   // the finger was selecting text, not swiping
    const dir =classifySwipe({ dx: ev.clientX - s.x, dy: ev.clientY - s.y, dt: now() - s.t });
    if (dir && onSwipe(dir, s.z, s.target)) swallowUntil = now() + 400;
  };
  const click = ev => { if (now() < swallowUntil) { swallowUntil = 0; ev.preventDefault(); ev.stopPropagation(); } };
  const menu = ev => { if (zone(ev.target) === "evidence") ev.preventDefault(); };   // long-press on a phone: no image "Save as" sheet
  root.addEventListener("pointerdown", down);
  root.addEventListener("pointermove", move);
  root.addEventListener("pointerup", up);
  root.addEventListener("pointercancel", reset);
  root.addEventListener("click", click, true);
  root.addEventListener("contextmenu", menu);
  return () => {
    reset();
    root.removeEventListener("pointerdown", down); root.removeEventListener("pointermove", move); root.removeEventListener("pointerup", up);
    root.removeEventListener("pointercancel", reset); root.removeEventListener("click", click, true); root.removeEventListener("contextmenu", menu);
  };
}

// Tap on a dialogue with unread text below: the next scrollTop (one box height, a line of overlap), or null when all
// of it has been seen and the tap may advance. Accepts an element or {scrollTop, clientHeight, scrollHeight}.
export function unreadScroll({ scrollTop = 0, clientHeight = 0, scrollHeight = 0 } = {}) {
  if (!(clientHeight > 0) || scrollTop + clientHeight >= scrollHeight - 4) return null;
  return Math.min(scrollHeight - clientHeight, scrollTop + Math.max(24, clientHeight - 24));
}

// Evidence detail sheet (tap / long-press an item in the Court Record). esc = HTML escaper, iconHtml = the item's icon.
export function evidenceDetailHtml(e, { esc, iconHtml = "", presenting = false, pinHtml = "" } = {}) {
  if (!e) return "";
  return `<div class="overlay evd-overlay" data-overlay><div class="dialog evd" role="dialog" aria-modal="true" aria-labelledby="evd-title">
    <div class="evd-art" aria-hidden="true">${iconHtml}</div><h2 id="evd-title">${esc(e.name)}</h2><p class="evd-desc">${esc(e.desc)}</p>
    <div class="row evd-actions">${pinHtml}${presenting ? `<button data-present="${esc(e.id)}" class="primary" aria-label="Present ${esc(e.name)}">Present</button>` : ""}<button data-evd-close${presenting ? "" : ' class="primary"'}>Close</button></div></div></div>`;
}

// Image decode hints for everything just drawn: decode off the main thread; long lists load their icons on demand.
export function tuneImages(root) {
  if (!root || !root.querySelectorAll) return;
  for (const im of root.querySelectorAll("img:not([decoding])")) im.decoding = "async";
  for (const im of root.querySelectorAll(".ev-item img:not([loading])")) im.loading = "lazy";
}

// Warm one image (the case's own background) instead of every case's at boot. Remembers what it already asked for.
const warmed = new Set();
// priority "high" asks the browser to fetch it ahead of other images (the court background on first paint).
export function warmImage(url, ImageCtor = globalThis.Image, priority = "") {
  if (!url || warmed.has(url) || typeof ImageCtor !== "function") return false;
  warmed.add(url);
  const im = new ImageCtor(); im.decoding = "async"; if (priority) im.fetchPriority = priority; im.src = url;
  return true;
}

// Run cb once every image in imgs has loaded or failed (or after timeoutMs, whichever comes first). Images that are
// already complete count as done. Used to hold the background preload until the court stage has painted.
export function whenImagesSettled(imgs, cb, { timeoutMs = 4000, setTimer = setTimeout, clearTimer = clearTimeout } = {}) {
  const wait = [...(imgs || [])].filter(im => im && !im.complete);
  let left = wait.length, fired = false, timer = null;
  const fire = () => { if (fired) return; fired = true; if (timer !== null) clearTimer(timer); cb(); };
  if (!left) { fire(); return 0; }
  const one = () => { if (--left <= 0) fire(); };
  for (const im of wait) { im.addEventListener("load", one, { once: true }); im.addEventListener("error", one, { once: true }); }
  timer = setTimer(fire, timeoutMs);
  return wait.length;
}
// Run cb when the browser is idle (requestIdleCallback where it exists, else a short timeout).
export function onIdle(cb, { timeoutMs = 1500, ric = globalThis.requestIdleCallback, setTimer = setTimeout } = {}) {
  if (typeof ric === "function") ric(() => cb(), { timeout: timeoutMs }); else setTimer(cb, 200);
}

// Preload a list a few images at a time (phones choke on ~60 parallel decodes at boot). onDone(url, "load" | "error").
export function preloadQueue(urls, onDone, { concurrency = 4, ImageCtor = globalThis.Image } = {}) {
  if (typeof ImageCtor !== "function") return 0;
  const list = [...urls];
  let i = 0;
  const next = () => {
    if (i >= list.length) return;
    const u = list[i++], im = new ImageCtor();
    im.decoding = "async";
    im.onload = () => { onDone(u, "load"); next(); };
    im.onerror = () => { onDone(u, "error"); next(); };
    im.src = u;
  };
  for (let k = 0; k < Math.min(concurrency, list.length); k++) next();
  return list.length;
}

// [phone] W22-A: the smallest comfortable touch target in CSS px, and a pure check used by tests and QA.
export const MIN_TOUCH_PX = 44;
export const isTouchTarget = ({ width = 0, height = 0 } = {}) => width >= MIN_TOUCH_PX && height >= MIN_TOUCH_PX;
