// [coldopen] W45-B Cold Open scene walk (PILOT, docs/COLD_OPEN.md). Pure logic, no DOM, no imports, so it unit tests.
// An optional walk of 3 to 5 "stations" before the first witness. Each station is a schematic drawing (src/diagram.js scene plan) or a
// redacted text card (src/exhibit.js), with one or two plain lines and one "observation" that is also listed in the notebook.
// It is never needed for any verdict, costs no hearts and changes nothing in the engine: the only state is the list of visited
// station ids, `g.coldOpen = { visited: [ids] }` (absent when the player never opened the walk). The save code never carries it;
// the resume snapshot does (validated in src/resume.js).
// Data (original FICTION cases only): case.coldOpen = { stations: [{ id, title, diagram, lines: [1-2 strings], note }] } where
//   diagram = { kind: "scene", spec: <sceneDiagram spec, schematic: true> } | { kind: "card", card: <exhibit card, kind document|object> }.

export const COLD_MIN = 3, COLD_MAX = 5, NOTE_MAX = 200;
export const COLD_START = "Look around the scene (optional)";
export const COLD_SKIP = "Skip: go to the trial";

export const hasColdOpen = c => !!c && !!c.coldOpen && Array.isArray(c.coldOpen.stations) && c.coldOpen.stations.length > 0;
export const stationsOf = c => (hasColdOpen(c) ? c.coldOpen.stations : []);
export const stationIds = c => new Set(stationsOf(c).map(s => s && s.id));

// Open the walk (idempotent: reopening keeps what was visited). Returns false when the case has none.
export function startColdOpen(g) {
  if (!g || !hasColdOpen(g.caseData)) return false;
  if (!g.coldOpen) g.coldOpen = { visited: [] };
  return true;
}
// Mark a station as seen (called when it is shown). Unknown ids are ignored.
export function visitStation(g, id) {
  if (!g || !g.coldOpen || !stationIds(g.caseData).has(id)) return false;
  if (!g.coldOpen.visited.includes(id)) g.coldOpen.visited.push(id);
  return true;
}
export const visitedCount = g => (g && g.coldOpen ? g.coldOpen.visited.length : 0);
// Observations the player has seen, in station order: [{ id, title, note }].
export function coldNotes(g) {
  if (!g || !g.coldOpen) return [];
  return stationsOf(g.caseData).filter(s => g.coldOpen.visited.includes(s.id)).map(s => ({ id: s.id, title: s.title, note: s.note }));
}
export const coldProgressLine = g => `Scene walk: ${visitedCount(g)} of ${stationsOf(g.caseData).length} stations seen.`;

// ---- resume support (src/resume.js) ----
// The saved value is null/absent, or an array of unique station ids of this case (never on a case without a Cold Open).
export function validColdOpen(v, caseData) {
  if (v === undefined || v === null) return true;
  if (!hasColdOpen(caseData) || !Array.isArray(v) || v.length > COLD_MAX) return false;
  const ok = stationIds(caseData);
  return v.every(x => typeof x === "string" && ok.has(x)) && new Set(v).size === v.length;
}

// ---- authoring check (tools/check.mjs rule [coldopen-shape]) ----
// Body-imagery and injury wording that must never appear in a station (schematics and text only).
const BANNED = /\b(blood\w*|wound\w*|corpse\w*|bod(?:y|ies)|stab\w*|strangl\w*|injur\w*|skull\w*|gore|gory|gun\w*|shot|knife|autops\w*|dead|death|dies|killed|murder\w*|victim\w*)\b/i;
const CARD_KINDS = ["document", "object"];   // no photograph, autopsy-report or scene-photo cards
const textOf = d => (typeof d === "string" ? d : d && typeof d === "object" ? [d.summary, d.record, d.full].filter(x => typeof x === "string").join(" ") : "");
const isStr = s => typeof s === "string" && s.trim().length > 0;

