// [detail] W1-A: first-run 18+ gate, detail level (Summary / Record / Full) and per-topic opt-outs.
// Pure logic + HTML strings (no DOM access), unit tested in test/detail.test.js.
// Everything is stored ONLY in this browser's localStorage (every read and write is in try/catch). Nothing is sent anywhere.
import { esc, minAgeOf, topicsOf } from "./view.js";

export const AGE_KEY = "rd_ageok_v1";        // "1" once the player confirmed they are 18 or older
export const DETAIL_KEY = "rd_detail_v1";    // "summary" | "record" | "full"
export const TOPICS_KEY = "rd_topicsoff_v1"; // JSON array of topic phrases the player asked to avoid

export const LEVELS = ["summary", "record", "full"];
export const DEFAULT_LEVEL = "record";
export const LEVEL_LABELS = { summary: "Summary", record: "Record", full: "Full" };
export const LEVEL_HELP = {
  summary: "Short, plain wording only.",
  record: "What the court record says (the usual wording).",
  full: "Everything the case file says, including the hardest details.",
};

export const parseLevel = v => (LEVELS.includes(v) ? v : DEFAULT_LEVEL);

// Pick the wording for a detail level. `passage` may be a plain string (every level reads the same) or
// {summary, record, full}. Missing levels fall back toward the nearest available one: a missing level tries the
// next shorter wording first (full -> record -> summary), then the longer ones. Anything unusable gives "".
export function pickVariant(passage, level) {
  if (typeof passage === "string") return passage;
  if (!passage || typeof passage !== "object") return "";
  const lv = parseLevel(level);
  const order = lv === "summary" ? ["summary", "record", "full"] : lv === "record" ? ["record", "summary", "full"] : ["full", "record", "summary"];
  for (const k of order) if (typeof passage[k] === "string" && passage[k].trim()) return passage[k];
  return "";
}

// Child-victim cases (case-data flag `childVictims: true`, docs/CONTENT_POLICY.md) are capped at Summary whatever the
// player's global setting is. EVERY place that picks a variant for a case must go through this helper.
export const CHILD_CAP_LINE = "This case involves child victims. It is shown at Summary level only.";
export const isChildCase = c => !!c && c.childVictims === true;
export const effectiveLevel = (c, level) => (isChildCase(c) ? "summary" : parseLevel(level));
// Plain visible line (read by screen readers as a note); "" for other cases.
export const childCapHtml = c => (isChildCase(c) ? `<p class="child-cap note" role="note"><strong>${CHILD_CAP_LINE}</strong></p>` : "");

// --- storage (Storage-like object; every call swallows errors; blocked storage = defaults) ---
export function loadAgeOk(storage) { try { return !!storage && storage.getItem(AGE_KEY) === "1"; } catch (e) { return false; } }
export function saveAgeOk(storage, ok) {
  try { if (!storage) return false; if (ok) storage.setItem(AGE_KEY, "1"); else storage.removeItem(AGE_KEY); return true; } catch (e) { return false; }
}
export function loadLevel(storage) { try { return parseLevel(storage && storage.getItem(DETAIL_KEY)); } catch (e) { return DEFAULT_LEVEL; } }
export function saveLevel(storage, level) { try { if (storage) storage.setItem(DETAIL_KEY, parseLevel(level)); return true; } catch (e) { return false; } }
export function parseTopics(raw) {
  try { const a = JSON.parse(raw); return Array.isArray(a) ? [...new Set(a.filter(t => typeof t === "string" && t.trim()))] : []; } catch (e) { return []; }
}
export function loadTopicsOff(storage) { try { return storage ? parseTopics(storage.getItem(TOPICS_KEY)) : []; } catch (e) { return []; } }
export function saveTopicsOff(storage, list) { try { if (storage) storage.setItem(TOPICS_KEY, JSON.stringify(parseTopics(JSON.stringify(list)))); return true; } catch (e) { return false; } }
export const toggleTopic = (list, topic) => (list.includes(topic) ? list.filter(t => t !== topic) : [...list, topic]);

// Every distinct content topic across the cases (sorted), for the checkbox list.
export function allTopics(cases) {
  return [...new Set(cases.flatMap(c => topicsOf(c)))].sort((a, b) => a.localeCompare(b));
}
// Topics of one case that the player opted out of.
export const hitTopics = (c, off) => { const lo = off.map(o => String(o).toLowerCase()); return topicsOf(c).filter(t => lo.includes(t.toLowerCase())); };   // case-insensitive: an opt-out saved before a topic was capitalised (W38-A) still applies

// --- HTML ---
// Menu card line (under the topics line): text, never colour alone.
export function optOutLineHtml(c, off) {
  const h = hitTopics(c, off);
  return h.length ? `<div class="optout-line"><span aria-hidden="true">⚠ </span>You chose to avoid: ${esc(h.join(", "))}</div>` : "";
}

