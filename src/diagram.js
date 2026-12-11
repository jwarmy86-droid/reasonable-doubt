// Case diagrams (W1-C): pure functions that return SVG strings. No DOM, no network.
//   bodyDiagram(spec)  forensic-form pictogram with numbered wound markers + legend table
//   sceneDiagram(spec) top-down floor plan with furniture, evidence markers, scale bar, north arrow
//   diagramLegend(spec, kind) plain HTML <ol> of the same facts, for screen readers / text fallback
// Style rules (Art Director): flat grey outline, NO face/hair/skin/shading/gradients/blood.
// Blood-red appears ONLY on numbered markers. Anything inferred is dashed and labelled "reconstruction".
// Colours come from CSS variables via classes in src/diagram.css (load it next to src/style.css).
// Text is 16 units in the viewBox; the viewBox is kept narrow so it stays 16px+ on a phone.

export const DIAGRAM_VERSION = 1;
const LINE = 20;
let uidCounter = 0;   // unique aria ids per SVG so several diagrams can share a page
const nextUid = () => "dg" + (++uidCounter);
const NO_RECORD = "NO RECORD CITED";   // a wound/marker with no source is flagged visibly

// Escape text for use in SVG/HTML text and attribute values.
export function esc(v) {
  return String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
const num = (v, d = 0) => (v !== null && v !== "" && v !== undefined && Number.isFinite(Number(v)) ? Number(v) : d);
const r1 = n => Math.round(n * 10) / 10;

// Wrap text to roughly `max` characters per line (no DOM measuring available).
function wrap(text, max) {
  const words = String(text ?? "").split(/[ \t\n]+/).filter(Boolean), lines = [];
  let cur = "";
  for (const w of words) {
    if (cur && (cur + " " + w).length > max) { lines.push(cur); cur = w; } else cur = cur ? cur + " " + w : w;
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [""];
}
const tspans = (lines, x) => lines.map((l, i) => `<tspan x="${x}" dy="${i ? LINE : 0}">${esc(l)}</tspan>`).join("");
const refText = ref => (ref == null || ref === "" ? "" : typeof ref === "string" ? ref
  : [ref.source, ref.page != null ? "p. " + ref.page : ""].filter(Boolean).join(", "));

// Numbered marker: blood-red disc (the only red in a diagram). `inferred` makes the ring dashed.
// Always has an aria-label; `interactive` adds a 44px (user unit) hit target and keyboard focus.
function marker(n, x, y, label, o = {}) {
  const aria = esc(`${o.prefix || "Marker"} ${n}: ${label}${o.inferred ? " (reconstruction)" : ""}`);
  const hit = o.interactive ? `<circle class="dg-hit" cx="${r1(x)}" cy="${r1(y)}" r="22"/><circle class="dg-focusring" cx="${r1(x)}" cy="${r1(y)}" r="20"/>` : "";
  // role stays "img": no click handler ships, so never "button". Interactive only adds keyboard focus + a focus ring.
  const inter = o.interactive ? ` tabindex="0" role="img"` : ` role="img"`;
  return `<g class="dg-marker${o.inferred ? " dg-inferred" : ""}" data-n="${esc(n)}"${inter} aria-label="${aria}">${hit}` +
    `<circle class="dg-disc" cx="${r1(x)}" cy="${r1(y)}" r="14"/>` +
    `<text class="dg-num" x="${r1(x)}" y="${r1(y + 5.5)}" text-anchor="middle">${esc(n)}</text></g>`;
}

// ---------------------------------------------------------------- body
const VIEW_W = 160;   // width of one pictogram box; the figure is 120 x 300 inside it
// Plain pictogram outlines, 120 wide x 300 tall. Deliberately faceless.
const OUTLINE = {
  front: "M60 2 C48 2 42 12 42 24 C42 34 48 42 54 45 L54 52 C40 54 26 58 22 70 L10 130 L16 134 L30 90 L32 150 L34 200 L36 290 L52 290 L56 205 L60 190 L64 205 L68 290 L84 290 L86 200 L88 150 L90 90 L104 134 L110 130 L98 70 C94 58 80 54 66 52 L66 45 C72 42 78 34 78 24 C78 12 72 2 60 2 Z",
  lateral: "M58 2 C46 2 42 12 42 24 C42 34 47 42 54 45 L54 52 C46 54 40 60 40 72 L42 140 C42 160 44 180 46 200 L48 284 L44 290 L46 294 L86 294 L88 286 L72 280 L70 205 C72 180 78 160 80 140 L80 100 C82 86 82 76 78 66 C74 56 70 54 66 52 L66 45 C72 42 78 34 78 24 C78 12 70 2 58 2 Z M52 62 C58 60 66 64 66 72 L68 128 C68 138 62 142 58 140 C54 138 54 132 54 128 L50 76 C50 68 50 64 52 62 Z",
};
const FACING = { front: "front", back: "back", left: "left lateral", right: "right lateral" };

// Normalise a body spec (shared by diagram and legend).
function bodyModel(spec = {}) {
  const facing = ["front", "back", "left", "right", "both"].includes(spec.facing) ? spec.facing : "front";
  const wounds = (Array.isArray(spec.wounds) ? spec.wounds : []).map((w, i) => ({
    n: i + 1, x: Math.min(100, Math.max(0, num(w.x, 50))), y: Math.min(100, Math.max(0, num(w.y, 50))),
    type: String(w.type || "wound"), label: String(w.label || ""), ref: refText(w.ref), inferred: !!w.inferred,
    view: w.view === "back" || (facing === "back" && w.view !== "front") ? "back" : "front",
  }));
  const views = facing === "both" ? ["front", "back"] : [facing];
  return { minor: !!spec.minor, pose: String(spec.pose || "standing"), facing, views, wounds, title: String(spec.title || "Body diagram"), caption: String(spec.caption || "") };
}

export function bodyDiagram(spec = {}) {
  const m = bodyModel(spec);
  const title = `${m.title} (${m.pose}, ${m.views.map(v => FACING[v]).join(" and ")} view)`;
  const u = nextUid();
  if (m.minor) {
    // Minors: a bare position marker only. No outline, no wounds, no injury text.
    return `<svg class="dg-svg dg-body dg-minor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 120" style="min-width:320px" role="img" aria-labelledby="${u}t ${u}d">` +
      `<title id="${u}t">${esc(m.title)} (position only)</title><desc id="${u}d">Position marker only. No body outline or wound detail is shown.</desc>` +
      marker(1, 60, 60, "position of the child (no detail shown)", { prefix: "Position" }) +
      `<text class="dg-text" x="90" y="66">Position only</text></svg>`;
  }
  const W = Math.max(VIEW_W * m.views.length + 44, 340), shift = (W - (VIEW_W * m.views.length + 20)) / 2;   // wide enough that the legend wraps at a readable width (no 1400-unit tall figures)
  const parts = [];
  m.views.forEach((v, vi) => {
    const ox = shift + 10 + vi * VIEW_W + 25, oy = 40;
    const path = OUTLINE[v === "left" || v === "right" ? "lateral" : "front"];
    const flip = v === "left" ? ` transform="translate(${ox + 120} ${oy}) scale(-1 1)"` : ` transform="translate(${ox} ${oy})"`;
    parts.push(`<text class="dg-label" x="${ox + 60}" y="24" text-anchor="middle">${esc(FACING[v].toUpperCase())}</text>`);
    parts.push(`<path class="dg-body-outline" d="${path}"${flip}/>`);
    // head-end tick above the head to show orientation
    parts.push(`<line class="dg-tick" x1="${ox + 50}" y1="${oy - 6}" x2="${ox + 70}" y2="${oy - 6}"/>`);
    const mine = m.wounds.filter(w => (v === "back" ? w.view === "back" : w.view !== "back")).sort((a, b) => a.y - b.y);
    const lastY = { l: -99, r: -99 };
    for (const w of mine) {
      const px = ox + w.x * 1.2, py = oy + w.y * 3;
      const side = w.x < 50 ? "l" : "r";
      const my = Math.max(py, lastY[side] + 32); lastY[side] = my;
      const mx = side === "l" ? ox - 14 : ox + 134;
      const inf = w.inferred ? " dg-inferred" : "";
      parts.push(`<line class="dg-leader${inf}" x1="${r1(px)}" y1="${r1(py)}" x2="${r1(mx)}" y2="${r1(my)}"/>`);
      parts.push(`<circle class="dg-dot${inf}" cx="${r1(px)}" cy="${r1(py)}" r="3.5"/>`);
      parts.push(marker(w.n, mx, my, `${w.type}${w.label ? ", " + w.label : ""}`, { prefix: "Wound", inferred: w.inferred, interactive: !!spec.interactive }));
    }
  });
  // legend table, one row per wound, citing the record
  let y = 40 + 300 + 40;
  if (m.caption) {   // optional visible caption under the figure (spec.caption), e.g. where the pose is shown instead
    const cl = wrap(m.caption, Math.floor((W - 20) / 8.6));
    parts.push(`<text class="dg-text dg-caption" x="10" y="352">${tspans(cl, 10)}</text>`);
    y = Math.max(y, 352 + cl.length * LINE + 24);
  }
  parts.push(`<text class="dg-label" x="10" y="${y}">LEGEND</text>`);
  if (!m.wounds.length) { y += 26; parts.push(`<text class="dg-text" x="10" y="${y}">No wounds recorded in this diagram.</text>`); }
  const cols = Math.floor((W - 60) / 8.6);
  for (const w of m.wounds) {
    const lines = wrap(`${w.type}${w.label ? ": " + w.label : ""}${w.inferred ? " (reconstruction)" : ""}`, cols);
    const refLines = wrap("Record: " + (w.ref || NO_RECORD), cols);
    y += 28;
    parts.push(`<line class="dg-rule" x1="10" y1="${y - 21}" x2="${W - 10}" y2="${y - 21}"/>`);
    parts.push(marker(w.n, 24, y - 5, w.type, { prefix: "Legend wound", inferred: w.inferred }));
    parts.push(`<text class="dg-text${w.inferred ? " dg-inferred-text" : ""}" x="50" y="${y}">${tspans(lines, 50)}</text>`);
    y += (lines.length - 1) * LINE;
    if (refLines.length) { y += LINE; parts.push(`<text class="dg-text dg-ref${w.ref ? "" : " dg-norecord"}" x="50" y="${y}">${tspans(refLines, 50)}</text>`); y += (refLines.length - 1) * LINE; }
  }
  const H = y + 16;
  // [a11y] the screen-reader description names every marker (type and label only, the same words as the legend); the record citations stay in the legend.
  const desc = m.wounds.length ? `${m.wounds.length} numbered wound marker(s): ${m.wounds.map(w => `${w.n}, ${w.type}${w.label ? " (" + w.label + ")" : ""}${w.inferred ? ", reconstruction" : ""}`).join("; ")}. Each has a record citation in the legend and in the text version.` : "No wounds recorded.";
  return `<svg class="dg-svg dg-body" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="min-width:${W}px" role="img" aria-labelledby="${u}t ${u}d">` +
    `<title id="${u}t">${esc(title)}</title><desc id="${u}d">${esc(desc)}</desc>${parts.join("")}</svg>`;
}

// ---------------------------------------------------------------- scene
const NICE = [1, 2, 5, 10, 20, 50];
export function sceneDiagram(spec = {}) {
  let scale = Math.max(4, num(spec.scale, 40));            // pixels per metre (clamped below so text stays >= 16px)
  const u = nextUid();
  const rooms = Array.isArray(spec.rooms) ? spec.rooms : [];
  const objects = Array.isArray(spec.objects) ? spec.objects : [];
  const markers = Array.isArray(spec.markers) ? spec.markers : [];
  const distances = Array.isArray(spec.distances) ? spec.distances : [];
  let maxX = 4, maxY = 4;
  for (const r of rooms) { maxX = Math.max(maxX, num(r.x) + num(r.w)); maxY = Math.max(maxY, num(r.y) + num(r.h)); }
  for (const o of objects) { maxX = Math.max(maxX, num(o.x) + num(o.w)); maxY = Math.max(maxY, num(o.y) + num(o.h)); }
  const PAD = 36, MAXW = 600;   // viewBox width stays <= the 640px CSS cap, so 16-unit text renders >= 16px
  scale = Math.min(scale, (MAXW - PAD * 2) / maxX);
  const PW = maxX * scale, PH = maxY * scale;
  const W = Math.max(PW + PAD * 2, 300), TOP = PAD + 30, planBottom = TOP + PH;
  const X = m => r1(PAD + num(m) * scale), Y = m => r1(TOP + num(m) * scale);
  const parts = [];

  // rooms: walls (thick outline) and doors (gaps drawn as bars in the background colour)
  for (const r of rooms) {
    const x = X(r.x), y = Y(r.y), w = r1(num(r.w) * scale), h = r1(num(r.h) * scale);
    parts.push(`<rect class="dg-wall${r.inferred ? " dg-inferred" : ""}" x="${x}" y="${y}" width="${w}" height="${h}"/>`);
    if (r.name) parts.push(`<text class="dg-room" x="${r1(x + 8)}" y="${r1(y + 22)}">${tspans([r.name, ...(r.inferred ? ["(reconstruction)"] : [])].map(String), r1(x + 8))}</text>`);
    for (const d of (Array.isArray(r.doors) ? r.doors : [])) {
      const dw = num(d.w, 0.9) * scale, at = num(d.at, 0.5) * scale;
      const wall = ["n", "s", "e", "w"].includes(d.wall) ? d.wall : "n";
      const horiz = wall === "n" || wall === "s";
      const dx = horiz ? x + at : (wall === "w" ? x : x + w), dy = horiz ? (wall === "n" ? y : y + h) : y + at;
      parts.push(horiz
        ? `<line class="dg-door" x1="${r1(dx)}" y1="${r1(dy)}" x2="${r1(dx + dw)}" y2="${r1(dy)}"/>`
        : `<line class="dg-door" x1="${r1(dx)}" y1="${r1(dy)}" x2="${r1(dx)}" y2="${r1(dy + dw)}"/>`);
    }
  }
  // furniture and body outlines
  const isMinor = o => o.kind === "body" && (o.minor || spec.minor);
  for (const o of objects) {
    if (isMinor(o)) continue;   // minors: only the bare position marker below
    const x = X(o.x), y = Y(o.y), w = r1(num(o.w, 1) * scale), h = r1(num(o.h, 1) * scale);
    const cx = r1(x + w / 2), cy = r1(y + h / 2), rot = num(o.angle) ? ` transform="rotate(${num(o.angle)} ${cx} ${cy})"` : "";
    const inf = o.inferred ? " dg-inferred" : "";
    if (o.kind === "body") {
      // plain capsule outline with a tick across the head end (left end of the long axis, top if upright)
      const s = Math.min(w, h), long = w >= h, t = r1(s * 0.6);
      parts.push(`<g${rot} class="dg-bodyobj"><rect class="dg-body-outline${inf}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r1(s / 2)}"/>` +
        (long ? `<line class="dg-tick" x1="${r1(x + t)}" y1="${y}" x2="${r1(x + t)}" y2="${r1(y + h)}"/>`
              : `<line class="dg-tick" x1="${x}" y1="${r1(y + t)}" x2="${r1(x + w)}" y2="${r1(y + t)}"/>`) + `</g>`);
    } else {
      parts.push(`<rect class="dg-furn${inf}"${rot} x="${x}" y="${y}" width="${w}" height="${h}"/>`);
    }
    if (o.label) {
      // wrapped, and kept inside the plan so it never sits on a wall (estimated 8.5 units per character)
      const ll = [...wrap(String(o.label), 16), ...(o.inferred ? ["(reconstruction)"] : [])];
      const half = Math.max(...ll.map(s => s.length)) * 4.3, lo = PAD + 12 + half, hi = PAD + PW - 12 - half;
      const lx = r1(hi >= lo ? Math.min(hi, Math.max(lo, cx)) : PAD + PW / 2);
      parts.push(`<text class="dg-small" x="${lx}" y="${r1(y + h + 18)}" text-anchor="middle">${tspans(ll, lx)}</text>`);
    }
  }
  // distances: thin dimension lines with the length in metres
  for (const d of (spec.schematic === true ? [] : distances)) {   // schematic: no numeric distances
    const a = d.from || [0, 0], b = d.to || [0, 0];
    const x1 = X(a[0]), y1 = Y(a[1]), x2 = X(b[0]), y2 = Y(b[1]);
    const len = Math.hypot(num(b[0]) - num(a[0]), num(b[1]) - num(a[1]));
    const txt = d.label || `${r1(len)} m`;
    parts.push(`<line class="dg-dim${d.inferred ? " dg-inferred" : ""}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>` +
      `<text class="dg-small" x="${r1((x1 + x2) / 2 + 6)}" y="${r1((y1 + y2) / 2 - 6)}">${esc(txt)}${d.inferred ? " (reconstruction)" : ""}</text>`);
  }
  // evidence markers
  const items = [];
  markers.forEach((mk, i) => {
    const n = mk.n ?? i + 1;
    parts.push(marker(n, X(mk.x), Y(mk.y), mk.label || "evidence", { prefix: "Evidence", inferred: !!mk.inferred, interactive: !!spec.interactive }));
    items.push({ n, label: String(mk.label || "evidence"), ref: refText(mk.ref), inferred: !!mk.inferred });
  });
  objects.filter(isMinor).forEach((o, i) => {
    const n = "P" + (i + 1);
    parts.push(marker(n, X(num(o.x) + num(o.w, 1) / 2), Y(num(o.y) + num(o.h, 1) / 2), "position of the child (no detail shown)", { prefix: "Position" }));
    items.push({ n, label: "Position only", ref: "position only, no detail recorded", inferred: !!o.inferred });
  });
  // scale bar (nice round metre length that fits) and north arrow
  const schematic = spec.schematic === true;   // schematic: no scale bar, no north arrow, no distances; relative placement only
  const barM = [...NICE].reverse().find(n => n * scale <= Math.max(PW / 2, scale)) || 1;
  const sy = planBottom + 30, bx2 = r1(PAD + barM * scale);
  if (!schematic) parts.push(`<g class="dg-scale" role="img" aria-label="Scale bar: ${barM} metres"><line class="dg-ruler" x1="${PAD}" y1="${sy}" x2="${bx2}" y2="${sy}"/>` +
    `<line class="dg-ruler" x1="${PAD}" y1="${sy - 6}" x2="${PAD}" y2="${sy + 6}"/><line class="dg-ruler" x1="${bx2}" y1="${sy - 6}" x2="${bx2}" y2="${sy + 6}"/>` +
    `<text class="dg-small" x="${r1(bx2 + 10)}" y="${sy + 5}">${barM} m</text></g>`);
  const nAng = num(spec.north, 0), nx = r1(W - PAD), ny = 22;
  if (!schematic) parts.push(`<g class="dg-north" role="img" aria-label="North arrow, north is ${nAng} degrees clockwise from the top of the plan" transform="rotate(${nAng} ${nx} ${ny})">` +
    `<path class="dg-arrow" d="M${nx} ${ny - 12} L${nx + 8} ${ny + 12} L${nx} ${ny + 6} L${nx - 8} ${ny + 12} Z"/></g>` +
    `<text class="dg-small" x="${r1(nx - 18)}" y="${ny + 6}" text-anchor="end">N</text>`);
  // legend
  let y = sy + 40;
  if (schematic) { y = planBottom + 36; parts.push(`<text class="dg-small dg-schematic" x="10" y="${y}">Schematic, not to scale</text>`); y += 34; }
  parts.push(`<text class="dg-label" x="10" y="${y}">LEGEND</text>`);
  if (!items.length) { y += 26; parts.push(`<text class="dg-text" x="10" y="${y}">No evidence markers.</text>`); }
  const cols = Math.floor((W - 64) / 8.6);
  for (const it of items) {
    const lines = wrap(`${it.label}${it.inferred ? " (reconstruction)" : ""}`, cols);
    const refLines = wrap("Record: " + (it.ref || NO_RECORD), cols);
    y += 28;
    parts.push(`<line class="dg-rule" x1="10" y1="${y - 21}" x2="${r1(W - 10)}" y2="${y - 21}"/>`);
    parts.push(marker(it.n, 28, y - 5, it.label, { prefix: "Legend marker", inferred: it.inferred }));
    parts.push(`<text class="dg-text${it.inferred ? " dg-inferred-text" : ""}" x="54" y="${y}">${tspans(lines, 54)}</text>`);
    y += (lines.length - 1) * LINE;
    if (refLines.length) { y += LINE; parts.push(`<text class="dg-text dg-ref${it.ref ? "" : " dg-norecord"}" x="54" y="${y}">${tspans(refLines, 54)}</text>`); y += (refLines.length - 1) * LINE; }
  }
  const H = y + 16;
  const title = spec.title || "Scene plan";
  return `<svg class="dg-svg dg-scene" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r1(W)} ${r1(H)}" style="min-width:${r1(W)}px" role="img" aria-labelledby="${u}t ${u}d">` +
    `<title id="${u}t">${esc(title)}</title><desc id="${u}d">${esc(`Top-down floor plan, ${rooms.length} room(s)${rooms.length ? " (" + rooms.map(r => String(r.name || "room")).join(", ") + ")" : ""}, ${items.length} numbered marker(s)${items.length ? ": " + items.map(it => `${it.n}, ${it.label}${it.inferred ? ", reconstruction" : ""}`).join("; ") : ""}. Each has a record citation in the legend and in the text version.`)}</desc>${parts.join("")}</svg>`;
}

// Text alternative: an ordered list of the numbered items with their record citations.
export function diagramLegend(spec = {}, kind = "body") {
  const li = (n, text, ref, inf) => `<li value="${esc(String(n).replace(/\D/g, "") || 1)}">${esc(text)}${inf ? " (reconstruction)" : ""}<cite>${esc(ref || NO_RECORD)}</cite></li>`;
  if (kind === "scene") {
    return `<ol class="dg-legend">${(spec.markers || []).map((m, i) => li(m.n ?? i + 1, m.label || "evidence", refText(m.ref), m.inferred)).join("")}</ol>`;
  }
  const m = bodyModel(spec);
  if (m.minor) return `<ol class="dg-legend"><li>Position only. No detail shown.</li></ol>`;
  return `<ol class="dg-legend">${m.wounds.map(w => li(w.n, `${w.type}${w.label ? ": " + w.label : ""}`, w.ref, w.inferred)).join("")}</ol>`;
}
