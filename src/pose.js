// Cass's corner portrait: a short "alert" pose after Bark, Fetch or Eyes. Pure helpers (no DOM) so they unit test.
// The alert render may not exist yet: once it fails to load, the status becomes "failed" and Cass simply stays goofy.
export const ALERT_MS = 1200;        // how long the alert pose stays up
export const ALERT_FADE_MS = 150;    // crossfade length (the CSS transition uses the same value)
export const ALERT_ACTIONS = ["bark", "fetch", "eyes"];

// Which pose an action should show. status: "unknown" | "ok" | "failed".
export function cassPoseFor(action, { reducedMotion = false, status = "unknown", hasAlert = true } = {}) {
  if (!ALERT_ACTIONS.includes(action) || reducedMotion || !hasAlert || status === "failed") return "goofy";
  return "alert";
}

// Load status after an image event ("load" | "error"); a failure is permanent for this page load.
export function alertStatusAfter(status, event) {
  if (status === "failed") return "failed";
  return event === "error" ? "failed" : event === "load" ? "ok" : status;
}

// Companion frame html. p = PORTRAITS.cass; alert = draw the alert overlay; on = overlay visible now;
// ready = the alert image is known to have loaded (only then does the goofy base fade out, so the frame is never empty).
// The alert <img> is only in the DOM while the pose is wanted; after a failed load it is never drawn again.
export function cassFrameHtml(p, { alert = false, on = false, ready = false } = {}) {
  const a = alert && p.alert ? p.alert : null;
  const base = `<img class="base" src="${p.src}" alt="${p.alt}" style="object-position:${p.pos}" onerror="this.onerror=null;this.src='${p.fallback}'">`;
  const over = a ? `<img class="alert" data-alert src="${a.src}" alt="" aria-hidden="true" style="--zoom:${a.zoom};--origin:${a.origin};object-position:${a.pos || p.pos}">` : "";
  const cls = "frame sprite cass-frame" + (a && on ? " alerting" : "") + (a && ready ? " ready" : "");
  return `<span class="${cls}" style="--zoom:${p.zoom};--origin:${p.origin}">${base}${over}</span>`;
}
