// LEACH CASE, ADULT PASS (draft). Imported by cases/leach.js as `adult`, `diagrams` and `exhibits`.
// CHILD-VICTIM CASE (childVictims: true in cases/leach.js): shown at Summary level only (src/detail.js effectiveLevel,
// tools/check.mjs [child-cap], docs/CONTENT_POLICY.md "Special cases"). Every passage and every exhibit description has a
// `summary` and NO other variant, so Record and Full fall back to the same text. No diagram. No injury, remains, scene or
// body detail appears anywhere, in any variant.
// Source of every fact: docs/ADULT_RESEARCH_bundy.md section 8 (rows L1 to L26), rated A (the Supreme Court's own slip
// opinion), and re-read against the raw text for this build (docs/LEACH_VERIFY.md; verify script output in the commit body).
// Raw text: Bundy v. State, 471 So. 2d 9 (Fla. 1985), No. 59,128, slip opinion, 9 May 1985 (FSU Law Library docket copy).
// `page` = the printed slip-opinion page. Quotations are verbatim; where the opinion's own words name the defendant or a
// private witness, the player-facing text paraphrases instead of quoting those words (the defendant is "the defendant";
// witnesses are role-only).
// DELIBERATELY NOT USED (do not add): the rest of the sentence that gives the condition of the remains; the trial court's
// finding's statement of the cause of death (it describes the body and clothing); the Supreme Court's sentence
// on the autopsy reports (W31-B: no cause of death is stated at any level);
// the opinion's "thirty-six" line about other crimes; the comparison cases on p. 22; the State's brief; any age.
// "neck region" is the trial court's wording and is left out on purpose: it is a body detail and the game needs only that
// the trial court named a cause and the Supreme Court said none could be determined.
// tag RECORD = stated in the cited source; DISPUTED = two statements in the record differ (the text says whose).
const OP = "Bundy v. State, 471 So. 2d 9 (Fla. 1985), No. 59,128, Supreme Court of Florida, slip opinion of 9 May 1985";
const P = (id, tag, source, page, summary, extra = {}) => ({ id, tag, graphic: false, rating: "A", source, page, summary, ...extra });

