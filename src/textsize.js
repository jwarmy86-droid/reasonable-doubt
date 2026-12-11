// Reading options: text size (Standard / Large / Largest) and wider line spacing. Pure (no DOM except applyReading);
// storage helpers take a Storage-like object and swallow every error (blocked storage keeps the defaults).
export const SIZE_KEY = "rd_textsize";
export const SPACING_KEY = "rd_linespacing";
export const SIZES = ["standard", "large", "largest"];
export const DEFAULT_SIZE = "standard";
export const SIZE_LABELS = { standard: "Standard", large: "Large", largest: "Largest" };
// Multiplier for the root font size (every size in the CSS is rem based, so one number scales the whole game).
export const SIZE_SCALE = { standard: 1, large: 1.2, largest: 1.4 };

export const parseSize = v => (SIZES.includes(v) ? v : DEFAULT_SIZE);
export const parseSpacing = v => v === "wide" || v === true;

export function loadSize(storage) {
  try { return parseSize(storage && storage.getItem(SIZE_KEY)); } catch (e) { return DEFAULT_SIZE; }
}
export function saveSize(storage, size) {
  try { if (storage) storage.setItem(SIZE_KEY, parseSize(size)); return true; } catch (e) { return false; }
}
export function loadSpacing(storage) {
  try { return parseSpacing(storage && storage.getItem(SPACING_KEY)); } catch (e) { return false; }
}
export function saveSpacing(storage, wide) {
  try { if (storage) storage.setItem(SPACING_KEY, wide ? "wide" : "normal"); return true; } catch (e) { return false; }
}

// Read aloud (src/voice.js): optional speech for sighted players. Off unless the stored value is "on".
export const READALOUD_KEY = "rd_readaloud";
export function loadReadAloud(storage) {
  try { return !!storage && storage.getItem(READALOUD_KEY) === "on"; } catch (e) { return false; }
}
export function saveReadAloud(storage, on) {
  try { if (storage) storage.setItem(READALOUD_KEY, on ? "on" : "off"); return true; } catch (e) { return false; }
}

// Puts the settings on <html> (data-textsize / data-spacing); style.css reads them. Safe to call before first paint.
export function applyReading(root, size, wide) {
  if (!root || !root.setAttribute) return;
  root.setAttribute("data-textsize", parseSize(size));
  root.setAttribute("data-spacing", wide ? "wide" : "normal");
}

// [a11y] Text size on the 18+ gate itself, so a low-vision player can enlarge the very first screen before confirming.
// Same data-textsize buttons and handler as the Options dialog; gateHtml() (src/detail.js) is left untouched and this string is spliced in.
export function gateReadingHtml(size = DEFAULT_SIZE) {
  const cur = parseSize(size);
  return `<div class="speed reading gate-reading" role="group" aria-labelledby="gate-size-label"><span class="speed-label" id="gate-size-label">Text size</span><div class="speed-opts">`
    + SIZES.map(s => `<button data-textsize="${s}" aria-pressed="${cur === s}">${SIZE_LABELS[s]}</button>`).join("") + `</div></div>`;
}
export function withGateReading(html, size) {
  const at = String(html).indexOf('<div class="row"><button data-gate-yes');
  return at < 0 ? String(html) : html.slice(0, at) + gateReadingHtml(size) + html.slice(at);
}