// Summary shown on the notice screen BEFORE the Continue button: age, topics and any opt-out hit.
// `warnings` are the case's content warnings (strings or {summary, record, full}); the shown wording follows the detail level.
export function noticeSummaryHtml(c, level, off, warnings = []) {
  level = effectiveLevel(c, level);
  const a = minAgeOf(c), t = topicsOf(c), h = hitTopics(c, off);
  const lead = pickVariant(warnings[0], level);
  const parts = [isChildCase(c) ? CHILD_CAP_LINE : "", a ? `Ages ${a} and over.` : "", t.length ? `Covers: ${t.join(", ")}.` : "", level === "summary" && lead ? lead : ""].filter(Boolean);
  if (!parts.length && !h.length) return "";
  return `<div class="notice-summary" role="note" aria-label="Summary of this notice"><p class="ns-head"><span aria-hidden="true">⚠ </span><strong>Summary</strong></p>`
    + (parts.length ? `<p>${esc(parts.join(" "))}</p>` : "")
    + (h.length ? `<p class="ns-optout"><strong>You chose to avoid: ${esc(h.join(", "))}.</strong> This case covers it. You can go back to the menu.</p>` : "")
    + `</div>`;
}
export function noticeSummaryText(c, level, off, warnings = []) {
  return noticeSummaryHtml(c, level, off, warnings).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").replace(/⚠/g, "Warning:").trim();
}

// First-run gate: a full-screen alert dialog. main.js focuses #gate-title and keeps Tab inside .gate.
export function gateHtml() {
  return `<div class="screen gate" role="alertdialog" aria-modal="true" aria-labelledby="gate-title" aria-describedby="gate-desc">
    <div class="gate-card">
      <h1 id="gate-title" tabindex="-1">Adults only: 18+</h1>
      <p id="gate-desc"><span aria-hidden="true">⚠ </span>This game contains adult true-crime material. It is about real historical and modern murder cases, and some cases discuss violence, abuse and death in words. Please confirm you are 18 or older to continue.</p>
      <p class="gate-note">Your answer stays in this browser only. We do not collect it. You can change it any time in Content and settings.</p>
      <div class="row"><button data-gate-yes class="primary">I am 18 or older</button><button data-gate-no>Leave</button></div>
    </div></div>`;
}
// Neutral page after "Leave": nothing about the game, no data kept.
export function leftHtml() {
  return `<div class="screen gate" role="alertdialog" aria-modal="true" aria-labelledby="gate-title" aria-describedby="gate-desc">
    <div class="gate-card">
      <h1 id="gate-title" tabindex="-1">You have left</h1>
      <p id="gate-desc">Thank you. Nothing was saved. You can close this tab.</p>
      <div class="row"><button data-gate-back>I pressed Leave by mistake</button></div>
    </div></div>`;
}

// Content and settings dialog body (main.js wraps it in the .overlay/.dialog markup, like the text-size dialog).
export function settingsHtml({ level, off, topics, ageOk }) {
  const lv = LEVELS.map(l => `<button data-detail="${l}" aria-pressed="${level === l}">${LEVEL_LABELS[l]}</button>`).join("");
  const tp = topics.length
    ? topics.map(t => `<label class="topic-opt"><input type="checkbox" data-topic="${esc(t)}" ${off.includes(t) ? "checked" : ""}> <span>Avoid: ${esc(t)}</span></label>`).join("")
    : `<p class="note">No topics to list.</p>`;
  return `<h2 id="content-title">Content and settings</h2>
    <div class="speed" role="group" aria-labelledby="age-label"><span class="speed-label" id="age-label">Age confirmation</span>
      <p class="note">${ageOk ? "You confirmed you are 18 or older (kept in this browser only)." : "Not confirmed."}</p>
      <div class="speed-opts"><button data-gate-revoke>Take back my 18+ confirmation</button></div></div>
    <div class="speed" role="group" aria-labelledby="detail-label"><span class="speed-label" id="detail-label">Detail level</span>
      <div class="speed-opts">${lv}</div><p class="note" id="detail-help">${esc(LEVEL_HELP[level])}</p>
      <p class="note">Some cases involve child victims. Those cases are limited to Summary, whatever you choose here.</p></div>
    <fieldset class="topics-set"><legend class="speed-label">Topics to avoid</legend>
      <p class="note">Cases that cover a topic you tick are marked and warn you first.</p>${tp}</fieldset>
    <div class="row"><button data-help-close class="primary">Close</button></div>`;
}

// Warnings for the notice screen. A case's own contentWarnings win; with none, a plain line built from its topics
// (never the old blanket "nothing is shown graphically" claim, which the case data did not back up).
export function noticeWarnings(c) {
  if (c && Array.isArray(c.contentWarnings) && c.contentWarnings.length) return c.contentWarnings;
  const t = topicsOf(c);
  if (t.length) return [`This case covers: ${t.join(", ")}.`];
  return [c && c.track === "fiction" ? "This is a fiction. It includes a crime and a death, told in words." : "This case deals with real deaths. It may describe violence in words."];
}