export const adult = {
  heading: "the Orlando trial: identification, the van evidence and the sentence",
  remembrance: "Kimberly Leach, a child, was reported missing from her junior high school in Lake City, Florida, on 9 February 1978. She is named first and remembered as a person. This record is about a trial and a sentence. It does not describe how she died.",
  notice: "This section is the record, not a dramatisation, and this case involves a child victim, so it is shown at Summary level only. It is about one murder trial in Orlando in 1980 and the Supreme Court of Florida's review of it in 1985: how a witness was identified, what the van evidence did and did not show, and what the death sentence rested on. No injuries are described, no scene is described and no image is shown. Where two statements in the record differ, the passage is marked DISPUTED and says whose they are.",
  sections: [
    { id: "case", title: "The case and the court", passages: [
      P("missing", "RECORD", OP, "1",
        "Kimberly Leach was reported missing from her junior high school in Lake City, Florida, on 9 February 1978."),
      P("indicted-venue", "RECORD", OP, "1",
        "The defendant was indicted on 21 July 1978 for murder and kidnapping. He asked for a change of venue; it was granted and the case was moved to the circuit court in Orange County, Orlando, Florida."),
      P("convicted", "RECORD", OP, "1-2",
        "In Orlando the defendant was convicted of kidnapping and first-degree murder. The jury recommended death. He was sentenced to life imprisonment for the kidnapping and to death for the murder."),
      P("trial-year", "RECORD", OP, "17",
        "The trial was held in 1980."),
      P("appeal", "RECORD", OP, "1",
        "The defendant appealed to the Supreme Court of Florida from his conviction of first-degree murder and from the imposition of the death sentence after the jury had recommended death. The court decided the appeal on 9 May 1985."),
    ] },
    { id: "identification", title: "Who saw what: the identification", passages: [
      P("crossing-guard", "RECORD", OP, "3",
        "Before the indictment, one witness placed the defendant and a white van at the junior high school that morning: a school crossing guard, who said he saw a man he identified as the defendant driving a white van in front of the school."),
      P("eyewitness-account", "RECORD", OP, "4",
        "The State's one eyewitness to the kidnapping reported to the Lake City police on 18 July 1978 that the profile of a person on a television newscast looked very like a man he had seen with a child near the school several months earlier. He later said he saw a man leading a child into a white van."),
      P("hypnosis-twice", "RECORD", OP, "4",
        "An assistant state attorney asked the eyewitness to undergo hypnosis to refresh his memory. He agreed and was hypnotized twice."),
      P("defence-hypnosis", "DISPUTED", OP, "4; 12",
        "The defence said the delay of almost six months, the amount of information the witness had taken in during it, and the misuse of hypnosis made an irreparable misidentification likely. Its two experts said the witness should never have been hypnotized and that his testimony was unreliable."),
      P("three-details", "RECORD", OP, "15",
        "The court found that the witness's testimony was refreshed under hypnosis as to only three details, and that sufficient evidence existed, without the tainted testimony, on which the jury could have based its conviction."),
      P("hypnosis-rule", "RECORD", OP, "13",
        "The court held that hypnotically refreshed testimony is inadmissible in a criminal trial in Florida, but that hypnosis does not render a witness incompetent to testify to facts demonstrably recalled before the hypnosis."),
      P("prospective", "RECORD", OP, "13",
        "The court held that the new rule applies to hypnosis sessions held after this case becomes final: it supported a holding of prospective application only."),
      P("concurrence", "RECORD", OP, "23",
        "The Chief Justice concurred in the result, finding that the witness's testimony rested on his independent recollection. He called the eyewitness identification the crucial link in the chain of circumstantial evidence of the defendant's guilt."),
    ] },
    { id: "van", title: "The van and the other evidence", passages: [
      P("van-missing", "RECORD", OP, "3",
        "The manager of the Florida State University Media Center testified that a van belonging to the Center disappeared in early February 1978. It was found several days later and examined for physical evidence."),
      P("van-negatives", "RECORD", OP, "3",
        "Fingerprints and hair sample comparisons taken could not be linked to the defendant or to the child. Soil samples taken from the van were different from the soil samples taken from the other location the State relied on."),
      P("group-b", "RECORD", OP, "3",
        "A sample from the van's carpet was found to be group B. The child had that type, as does over fifteen percent of the human population."),
      P("fibres", "RECORD", OP, "3",
        "A fibre analyst testified that it was extremely probable that the defendant's clothing and the child's clothing had both come in contact with the van's carpet, and that each had probably come in contact with the other."),
      P("hotel", "RECORD", OP, "3",
        "Two Lake City Holiday Inn employees and the State's handwriting expert established that the defendant had registered at the hotel on 8 February 1978 under another name."),
      P("flight", "RECORD", OP, "18-19",
        "The court held that two incidents of flight were properly admitted as circumstantial evidence of guilt: the defendant was arrested in Pensacola six days after the child disappeared, after fleeing from an officer, and had fled from another officer two days after the crime."),
    ] },
    { id: "sentence", title: "The sentence", passages: [
      P("trial-court-finding", "DISPUTED", OP + " (quoting the trial court's finding)", "19",
        "The trial court's sentencing finding, as the Supreme Court quotes it, concludes that the kidnapping was heinous, atrocious and cruel. The Supreme Court's own answer follows."),
      P("no-basis", "RECORD", OP, "20",
        "The defence argued that there was no proof of the circumstances, so the court had no factual basis for a finding that the killing was especially heinous, atrocious or cruel. The Supreme Court wrote: \"We must agree.\""),
      P("prior-sentence", "RECORD", OP, "20-21",
        "The defence challenged two other circumstances as an impermissible doubling: that the crime was committed while the defendant was under sentence of imprisonment, and that he had previously been convicted of another capital felony or a felony involving the use or threat of violence. The court held that each requires proof of a fact the other does not, and that the trial court did not err in finding both."),
      P("three-found", "RECORD", OP, "21",
        "The Supreme Court wrote: \"We conclude that the trial court correctly found three aggravating circumstances and no mitigating circumstances.\""),
      P("affirmed", "RECORD", OP, "22",
        "After weighing the evidence, the court concluded that the sentence of death was justified and appropriate under Florida law, and wrote: \"We affirm the judgments of conviction and sentence of death.\""),
    ] },
  ],
};

// No diagrams: a child-victim case renders none, and the record gives no positions that can be drawn.
export const diagrams = { note: "", items: [] };

// Redacted exhibit cards (src/exhibit.js). Each description has a summary variant; none shows a person or a place.
export const exhibits = [
  { id: "H", kind: "document", title: "The record of the eyewitness's hypnosis", location: "Supreme Court of Florida opinion, page 4", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: OP, page: "4",
      summary: "An assistant state attorney asked the State's one eyewitness to undergo hypnosis to refresh his memory. He agreed and was hypnotized twice." } },
  { id: "V", kind: "object", title: "The van from the university Media Center", location: "Examined for physical evidence", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: OP, page: "3",
      summary: "Fingerprint and hair comparisons could not be linked to the defendant or to the child. A carpet sample was group B, a type the child had and over fifteen percent of the population share." } },
  { id: "A", kind: "document", title: "The Supreme Court's answer on the heinous finding", location: "Supreme Court of Florida opinion, page 20", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: OP, page: "20",
      summary: "The defence argued that there was no factual basis for a finding that the killing was especially heinous, atrocious or cruel. The Supreme Court wrote: \"We must agree.\"" } },
];
