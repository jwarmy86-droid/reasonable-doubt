// Who says what, in which voice. Pure functions shared by the game (src/voice.js) and the recording tools
// (tools/voices/), so a recorded clip is found again by the same key at play time.
//   profileFor(who)    -> a character profile (narrator, Jeri, Cass, MD, judge, prosecutor, each witness)
//   recordedCast(case) -> profile -> { spec, speed, lang }: the recorded (Kokoro) voice of that character in that case
//   sentences(text)    -> the sentences a passage is recorded and played in
//   clipKey(cast, s)   -> the file key of one recorded sentence
// Recorded voices: Kokoro-82M (Apache-2.0, https://huggingface.co/hexgrad/Kokoro-82M). A spec is one voice
// ("af_heart") or a blend ("bm_george*0.6+bm_lewis*0.4"), which gives more distinct people than the base voices.

export const hash32 = (s, seed = 2166136261) => { let h = seed >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

// --- who is speaking: a profile per character ---
const US_CASES = /^(borden|webster|frank|bundy|wright|dahmer|wuornos|bobbitt|leach)/;
export const caseRegion = id => (US_CASES.test(String(id || "")) ? "US" : /^maamtrasna/.test(String(id || "")) ? "IE" : "GB");
const FEMALE_WORDS = /\b(mrs\.?|miss|ms\.?|lady|madame|mme\.?|dame|nurse|sister|mother|aunt|maid|housemaid|landlady|wife|woman|women|girl|widow|daughter|actress|matron|waitress|governess|ladies|her|she|stewardess|seamstress|nursemaid)\b/i;
const MALE_WORDS = /\b(mr\.?|sir|lord|father|brother|husband|man|men|boy|his|he|him|son|uncle|minister|reverend|janitor|porter)\b/i;
const FEMALE_NAMES = /^(bridget|adelaide|philippa|imelda|odile|marguerite|esme|madeleine|cora|clara|edith|florence|margaret|maggie|lizzie|alice|mary|elizabeth|ann|anne|anna|jane|sarah|emma|emily|martha|helen|ellen|catherine|kate|katherine|nancy|susan|linda|patricia|barbara|karen|donna|lisa|carol|sandra|jennifer|jessica|pamela|diane|deborah|debra|judy|judith|joan|janet|julie|laura|lorena|ruth|rose|rosa|grace|dorothy|betty|evelyn|agnes|hilda|eliza|kimberly|monteen|christina|belle|louisa|isabella|violet|irene|nora|norah|maureen|bernadette|frances|aileen|tyria|cheryl|kathy|carla|wanjeri|jeri)$/i;
// Characters whose names say nothing about them (case id / witness id -> gender).
const GENDER_OVERRIDES = { "seddon-1912/chater": "f", "crippen-1910/martinetti": "f" };
export function guessGender(name = "", role = "", key = "") {
  if (GENDER_OVERRIDES[key]) return GENDER_OVERRIDES[key];
  const n = String(name).replace(/\(.*?\)/g, " "), r = String(role);
  if (FEMALE_WORDS.test(n)) return "f";
  if (MALE_WORDS.test(n)) return "m";
  const first = n.replace(/^(dr\.?|detective|inspector|superintendent|deputy|commissioner|chief|constable|sergeant|officer|professor|the)\s+/ig, "").trim().split(/\s+/)[0] || "";
  if (FEMALE_NAMES.test(first)) return "f";
  if (FEMALE_WORDS.test(r) && !MALE_WORDS.test(r)) return "f";
  return "m";   // court officials and police in these cases are overwhelmingly men
}
const OLD = /\b(dr\.?|judge|professor|superintendent|commissioner|retired|minister|reverend|chief|night archivist|archivist|landlady|comptroller|analyst|pathologist|surgeon)\b/i;
const YOUNG = /\b(girl|boy|student|trainee|junior|message girl|young)\b/i;

// Fixed members of the cast, then everyone else as a witness.
export function profileFor(who, ctx = {}) {
  const s = String(who || "").trim(), low = s.toLowerCase(), region = caseRegion(ctx.caseId);
  if (!s || low === "narrator" || low === "hint" || low === "what we know" || low === "why that works") return { key: "narrator", gender: "m", age: "adult", region: "US", narrator: true };
  if (/^(jeri|wanjeri)\b/.test(low)) return { key: "jeri", gender: "f", age: "adult", region: "US" };
  if (low === "cass") return { key: "cass", gender: "f", age: "young", region: "US", playful: true };
  if (low === "md") return { key: "md", gender: "m", age: "adult", region: "US" };
  if (low === "judge" || /^the judge\b/.test(low)) return { key: `judge/${region}`, gender: "m", age: "old", region };
  if (low === "prosecutor") return { key: `prosecutor/${region}`, gender: "m", age: "adult", region };
  const name = s.replace(/\s*\((statement|second look)[^)]*\)\s*$/i, "").replace(/^(from the record|the record):\s*/i, "");
  const key = `${ctx.caseId || ""}/${ctx.witnessId || name}`;
  const role = ctx.role || "";
  return { key, gender: ctx.gender || guessGender(name, role, key), age: YOUNG.test(`${name} ${role}`) ? "young" : OLD.test(`${name} ${role}`) ? "old" : "adult", region };
}


