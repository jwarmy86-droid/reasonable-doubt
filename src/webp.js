// Sprite WebP preference, in ONE place. The code keeps naming sprites as .png (source art, tests, poses.json);
// in the browser every <img>/Image() src under assets/cast or assets/characters is rewritten to its .webp twin
// (tools/art/to_webp.py), and a failed .webp load retries the original .png once. Hooks: HTML strings set via
// innerHTML / outerHTML / insertAdjacentHTML, the img .src setter (covers new Image()), and a capture-phase
// error listener. Pure helper webpUrl() is unit tested; installWebp() does nothing without a DOM.
const SPRITE = /^(?!.*\/src\/)(assets\/(?:cast|characters)\/[^"'?#]*)\.png$/i;
export const webpUrl = u => (typeof u === "string" ? u.replace(SPRITE, "$1.webp") : u);
export const pngUrl = u => (typeof u === "string" ? u.replace(/\.webp$/i, ".png") : u);
// Rewrites src="assets/...png" attributes inside an HTML string.
export const webpHtml = h => (typeof h === "string" && h.includes(".png") ? h.replace(/(\ssrc=)(["'])(assets\/[^"']*?\.png)\2/gi, (m, a, q, u) => a + q + webpUrl(u) + q) : h);

export function installWebp(win = typeof window !== "undefined" ? window : null) {
  if (!win || !win.document || win.__webpInstalled) return false;
  win.__webpInstalled = true;
  const wrap = (proto, prop, fix) => {
    const d = proto && Object.getOwnPropertyDescriptor(proto, prop);
    if (d && d.set) Object.defineProperty(proto, prop, { ...d, set(v) { d.set.call(this, fix(v)); } });
  };
  wrap(win.Element.prototype, "innerHTML", webpHtml);
  wrap(win.Element.prototype, "outerHTML", webpHtml);
  const ins = win.Element.prototype.insertAdjacentHTML;
  win.Element.prototype.insertAdjacentHTML = function (pos, h) { return ins.call(this, pos, webpHtml(h)); };
  const sd = Object.getOwnPropertyDescriptor(win.HTMLImageElement.prototype, "src");
  if (sd && sd.set) Object.defineProperty(win.HTMLImageElement.prototype, "src", { ...sd, set(v) {
    const w = webpUrl(v);
    if (w !== v) {   // detached Image() preloads have no document listener: retry the PNG once, before the page's own handlers
      this.addEventListener("error", e => { if (/\.webp(\?|$)/i.test(this.getAttribute("src") || "")) { e.stopImmediatePropagation(); sd.set.call(this, v); } }, { capture: true, once: true });
    }
    sd.set.call(this, w);
  } });
  // Images parsed from HTML: a missing .webp retries the .png once; the page's own onerror (SVG fallback) only sees a PNG failure.
  win.document.addEventListener("error", e => {
    const t = e.target;
    if (!t || t.tagName !== "IMG") return;
    const s = t.getAttribute("src") || "";
    if (/^assets\/(cast|characters)\/.*\.webp$/i.test(s)) { e.stopImmediatePropagation(); t.setAttribute("src", pngUrl(s)); }
  }, true);
  return true;
}