export function coldOpenProblems(c) {
  const out = [];
  if (!c || c.coldOpen === undefined) return out;
  if (c.track !== "fiction" || c.fiction !== true) out.push("coldOpen is only allowed on fiction cases (track: \"fiction\", fiction: true); real-person cases may not use it");
  if (c.childVictims) out.push("coldOpen is not allowed in child-victim cases");
  if (c.tone === "sober") out.push("coldOpen is not allowed on a sober-tone case");
  const co = c.coldOpen;
  if (!co || typeof co !== "object" || Array.isArray(co) || !Array.isArray(co.stations)) return [...out, "coldOpen must be { stations: [...] }"];
  if (co.stations.length < COLD_MIN || co.stations.length > COLD_MAX) out.push(`coldOpen needs ${COLD_MIN} to ${COLD_MAX} stations (has ${co.stations.length})`);
  const lockedNames = (c.evidence || []).filter(e => e.locked).flatMap(e => [e.name, e.id]).filter(isStr).map(s => s.toLowerCase());
  const ids = new Set();
  co.stations.forEach((s, i) => {
    const tag = `coldOpen station ${s && s.id ? s.id : i + 1}`;
    if (!s || typeof s !== "object" || Array.isArray(s)) { out.push(`${tag}: must be an object`); return; }
    if (!isStr(s.id) || !/^[a-z0-9-]+$/.test(s.id)) out.push(`${tag}: id must be lower-case letters, digits or dashes`);
    else if (ids.has(s.id)) out.push(`${tag}: duplicate station id`);
    ids.add(s.id);
    if (!isStr(s.title)) out.push(`${tag}: needs a title`);
    if (!Array.isArray(s.lines) || s.lines.length < 1 || s.lines.length > 2 || !s.lines.every(isStr)) out.push(`${tag}: lines must be one or two plain lines`);
    if (!isStr(s.note)) out.push(`${tag}: needs a note (the observation shown in the notebook)`);
    else if (s.note.length > NOTE_MAX) out.push(`${tag}: note is longer than ${NOTE_MAX} characters`);
    const d = s.diagram;
    let drawn = "";
    if (!d || typeof d !== "object") out.push(`${tag}: needs a diagram ({ kind: "scene", spec } or { kind: "card", card })`);
    else if (d.kind === "scene") {
      const sp = d.spec;
      if (!sp || typeof sp !== "object") out.push(`${tag}: scene diagram needs a spec`);
      else {
        if (sp.schematic !== true) out.push(`${tag}: scene diagram must be schematic: true (no scale bar, no invented numbers)`);
        if (!Array.isArray(sp.rooms) || !sp.rooms.length) out.push(`${tag}: scene diagram needs rooms`);
        if (!isStr(sp.title)) out.push(`${tag}: scene diagram needs a title (read aloud by screen readers)`);
        if ((sp.objects || []).some(o => o && (o.kind === "body" || o.minor))) out.push(`${tag}: no body shapes in a Cold Open diagram`);
        (sp.markers || []).forEach((m, k) => { if (!m || !isStr(m.ref)) out.push(`${tag}: marker ${k + 1} has no record citation (ref)`); });
        if (Array.isArray(sp.distances) && sp.distances.length) out.push(`${tag}: no numeric distances in a schematic`);
        drawn = [sp.title, ...(sp.rooms || []).map(r => r && r.name), ...(sp.objects || []).map(o => o && o.label), ...(sp.markers || []).flatMap(m => [m && m.label, m && m.ref])].filter(isStr).join(" ");
      }
    } else if (d.kind === "card") {
      const k = d.card;
      if (!k || typeof k !== "object") out.push(`${tag}: card diagram needs a card`);
      else {
        if (!isStr(k.id)) out.push(`${tag}: card needs an id`);
        if (!CARD_KINDS.includes(k.kind)) out.push(`${tag}: card kind must be document or object (never a photograph or report)`);
        if (!isStr(textOf(k.description))) out.push(`${tag}: card needs a description`);
        drawn = [k.title, k.location, textOf(k.description)].filter(isStr).join(" ");
      }
    } else out.push(`${tag}: diagram kind must be scene or card`);
    const all = [s.title, ...(Array.isArray(s.lines) ? s.lines : []), s.note, drawn].filter(isStr).join(" ");
    const bad = all.match(BANNED);
    if (bad) out.push(`${tag}: wording "${bad[0]}" is not allowed in a Cold Open (no body imagery, no injury or death wording)`);
    const low = all.toLowerCase();
    const leak = lockedNames.find(n => n.length > 3 && low.includes(n));
    if (leak) out.push(`${tag}: mentions a locked exhibit ("${leak}"), which would be a hidden clue`);
  });
  return out;
}