// --- text ---
// Plain text for speech: no tags, no "dramatized" badges, one space between words.
export function speechText(html) {
  return String(html == null ? "" : html)
    .replace(/<span class="dram"[^>]*>.*?<\/span>/g, " ")
    .replace(/<br\s*\/?>|<\/p>|<\/li>/gi, " \u2029 ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&ldquo;|&rdquo;|&quot;/g, "\"").replace(/&lsquo;|&rsquo;|&#39;/g, "'").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ")
    .replace(/&#9654;|&#9664;|[▶◀]/g, "").replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/([.!?…"'”:;])\s*\u2029/g, "$1 ").replace(/\s*\u2029/g, ". ").replace(/\s+/g, " ").trim().replace(/[.\s]+$/, m => (m.includes(".") ? "." : ""));
}
// A whole section of a screen (case file tab, evidence, exhibit, recap) as one narrated passage: the element's
// markup without its buttons, hidden text and pictures, with block ends as sentence breaks. Works on any DOM
// (the page, or linkedom in tools/voices/extract.mjs), so the recording tools read exactly what the game reads.
export function sectionText(el) {
  const c = el.cloneNode(true);
  c.querySelectorAll("button, .say-btn, .sr-only, [aria-hidden=true], svg, img, script, style").forEach(x => x.remove());
  return speechText(String(c.innerHTML).replace(/<\/(div|h[1-6]|dt|dd|th|td|tr|summary|section|article|header|figcaption)>/gi, " \u2029 "));
}
// Sentences, without splitting at "Mr.", "Dr.", "p.m.", initials and the like.
const ABBR = /\b(Mr|Mrs|Ms|Messrs|Dr|St|Jr|Sr|Prof|Rev|Mt|vs|Capt|Lt|Sgt|Gen|Col|Gov|Det|Insp|Supt|Hon|Ltd|Inc|Ave|Rd|approx|pp|Jan|Feb|Apr|Aug|Oct|Nov)\./g;
export function sentences(text) {
  let t = String(text || "").replace(/\s+/g, " ").trim();
  if (!t) return [];
  t = t.replace(ABBR, "$1\u2024").replace(/\b([ap])\.m\.(?=\s*[a-z0-9,;:)\]-]|$)/g, "$1\u2024m\u2024").replace(/\b([ap])\.m\./g, "$1\u2024m.").replace(/\b(e|i)\.(g|e)\./gi, "$1\u2024$2\u2024")
    .replace(/\b([A-Z])\.(?=\s*[A-Z][a-z]?\.?\s|\s*[A-Z][a-z])/g, "$1\u2024");
  const out = (t.match(/[^.!?…]+(?:[.!?…]+["'”’)\]]*|$)\s*/g) || [t]).map(x => x.trim()).filter(Boolean);
  // a stray fragment of punctuation joins the sentence before it
  const merged = [];
  for (const x of out) { if (merged.length && !/[A-Za-z0-9]/.test(x)) merged[merged.length - 1] += x; else merged.push(x); }
  return merged.map(x => x.replace(/\u2024/g, "."));
}

// --- recorded (Kokoro) voices ---
// The regulars keep one voice everywhere. Witnesses take the next unused voice that fits them, in the order the case
// lists its witnesses, so no two witnesses in a case share a voice while the pool lasts.
const REGULARS = {
  narrator: { spec: "am_michael", speed: 0.95 },
  jeri: { spec: "af_heart", speed: 1.0 },
  cass: { spec: "af_bella", speed: 1.08 },
  md: { spec: "am_puck", speed: 1.0 },
};
const OFFICIALS = {
  "judge/US": { spec: "am_fenrir*0.6+am_onyx*0.4", speed: 0.92 }, "judge/GB": { spec: "bm_george*0.6+bm_lewis*0.4", speed: 0.9 },
  "prosecutor/US": { spec: "am_fenrir", speed: 1.0 }, "prosecutor/GB": { spec: "bm_fable", speed: 1.0 },
};
OFFICIALS["judge/IE"] = OFFICIALS["judge/GB"]; OFFICIALS["prosecutor/IE"] = OFFICIALS["prosecutor/GB"];
const POOLS = {
  "US/f": ["af_aoede", "af_kore", "af_sarah", "af_nicole", "af_aoede*0.5+af_sarah*0.5", "af_kore*0.5+af_nova*0.5", "af_sky*0.5+af_sarah*0.5", "af_jessica*0.5+af_kore*0.5"],
  "US/m": ["am_adam*0.5+am_fenrir*0.5", "am_liam*0.5+am_puck*0.5", "am_eric*0.5+am_fenrir*0.5", "am_onyx*0.6+am_puck*0.4", "am_echo*0.5+am_liam*0.5", "am_adam*0.5+am_eric*0.5", "am_santa*0.4+am_fenrir*0.6"],
  "GB/f": ["bf_emma", "bf_isabella", "bf_emma*0.5+bf_lily*0.5", "bf_isabella*0.5+bf_alice*0.5", "bf_alice*0.5+bf_emma*0.5", "bf_lily*0.6+bf_isabella*0.4"],
  "GB/m": ["bm_george", "bm_daniel*0.5+bm_george*0.5", "bm_lewis*0.5+bm_fable*0.5", "bm_fable*0.6+bm_daniel*0.4", "bm_lewis*0.6+bm_george*0.4", "bm_daniel*0.6+bm_lewis*0.4"],
};
const langOf = spec => (/^b/.test(spec) ? "en-gb" : "en-us");
const speedFor = age => (age === "old" ? 0.93 : age === "young" ? 1.05 : 1.0);
export function recordedCast(caseData) {
  const caseId = caseData && caseData.id || "";
  const taken = new Map();   // pool -> next index
  const byKey = new Map();
  const assign = prof => {
    const pool = `${prof.region === "US" ? "US" : "GB"}/${prof.gender === "f" ? "f" : "m"}`, list = POOLS[pool];
    const i = taken.get(pool) || 0; taken.set(pool, i + 1);
    return { spec: list[i % list.length], speed: +(speedFor(prof.age) + (i >= list.length ? 0.04 : 0)).toFixed(2) };
  };
  for (const w of (caseData && caseData.witnesses) || []) {
    const prof = profileFor(w.name, { caseId, witnessId: w.id, role: w.role, gender: w.gender });
    if (!byKey.has(prof.key)) byKey.set(prof.key, assign(prof));
  }
  return function castOf(prof) {
    let c = REGULARS[prof.key] || OFFICIALS[prof.key] || byKey.get(prof.key);
    if (!c) {   // someone who is not on the witness list (a comic bubble, a scene line): a stable pick from the pool
      const pool = `${prof.region === "US" ? "US" : "GB"}/${prof.gender === "f" ? "f" : "m"}`, list = POOLS[pool];
      c = { spec: list[hash32(prof.key) % list.length], speed: speedFor(prof.age) };
      byKey.set(prof.key, c);
    }
    return { ...c, lang: langOf(c.spec) };
  };
}
// Quotation marks around a sentence do not change how it is said ("“I keep the room.”" is the statement quoted back).
export const keyText = s => String(s).trim().replace(/^["“”'‘’]+|["“”'‘’]+$/g, "").replace(/["“”]/g, '"').trim();
export const clipKey = (cast, sentence) => {
  const s = `${cast.spec}|${cast.speed}|${keyText(sentence)}`;
  return hash32(s).toString(16).padStart(8, "0") + hash32(s, 0x9e3779b9).toString(16).padStart(8, "0");
};
