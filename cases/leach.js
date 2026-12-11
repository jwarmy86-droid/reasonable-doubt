// CASE (DRAFT): State of Florida v. the defendant (the Kimberly Leach case), Orange County Circuit Court, Orlando,
// Florida, 1980, reviewed as the Supreme Court of Florida's record stood on appeal (Bundy v. State, 471 So. 2d 9,
// No. 59,128, decided 9 May 1985). OWNER DECISION 2026-11-15: the Leach trial is its own child-victim case.
// Role: Jeri and Cass REVIEW THE RECORD for the appeal: what the identification, the van evidence and the sentence
// rested on. Review of the trial's legal and evidentiary questions only; the crime itself is never described.
// Fact source: the Supreme Court's own slip opinion ONLY (docs/ADULT_RESEARCH_bundy.md section 8, rows L1 to L26, A rows),
// re-read against the raw text (docs/LEACH_VERIFY.md). No brief and no secondary source is used. Every quotation is a
// verbatim substring of the opinion (tools: scratchpad verify script; output in the commit body).
// CHILD-VICTIM RULES: Summary level only (childVictims: true); NO age beyond the verified "a child"; NO injury, remains,
// scene or body detail; NO sexual wording; NO killer point of view; no nickname; the defendant is "the defendant".
// Child-victim sweep (W31-B): NO statement about how she died is used anywhere (neither the trial court's finding nor the
// Supreme Court's sentence on the autopsy reports). The heinous-finding argument is told without a cause or circumstance; the
// rest of that sentence (a body detail) is deliberately left out, and the game says so.
// NAMES (standing rule): the witnesses and officials in the opinion are never named; each statement is a title-only,
// dramatised restatement. The only people named are Kimberly Leach (remembered, once, plainly) and, in the source
// citation only, the case caption. Mistaken claims are invented teaching devices and say so.
// Real-person content: stays "draft" until the Historian check and owner sign-off (gate 6).
import { adult, diagrams, exhibits } from "./leach-adult.js";   // adult pass: Summary only, no diagrams

export const NAMES = {
  ident: "The State's identification case",   // title only: the crossing guard and the one eyewitness are not named
  van: "The State's van evidence",            // title only: the Media Center manager and the analysts are not named
  sentencing: "The trial court's sentencing findings",
  defence: "The defence argument on review",
};
const TEACHING_NOTE = "Teaching note: the mistaken claim you caught is an invented device for this game, not something the court said.";
const CARD_TEACHING = " A mistaken claim here is an invented device for this game, not something the court said.";
const OP = "Bundy v. State, 471 So. 2d 9 (Fla. 1985), No. 59,128, Supreme Court of Florida, slip opinion of 9 May 1985, text of the court's own opinion (Florida State University Law Library docket copy) - https://library.law.fsu.edu/Digital-Collections/flsupct/dockets/59128/op-59128.pdf";
const sop = pg => "Supreme Court of Florida slip opinion, " + pg;

