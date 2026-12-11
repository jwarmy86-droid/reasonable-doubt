// [roles] Role variants: several case files that tell ONE story, each played as a different role (e.g. Prosecutor,
// Defence review, Investigator). Each case carries roleGroup (shared id), roleLabel (button text) and roleNote (one line).
// The menu shows the group as one card; after the content notice and the intro the mission page shows the role cards;
// a tap starts that role (a historical role then still shows Case review / Your way). Pure logic + HTML (no DOM).
// Cases without roleGroup are untouched by every helper here (each is its own "group" of one).
import { esc } from "./view.js";
import { isResult, mergeBest } from "./progress.js";

export const ROLES_KEY = "rd_roles_v1";   // {roleGroup: caseId of the role played last}
export const CHOOSE_ROLE = "Choose your role";
export const ROLE_KICKER = "Choose your role: each one starts the case";

const str = v => typeof v === "string" && v.trim() !== "";
export const roleGroupOf = c => (c && str(c.roleGroup) ? c.roleGroup : null);
export const hasRoles = c => !!roleGroupOf(c);
export const roleLabelOf = c => (c && str(c.roleLabel) ? c.roleLabel : (c && c.title) || "");

// Indexes of every case in c's group, in registry order ([i] alone for a case without roleGroup).
export function roleMembers(cases, i) {
  const g = roleGroupOf(cases[i]);
  if (!g) return [i];
  return cases.map((c, k) => (roleGroupOf(c) === g ? k : -1)).filter(k => k >= 0);
}
// The index the menu shows for a group (its first member); i itself for a case without roleGroup.
export const groupLead = (cases, i) => roleMembers(cases, i)[0];
// Menu entries: the lead of each group plus every ungrouped case, in registry order.
export const menuIndexes = cases => cases.map((_, i) => i).filter(i => groupLead(cases, i) === i);
export const menuCount = cases => menuIndexes(cases).length;

// Best result across the roles of a group, plus the role labels with any recorded result.
export function groupProgress(progress, cases, i) {
  const ms = roleMembers(cases, i);
  let best = null;
  const played = [];
  for (const k of ms) {
    const r = progress && progress[cases[k].id];
    if (!isResult(r)) continue;
    best = mergeBest(best, r);
    played.push(roleLabelOf(cases[k]));
  }
  return { best, played };
}
// "Played: Prosecutor, Investigator" chip for the menu card ("" when no role has a result).
export function rolesPlayedHtml(progress, cases, i) {
  const { played } = groupProgress(progress, cases, i);
  if (!played.length) return "";
  const t = `Played: ${played.join(", ")}`;
  return `<span class="roles-played" aria-label="Roles played: ${esc(played.join(", "))}">${esc(t)}</span>`;
}
// One line for the menu card: the role labels (the button reads CHOOSE_ROLE_BUTTON).
export const CHOOSE_ROLE_BUTTON = "Choose role";
export function rolesLineHtml(cases, i) {
  const ms = roleMembers(cases, i);
  return `<div class="roles-line"><span class="roles-list"><span class="sr-only">Roles: </span>${ms.map(k => esc(roleLabelOf(cases[k]))).join(" &middot; ")}</span></div>`;
}

// Role cards for the mission page (or the content notice when no intro): one card button per role, label + note,
// "Last played" on the role played last (lastCaseId). data-role = the case index to start.
export function roleChooserHtml(cases, i, lastCaseId = null) {
  const ms = roleMembers(cases, i);
  return `<div class="mode-wrap role-wrap"><p class="role-kicker">${esc(ROLE_KICKER)}</p><div class="mode-chooser role-chooser roles-${ms.length}" role="group" aria-label="${esc(ROLE_KICKER)}">${ms.map(k => {
    const c = cases[k];
    return `<button class="mode-card role-card" data-role="${k}"><span class="mc-label">${esc(roleLabelOf(c))}</span>`
      + `${str(c.roleNote) ? `<span class="mc-note">${esc(c.roleNote)}</span>` : ""}${lastCaseId === c.id ? `<span class="mc-last">Last played</span>` : ""}</button>`;
  }).join("")}</div></div>`;
}

// Play next case: the next case after i that is not a sibling role and not a non-lead member of another group
// (a group is entered from its lead, which opens the role chooser). -1 when there is none.
export function nextCaseIndex(cases, i) {
  const g = roleGroupOf(cases[i]);
  for (let k = i + 1; k < cases.length; k++) {
    if (g && roleGroupOf(cases[k]) === g) continue;
    if (groupLead(cases, k) !== k) continue;
    return k;
  }
  return -1;
}

