// Cass's abilities (pure logic, no DOM). Each ability is data-driven: limited uses plus a goofy flaw.
// Engine state lives in g.cass (created by initCass). Case data may tune it with an optional
// `cass` object: { barks, fetches, fetchJokes[] }. Evidence with `locked: true` starts hidden
// from the court record and can be revealed by Fetch.

export const ABILITIES = {
  bark: { label: "Alert Bark", uses: 3, flaw: "also barks at squirrels" },
  fetch: { label: "Fetch", uses: 1, flaw: "brings the wrong item first" },
  puppyEyes: { label: "Puppy Eyes", uses: 1, perWitness: true, flaw: "only works on dog people" },
};

const DEFAULT_JOKES = [
  "Cass proudly drops a slobbery tennis ball at your feet. That is not evidence. She tries again.",
  "Cass returns with one very chewed sock. Wrong item! She huffs and trots off again.",
  "Cass brings back a stick roughly the size of a tree. Not helpful. Back she goes.",
];

export function initCass(caseData) {
  const o = caseData.cass || {};
  return {
    uses: { bark: o.barks ?? ABILITIES.bark.uses, fetch: o.fetches ?? ABILITIES.fetch.uses },
    eyes: {},         // witnessId -> true once Puppy Eyes was tried on that witness
    eyesUnlocked: {}, // witnessId -> true when the extra press line is unlocked
    fetchCount: 0,
  };
}

// Evidence the player can use right now.
export function initialUnlocked(caseData) {
  return caseData.evidence.filter(e => !e.locked).map(e => e.id);
}

export function useBark(g) {
  const c = g.cass;
  if (c.uses.bark <= 0) return { ok: false, text: "Cass is out of energy and flops over for a nap. (No barks left.)" };
  c.uses.bark -= 1;
  return { ok: true };
}

// Fetch: reveals one locked evidence item. Goofy flaw: a wrong item comes first (a joke line).
// `preferId` (optional) is the evidence that matters for the current statement.
export function useFetch(g, preferId) {
  const c = g.cass;
  const sober = !!(g.caseData && g.caseData.tone === "sober");   // see engine.js isSober
  if (c.uses.fetch <= 0) return { ok: false, text: sober ? "Cass has no fetches left." : "Cass is too tired to fetch again. She is chewing the sock instead." };
  const locked = g.caseData.evidence.filter(e => e.locked && !g.unlocked.includes(e.id));
  if (!locked.length) return { ok: false, text: sober ? "Cass searches and comes back empty. There is nothing left to fetch." : "Cass trots off, then returns with a tennis ball. There is nothing left to fetch." };
  const item = locked.find(e => e.id === preferId) || locked[0];
  const jokes = (g.caseData.cass && g.caseData.cass.fetchJokes) || DEFAULT_JOKES;
  const joke = jokes[c.fetchCount % jokes.length];
  c.fetchCount += 1;
  c.uses.fetch -= 1;
  g.unlocked.push(item.id);
  return { ok: true, evidence: item, joke, text: `${joke} Finally she returns with the real thing: ${item.name}! Added to the court record.` };
}

// Puppy Eyes: once per witness. Works only if witness.likesDogs === true; unlocks that witness's
// extra press lines (statement.puppyPress, or a generic line).
export function usePuppyEyes(g, witness) {
  const c = g.cass;
  // Sober cases (caseData.tone === "sober", see engine.js isSober) get plain lines instead of the slapstick ones.
  const sober = !!(g.caseData && g.caseData.tone === "sober");
  if (c.eyes[witness.id]) return { ok: false, text: sober ? "Cass has already tried with this witness." : "Cass already tried the eyes on this witness. She is out of cute." };
  c.eyes[witness.id] = true;
  if (witness.likesDogs !== true) {
    if (sober) return { ok: false, text: `Cass looks up at ${witness.name}, who does not respond to her.` };
    return { ok: false, text: `Cass does her best puppy eyes, trips over her own paws and sneezes. ${witness.name} is not a dog person.` };
  }
  c.eyesUnlocked[witness.id] = true;
  return { ok: true, text: `${witness.name} melts at the sight of Cass and softens. Press again to hear more.` };
}

// Extra press lines for a statement, if Puppy Eyes worked on this witness.
export function extraPressLines(g, witness, statement) {
  if (!g.cass.eyesUnlocked[witness.id]) return [];
  return statement.puppyPress && statement.puppyPress.length
    ? statement.puppyPress
    : ["Oh, all right, since the dog asked so nicely... I have nothing more to add, honestly."];
}