export default {
  id: "leach-1980",
  tone: "sober", // src/engine.js isSober: no slapstick Cass or MD lines
  status: "signed-off", // signed off by the owner 2026-11-16 ("sign off on all drafts waiting for me"); open items recorded in docs/OWNER_SIGNOFF_SHEET.md
  childVictims: true, // child victim: capped at Summary everywhere (src/detail.js effectiveLevel, tools/content.mjs childProblems)
  track: "historical",
  resultFrame: "stands",   // [owner 2026-11-16] real conviction stands: neutral result labels (docs/RESULT_LABELS.md); Frank and Maamtrasna keep the reasonable-doubt labels (outcomes later pardoned)
  dramatization: true,
  minAge: 18,
  contentTopics: ["Child victim", "Death sentence", "Hypnosis evidence"],
  contentWarnings: [
    "A child was reported missing from her school in 1978 and was killed. This is stated in plain words only. Nothing is shown and no injuries are described.",
    "A death sentence: the defendant was sentenced to death and the Supreme Court of Florida affirmed it in 1985. This is stated plainly, with no depiction.",
    "This case involves a child victim, so it is shown at Summary level only. The Case file's adult record is the court's own account of the trial: identification, the van evidence and the sentence. It describes no injuries and no scene and shows no images.",
    "Recommended for players 18 and over.",
  ],
  title: "The Orlando Record",
  subtitle: "The Leach case, Orange County, Florida, 1980: what the sentence rested on",
  role: "In 1985 you review the record of the Orlando trial, testing the identification, the van evidence and the finding that the killing was especially heinous, atrocious or cruel.",
  maxPenalties: 5,
  intro: [
    "Florida, 1985, reopened from the archive. Kimberly Leach, a child, was reported missing from her junior high school in Lake City on 9 February 1978. A man was tried for her murder in Orlando in 1980 and sentenced to death. The Supreme Court of Florida is now reviewing the record.",
    "Your task is not to describe what happened to her. It is to test what the identification, the van evidence and the death sentence rested on, and to say what the court should do.",
  ],
  // Comic intro (renderer: src/comic.js). No real person speaks invented words in a bubble; Jeri and Cass are the
  // game's own characters. The cards never state the contradictions.
  introComic: {
    comic: [
      { caption: "ARCHIVED CASE FILE. Florida, 1978 to 1985. The Supreme Court's opinion and nothing else. What follows is a reconstruction.", art: "establish", layout: "wide", fx: "archive",
        bubble: { speaker: "Jeri", text: "Before anything else in this file: Kimberly Leach, a child, from Lake City." } },
      { caption: "On 9 February 1978 she was reported missing from her junior high school in Lake City, Florida. The case was moved to Orlando for trial in 1980.", art: "bg", fx: "archive" },
      { caption: "A school crossing guard said he saw the defendant driving a white van in front of the school. The State's one eyewitness came forward on 18 July 1978.", art: "witness:ident", layout: "tall" },
      { caption: "The eyewitness was hypnotized twice to refresh his memory before he described what he saw.", art: "evidence:hypnosis-record", fx: "zoom" },
      { caption: "A van from a university Media Center was examined. Fingerprint, hair and soil comparisons could not be linked.", art: "witness:van" },
      { caption: "The jury recommended death. The trial court found the killing heinous, atrocious and cruel.", art: "witness:sentencing" },
      { caption: "In 1985 the Supreme Court of Florida reviews the record: what the identification and the sentence rested on.", art: "witness:sentencing", fx: "zoom",
        bubble: { speaker: "Cass", text: "Cass sits very still and listens to every word." } },
      { caption: "In the reconstruction, Jeri reviews the record, with Cass at her feet.", art: "jeri", layout: "wide",
        bubble: { speaker: "Jeri", text: "Not what happened to her. What the court could and could not say." } },
    ],
    cards: [
      { kind: "remembrance", name: "Kimberly Leach", art: "bg",
        note: "A child, reported missing from her junior high school in Lake City, Florida, on 9 February 1978. This file begins with her. It is about a trial and a sentence." },
      { kind: "accused", name: "The defendant", art: "silhouette", note: "Tried at Orlando in 1980 for the murder and kidnapping of Kimberly Leach, convicted, and sentenced to death. No portrait is shown." },
      { kind: "witness", name: NAMES.ident, art: "witness:ident", note: "The State's evidence that put the defendant and a white van at the school." + CARD_TEACHING },
      { kind: "witness", name: NAMES.van, art: "witness:van", note: "What the van, the typing and the fibres were said to show." + CARD_TEACHING },
      { kind: "witness", name: NAMES.sentencing, art: "witness:sentencing", note: "What the trial court found when it sentenced the defendant to death." + CARD_TEACHING },
      { kind: "witness", name: NAMES.defence, art: "witness:defence", note: "What was argued for the defendant when the sentence was reviewed." + CARD_TEACHING },
      { kind: "evidence", name: "The hypnosis", art: "evidence:hypnosis-record", note: "What was done to the one eyewitness before he described what he saw." },
      { kind: "evidence", name: "The van's results", art: "evidence:van-negatives", note: "What the comparisons could and could not link." },
      { kind: "evidence", name: "The argument on the heinous finding", art: "evidence:no-factual-basis", note: "What the defendant argued about the heinous finding." },
    ],
    sources: [OP],
    mission: "Jeri and Cass review the record of the Orlando trial. Press each statement and present the record that does not fit: the task is not to describe the crime, but to judge what the identification and the sentence rested on.",
  },
  adult, diagrams, exhibits,   // adult pass (cases/leach-adult.js)
  tutorialHints: [
    "Press each statement to hear more, then present the record that clashes with it. Start with the State's identification case.",
    "Cass's Alert Bark tells you if the current statement hides a contradiction. You only get three. A wrong present costs a penalty; five and the review fails. Some statements are fair points: not every one hides a contradiction.",
    "One record starts out missing; Cass's Fetch can find it, and she has one try.",
  ],
  sources: ["Adult record: the court's own account of the trial in the Case file draws only on the source below.", OP],
  notes: [
    "Contradictions: i2 'remembered on his own, nothing was done to help him' vs hypnosis-record (opinion p. 4); v1 'fingerprints, hair and soil lead back' vs van-negatives (p. 3); v2 'the stains prove she was in the van' vs group-b (p. 3; locked); s2 'heinous, atrocious and cruel' vs no-factual-basis (p. 20); d1 'if that finding falls the sentence falls' vs three-found (p. 21); d2 'the new rule reaches this trial' vs prospective-rule (pp. 13-14). Fair points (no contradiction): i1, i3, i4, v3, v4, s3, d3. (Child-victim sweep: the trial court's cause-of-death sentence and the Supreme Court's autopsy sentence are not used; statement s1 and evidence autopsy-sentence were removed.)",
    "NOT USED, on purpose: the rest of the trial court's finding (it describes the body and clothing); any statement of the cause of death or the autopsy; 'neck region'; any age; the 'thirty-six' line about other crimes; the comparison cases on page 22; the briefs. The opinion's own first line gives her age; the game says 'a child'.",
    "UNVERIFIED / OPEN: who Kimberly Leach was (no source read); the third aggravating circumstance is not identified in the passages read (the opinion text names two); the month of the verdict is not in the opinion.",
  ],
  cass: {
    barks: 3,
    fetches: 1,
    fetchJokes: [
      "Cass brings back the wrong page, the title page of the opinion, and sets it down gently. Not that one. She goes back to the shelf.",
      "Cass returns with a court clerk's index card, looks at Jeri, and quietly tries again.",
    ],
  },
  evidence: [
    { id: "hypnosis-record", icon: "document", name: "What was done before he described it",
      desc: "The State's one eyewitness reported to the Lake City police on 18 July 1978 that the profile of a person on a television newscast bore a striking resemblance to a man he had seen with a child near the junior high school several months earlier. An assistant state attorney then asked him \"to undergo hypnosis to refresh his memory\". He agreed and \"was hypnotized twice\". Only after that did he say he saw a man leading a child into a white van. (Supreme Court of Florida slip opinion, p. 4.)" },
    { id: "van-negatives", icon: "object", name: "What the van comparisons did not link",
      desc: "The Media Center manager testified that a university van disappeared in early February 1978. The court records that fingerprint and hair sample comparisons \"could not be linked to\" the defendant or to the child. It also records that soil samples taken from the van were different from the soil samples taken from the other location the State relied on. (Slip opinion, p. 3.)" },
    { id: "group-b", icon: "document", name: "The typing of the carpet sample", locked: true,
      desc: "The court records that a sample from the van's carpet were found to be group B, and that the child had that type, \"as does over fifteen percent of the human population\". (Slip opinion, p. 3.)" },
    { id: "no-factual-basis", icon: "document", name: "The argument on the heinous finding",
      desc: "The statute makes it an aggravating circumstance that \"The capital felony was especially heinous, atrocious or cruel.\" The defendant argued that there was no proof of the circumstances, so the court had no factual basis for finding that this aggravating factor exists. The Supreme Court answered: \"We must agree.\" (Slip opinion, pp. 19-20.)" },
    { id: "three-found", icon: "document", name: "The three aggravating circumstances",
      desc: "The Supreme Court held that the trial court did not err in finding both of two challenged circumstances, and concluded: \"We conclude that the trial court correctly found three aggravating circumstances and no mitigating circumstances.\" It then wrote: \"We affirm the judgments of conviction and sentence of death.\" (Slip opinion, pp. 21-22.)" },
    { id: "prospective-rule", icon: "document", name: "When the new hypnosis rule applies",
      desc: "The court held hypnotically refreshed testimony inadmissible in Florida criminal trials, but said the \"need for finality in criminal cases support a holding of prospective application only\": the rule applies to hypnosis sessions held after this case becomes final. It also found the testimony was refreshed under hypnosis \"as to only three details\" and that sufficient evidence existed \"absent the tainted testimony\". (Slip opinion, pp. 13-15.)" },
  ],
  witnesses: [
    {
      id: "ident",
      name: NAMES.ident,
      role: "The State's evidence placing the defendant and a white van at the school (a composite; title only)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "i1", dramatization: true,
          source: sop("p. 3: a school crossing guard \"testified that he saw a man whom he identified as\" the defendant \"driving a white van in front of the school\"; wording condensed"),
          text: "A school crossing guard saw the defendant driving a white van in front of the school that morning.",
          press: ["Before the indictment he was the only witness who placed the defendant and a white van at the school.", "That is the court's description of what he testified. It is not a finding that he was right."] },
        { id: "i2", dramatization: true,
          source: sop("p. 4 (the eyewitness reported on 18 July 1978 and was asked to undergo hypnosis); the claim is dramatized"),
          text: "Our one eyewitness remembered it all by himself. He saw a man leading a child into a white van, and nothing was done to help him remember.",
          press: ["He went to the Lake City police on 18 July 1978, after seeing a profile on a television newscast that looked to him like the man he had seen.", "That was months after the day itself. The defence said it was almost six months."],
          contradictedBy: "hypnosis-record", wrong: "What was done to the eyewitness after he came forward and before he described what he saw?",
          explain: "An assistant state attorney asked him to undergo hypnosis to refresh his memory, and he was hypnotized twice. Only afterwards did he say he saw a man leading a child into a white van. That does not by itself make him wrong: the court later found his testimony was refreshed under hypnosis as to only three details. But it was not true that nothing was done to help him remember. " + TEACHING_NOTE },
        { id: "i3", dramatization: true,
          source: sop("p. 15: \"refreshed under hypnosis as to only three details\"; \"sufficient evidence does exist, absent the tainted testimony\""),
          text: "The hypnosis added only three details, and the court found enough evidence without them.",
          press: ["The court found the hypnosis refreshed only three details.", "It said there was no reasonable possibility that the tainted testimony contributed to the conviction."] },
        { id: "i4", dramatization: true,
          source: sop("pp. 18-19: the two incidents of flight; \"a reasonable inference\"; wording condensed"),
          text: "Six days after the child disappeared the defendant fled from an officer in Pensacola, and two days after it he fled from another. A jury may take that as consciousness of guilt.",
          press: ["The court held that it was a reasonable inference that he fled out of consciousness of guilt for this crime.", "It found no defect that would make the flight evidence inadmissible."] },
      ],
    },
    {
      id: "van",
      name: NAMES.van,
      role: "The van, the typing and the fibres (a composite; title only)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "v1", dramatization: true,
          source: sop("p. 3: fingerprint and hair comparisons \"could not be linked\"; soil \"different\"; the claim is dramatized"),
          text: "The van tells the whole story. Fingerprints, hair and soil all lead back to the defendant and the child.",
          press: ["A van belonging to the university's Media Center disappeared in early February 1978, and was found several days later.", "It was examined for physical evidence."],
          contradictedBy: "van-negatives", wrong: "What did the court record about the fingerprint, hair and soil comparisons?",
          explain: "The court records the opposite: the fingerprint and hair comparisons could not be linked to the defendant or to the child, and the soil samples from the van were different from the soil samples from the other location the State relied on. The van evidence was real, but it did not include fingerprints, hair or soil that tied them to it. " + TEACHING_NOTE },
        { id: "v2", dramatization: true,
          source: sop("p. 3: a sample from the van's carpet typed group B; the child had that type, \"as does over fifteen percent of the human population\"; the claim is dramatized"),
          text: "A sample from the van's carpet matched the child's type. That proves she was in the van.",
          press: ["The sample was typed as group B.", "The child had that type."],
          contradictedBy: "group-b", wrong: "How common is that type? Cass may be able to find the record with Fetch.",
          explain: "The court records that the child had that type, as does over fifteen percent of the human population. A type shared by that many people does not by itself point to one person. It was part of the State's case, but it did not prove the claim made here. " + TEACHING_NOTE },
        { id: "v3", dramatization: true,
          source: sop("p. 3: the fibre analyst; \"extremely probable\""),
          text: "A fibre analyst said it was extremely probable that the clothing of the defendant and of the child had both come in contact with the van's carpet.",
          press: ["The analyst said each had probably come in contact with the other as well.", "That is the analyst's opinion, in the court's words: extremely probable."] },
        { id: "v4", dramatization: true,
          source: sop("p. 3: two hotel employees and a handwriting expert; \"under another name\""),
          text: "Two hotel employees and a handwriting expert showed that the defendant registered at the Lake City Holiday Inn on 8 February 1978 under another name.",
          press: ["That is the day before the child was reported missing.", "The court records it as established by those witnesses."] },
      ],
    },
    {
      id: "sentencing",
      name: NAMES.sentencing,
      role: "What the trial court found when it sentenced the defendant to death (title only)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "s2", dramatization: true,
          source: sop("p. 19, the trial court's finding: \"this kidnapping was indeed heinous, atrocious and cruel\"; the claim is dramatized"),
          text: "The court found that this kidnapping was indeed heinous, atrocious and cruel, and that is an aggravating circumstance.",
          press: ["The statute asks whether the capital felony was especially heinous, atrocious or cruel.", "The defendant challenged that finding on appeal."],
          contradictedBy: "no-factual-basis", wrong: "What did the Supreme Court say when the defendant argued that there was no factual basis for that finding?",
          explain: "The defendant argued that there was no proof of the circumstances, so the court had no factual basis for the finding. The Supreme Court answered: \"We must agree.\" The finding that the killing was especially heinous, atrocious or cruel was not upheld. " + TEACHING_NOTE },
        { id: "s3", dramatization: true,
          source: sop("pp. 20-21: the trial court found the defendant \"under sentence for aggravated kidnapping in the State of Utah\"; \"did not err in finding both aggravating circumstances\""),
          text: "The court also found that the defendant was under a sentence of imprisonment when this crime was committed, and had a previous conviction for a felony involving violence.",
          press: ["The defence said counting both was an impermissible doubling.", "The Supreme Court held that each requires proof of a fact the other does not, and that the trial court did not err in finding both."] },
      ],
    },
    {
      id: "defence",
      name: NAMES.defence,
      role: "What was argued for the defendant on review (a composite; title only)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "d1", dramatization: true,
          source: sop("pp. 20-21: the Supreme Court \"must agree\" on the heinous finding, yet concludes \"three aggravating circumstances\"; the claim is dramatized"),
          text: "The finding that the killing was especially heinous, atrocious or cruel cannot stand, so the death sentence cannot stand either.",
          press: ["On the first part the court said: \"We must agree.\"", "Look at how many circumstances the trial court found, and how many the Supreme Court accepted."],
          contradictedBy: "three-found", wrong: "How many aggravating circumstances did the Supreme Court say were correctly found?",
          explain: "The court agreed on the heinous finding, but concluded that the trial court \"correctly found three aggravating circumstances and no mitigating circumstances\". It weighed the evidence, held that the sentence of death was justified and appropriate under Florida law, and affirmed. One circumstance failing did not make the sentence fall. " + TEACHING_NOTE },
        { id: "d2", dramatization: true,
          source: sop("pp. 13-15: \"prospective application only\"; \"sufficient evidence does exist, absent the tainted testimony\"; the claim is dramatized"),
          text: "The court has now held hypnotically refreshed testimony inadmissible. That rule reaches this trial, so the conviction must fall.",
          press: ["The court held hypnotically refreshed testimony inadmissible in a criminal trial in Florida.", "A rule can apply only to the future. Look at how the court dealt with that question."],
          contradictedBy: "prospective-rule", wrong: "When did the court say the new rule on hypnosis applies?",
          explain: "The court held the new rule to be of \"prospective application only\": it applies to hypnosis sessions held after this case becomes final. And it found that, absent the tainted testimony, sufficient evidence existed on which the jury could have based its conviction. The rule is a real change in Florida law, but it did not by itself undo this conviction. " + TEACHING_NOTE },
        { id: "d3", dramatization: true,
          source: sop("p. 12: the defence experts' opinion was that the witness's \"testimony was unreliable\""),
          text: "The defence experts said the hypnosis was done badly and that the eyewitness's testimony was unreliable.",
          press: ["They said the witness should never have been hypnotized, because of the time that had passed and all that he had learned about the event meanwhile.", "The court was persuaded that hypnosis is not reliable enough, and made a rule for the future."] },
      ],
    },
  ],
  verdictOptions: [
    { id: "affirm", label: "The conviction and the death sentence stand, but the finding that the killing was heinous, atrocious or cruel cannot", result: "win",
      text: "You set the record out. The one eyewitness was hypnotized twice, but the hypnosis refreshed only three details and the court found enough evidence without them; the rule against such testimony looks forward only. The van gave no fingerprint, hair or soil link, and a typing shared by over fifteen percent of the population. And on the finding that the killing was heinous, atrocious or cruel, the court said it plainly: it agreed there was no factual basis for that finding. But the sentence rested on three aggravating circumstances and no mitigating circumstances, and you say that it stands. That is what the Supreme Court of Florida decided on 9 May 1985." },
    { id: "sentence-falls", label: "Set the death sentence aside because the heinous, atrocious or cruel finding fails", result: "partial",
      text: "You are right that the finding fails: the court agreed there was no factual basis for it. But the Supreme Court concluded that the trial court correctly found three aggravating circumstances and no mitigating circumstances, weighed the evidence, and affirmed the sentence of death. One circumstance falling did not set the sentence aside." },
    { id: "reverse", label: "Reverse the conviction because the one eyewitness was hypnotized", result: "lose",
      text: "You treat the hypnosis as decisive. The court did hold hypnotically refreshed testimony inadmissible going forward, but only for sessions held after this case becomes final, and it found the testimony was refreshed as to only three details and that sufficient evidence existed without them. The conviction was affirmed." },
    { id: "affirm-all", label: "Affirm everything the trial court found, including that the killing was heinous, atrocious or cruel", result: "lose",
      text: "You defer to every finding. But the Supreme Court agreed there was no factual basis for the heinous, atrocious or cruel finding, and did not uphold it." },
  ],
  epilogue: [
    "On 9 May 1985 the Supreme Court of Florida affirmed the judgments of conviction and the sentence of death. It did not uphold the finding that the killing was especially heinous, atrocious or cruel, and it held hypnotically refreshed testimony inadmissible in criminal trials from then on.",
    "Kimberly Leach, a child, is remembered first. The record in this game does not describe how she died.",
  ],
  // "What really happened" screen. Facts only from the Supreme Court's opinion. The defendant is "the defendant".
  history: {
    framing: "Archived case: Lake City, Orlando and the Supreme Court of Florida, 1978-1985. You and Cass review the record as it stood on appeal; what follows is a reconstruction.",
    realVerdict: "affirm",
    headline: "Missing 9 February 1978 - convicted at Orlando, 1980 - sentence of death affirmed 9 May 1985",
    outcome: "The defendant was convicted of kidnapping and first-degree murder at Orlando in 1980 and sentenced to life imprisonment for the kidnapping and to death for the murder. On 9 May 1985 the Supreme Court of Florida affirmed both. It did not uphold the finding that the killing was especially heinous, atrocious or cruel, and held that the trial court correctly found three aggravating circumstances and no mitigating circumstances.",
    whatHappened: [
      "On 9 February 1978 Kimberly Leach, a child, was reported missing from her junior high school in Lake City, Florida. This file does not describe how she died.",
      "On 21 July 1978 the defendant was indicted for murder and kidnapping. He moved for a change of venue; it was granted, and the case was moved to the circuit court in Orange County, Orlando. The trial was held in 1980.",
      "A school crossing guard said he saw the defendant driving a white van in front of the school. The State's one eyewitness to the kidnapping first came forward on 18 July 1978, after seeing a profile on a television newscast, and was hypnotized twice before he described what he saw. The defence experts said he should never have been hypnotized and that his testimony was unreliable.",
      "A van belonging to a university Media Center had disappeared in early February 1978 and was found several days later. Fingerprint and hair comparisons could not be linked to the defendant or to the child, and the soil samples were different. A carpet sample were group B, a type the child had and over fifteen percent of the population share. A fibre analyst said it was extremely probable that the clothing of the defendant and of the child had both come in contact with the van's carpet. The defendant had registered at a Lake City hotel on 8 February 1978 under another name.",
      "The jury recommended death. At sentencing the trial court found that the killing was heinous, atrocious and cruel.",
      "On 9 May 1985 the Supreme Court of Florida decided the appeal. It held hypnotically refreshed testimony inadmissible in criminal trials, applied only to sessions held after the case becomes final, and found that sufficient evidence existed without the three details refreshed by hypnosis. On the sentence it agreed that there was no factual basis for the heinous, atrocious or cruel finding. It concluded that the trial court had correctly found three aggravating circumstances and no mitigating circumstances, and affirmed the judgments of conviction and sentence of death.",
      "Gameplay uses titles, not names, for every witness and official. The defendant is called the defendant. Kimberly Leach is the reason this file exists. Remember her first.",
    ],
    sources: [OP],
    comic: [
      { caption: "Lake City, Florida, 9 February 1978. Kimberly Leach, a child, is reported missing from her junior high school.", art: "bg",
        bubble: { speaker: "Jeri", text: "Her first. She is the reason this file exists." } },
      { caption: "Orlando, 1980. A crossing guard, one hypnotized eyewitness, a van that gave no fingerprint, hair or soil link. The jury recommends death.", art: "witness:ident" },
      { caption: "9 May 1985. The Supreme Court of Florida agrees there is no factual basis for the heinous finding.", art: "evidence:no-factual-basis" },
      { caption: "The court concludes the trial court correctly found three aggravating circumstances and no mitigating circumstances. The judgments of conviction and sentence of death are affirmed.", art: "witness:sentencing" },
      { caption: "A record that says what it can say, and no more.", art: "jeri",
        bubble: { speaker: "Jeri", text: "The court said what it could, and no more." } },
    ],
  },
};