// Subtitle for the group's menu card: roleGroupSubtitle on the lead, else the part before ": " when every role shares
// it ("State of Florida v. Bundy (Miami, 1979): for the State" -> "State of Florida v. Bundy (Miami, 1979)"), else the lead's.
export function groupSubtitle(cases, i) {
  const ms = roleMembers(cases, i), lead = cases[ms[0]];
  if (str(lead.roleGroupSubtitle)) return lead.roleGroupSubtitle;
  const subs = ms.map(k => String(cases[k].subtitle || ""));
  if (subs.every(s => s === subs[0])) return subs[0];
  const heads = subs.map(s => s.split(": ")[0]);
  if (heads.every(h => h && h === heads[0])) return heads[0];
  // Longest shared start, cut back to a whole phrase: "State of Florida v. Bundy (Miami, 1979): ..." and
  // "State of Florida v. Bundy (1978-1979): ..." -> "State of Florida v. Bundy".
  let p = subs.reduce((a, s) => { let n = 0; while (n < a.length && a[n] === s[n]) n++; return a.slice(0, n); });
  if (!subs.every(s => s.length === p.length || /[\s(:,]/.test(s[p.length]) || /[\s(:,]$/.test(p))) p = p.replace(/\S*$/, "");
  p = p.replace(/[\s(:,;-]+$/, "");
  return p.length >= 8 ? p : subs[0];
}

// "Continue: Title (Role)" for the saved-case card.
export const titleWithRole = c => (hasRoles(c) ? `${c.title} (${roleLabelOf(c)})` : (c && c.title) || "");

// Intro shown before the chooser: the first role in the group with an intro comic (hasIntro = src/introflow.js
// hasIntroComic). -1 when no role has one.
export function introSource(cases, i, hasIntro) {
  return roleMembers(cases, i).find(k => hasIntro(cases[k])) ?? -1;
}

// Mission line above the role cards (the entry case's own mission belongs to one role, so it shows after the pick).
export const roleMission = n => `One story, ${n === 2 ? "two" : n === 3 ? "three" : n} roles. Choose who Jeri is in this case: each role plays the same record from a different side.`;
export function withRoleMission(cases, i) {
  const c = cases[i];
  return c && c.introComic ? { ...c, introComic: { ...c.introComic, mission: roleMission(roleMembers(cases, i).length) } } : c;
}

// Same comic pages (panels + cards)? Then a picked role does not replay the intro just shown (only the mission text differs).
export function sameIntro(a, b) {
  const ia = a && a.introComic, ib = b && b.introComic;
  if (!ia || !ib) return false;
  if (ia === ib) return true;
  try { return JSON.stringify([ia.comic, ia.cards]) === JSON.stringify([ib.comic, ib.cards]); } catch (e) { return false; }
}

// --- last played role per group (localStorage, own key; any bad data reads as {}) ---
const ID = /^[\w.-]{1,64}$/;
export function parseLastRoles(raw) {
  if (typeof raw !== "string" || !raw) return {};
  let d;
  try { d = JSON.parse(raw); } catch (e) { return {}; }
  if (!d || typeof d !== "object" || Array.isArray(d)) return {};
  const out = {};
  for (const [g, id] of Object.entries(d)) if (ID.test(g) && typeof id === "string" && ID.test(id)) out[g] = id;
  return out;
}
export function loadLastRoles(storage) {
  try { return storage ? parseLastRoles(storage.getItem(ROLES_KEY)) : {}; } catch (e) { return {}; }
}
export function saveLastRole(storage, group, caseId) {
  try {
    if (!storage || !ID.test(String(group)) || !ID.test(String(caseId))) return false;
    storage.setItem(ROLES_KEY, JSON.stringify({ ...parseLastRoles(storage.getItem(ROLES_KEY)), [group]: caseId }));
    return true;
  } catch (e) { return false; }
}

// --- data check (tools/check.mjs [role-group]): warnings only ---
export function roleGroupProblems(cases) {
  const out = [], groups = new Map();
  for (const c of cases) {
    const id = c && c.id;
    if (c.roleGroup !== undefined && !str(c.roleGroup)) { out.push(`${id}: roleGroup must be a non-empty string`); continue; }
    if (!str(c.roleGroup)) {
      if (c.roleLabel !== undefined || c.roleNote !== undefined) out.push(`${id}: roleLabel/roleNote without a roleGroup (members must share roleGroup)`);
      continue;
    }
    if (!groups.has(c.roleGroup)) groups.set(c.roleGroup, []);
    groups.get(c.roleGroup).push(c);
    if (!str(c.roleLabel)) out.push(`${id}: roleGroup "${c.roleGroup}" member needs a roleLabel`);
    if (!str(c.roleNote)) out.push(`${id}: roleGroup "${c.roleGroup}" member has no roleNote (one line for the role card)`);
  }
  for (const [g, ms] of groups) {
    if (ms.length < 2) out.push(`roleGroup "${g}" has ${ms.length} member (needs at least 2; a single role should drop roleGroup)`);
    const seen = new Set();
    for (const c of ms) {
      const l = str(c.roleLabel) ? c.roleLabel.trim().toLowerCase() : "";
      if (l && seen.has(l)) out.push(`roleGroup "${g}": duplicate roleLabel "${c.roleLabel}" (${c.id})`);
      seen.add(l);
    }
  }
  return out;
}
