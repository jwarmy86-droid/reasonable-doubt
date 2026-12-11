// WUORNOS (MALLORY TRIAL), ADULT PASS (version 2, thin, draft). ONE shared file, imported by all three role files
// (cases/wuornos-prosecutor.js, -defence.js, -investigator.js) as `adult`, `diagrams` and `exhibits`, the same way the shared
// data in cases/wuornos-common.js flows. State of Florida v. Wuornos (Volusia County, trial January 1992); the Mallory case only.
// Source of every fact: docs/ADULT_RESEARCH_wuornos.md, rows rated A (a court opinion), plus B rows marked B (a party's brief or a
// secondary article). Every quotation here was re-checked as a substring of the raw text, re-fetched in W14-B (verify script and table
// in the commit body): "OP" = the FSU slip opinion of the Florida Supreme Court, 22 Sept 1994 (page = slip page = PDF page).
// Not used: any row rated C; the Humphreys wound count (the court's own two opinions differ; the point is not raised and NO number is given anywhere); the
// blood-alcohol figure; scene staging; the ME's survival-time finding; the coat hanger; the pawn date; Mallory's earlier record (owner
// rule: OUT); any detail of the sexual-violence account beyond one attributed line; the names of officials and of her companion.
// Her words are never used as narration: where the court reports what she said, it is the court's sentence, attributed.
// Owner decisions applied (docs/ROADMAP.md): the seven remembrance cards stay as approved (cases/wuornos-common.js, not edited); the
// defence evidence of an abusive childhood appears ONCE (passage "childhood"), attributed, not as an excuse.
// No diagram: the opinion gives no positions of the car, the body or any person, so nothing is drawn.
// Shown only in the Case file's "Adult record" (src/diagramview.js), behind the 18+ gate, at the player's detail level.
// tag RECORD = stated in the cited source; DISPUTED = sources differ (the text says who). `rating` = the research file's grade.
const OP = "Wuornos v. State, 644 So. 2d 1000 (Fla. 1994), No. 79,484, slip opinion of 22 Sept 1994";
const OP2 = "Wuornos v. State, 644 So. 2d 1012 (Fla. 1994), No. 81,059, slip opinion of 6 Oct 1994";
const INI = "Appellant's Initial Brief, No. 79,484 (a party's brief, not a finding)";
const ANS = "State's Answer Brief, No. 79,484 (a party's brief, not a finding)";
const WIKI = "Aileen Wuornos, Wikipedia (secondary source)";
// OWNER-VETO LINE (Full level only): the one attributed sentence about her later account, with the court's own assessment attached.
// To remove it, delete LATER_ACCOUNT below and its single use in the "her-account" full variant. Nothing of it appears at Summary or Record.
const LATER_ACCOUNT = "The court also reports that in a \"later version of the case, Mallory violently raped her\"; that is her account only, and the court's opinion goes on in detail that is not reproduced here. The court found her statements inconsistent on major points and the claim \"largely controverted\" (next passages), and the concurring justice found her later account \"seriously undermined\" by her first confession.";

export const adult = {
  heading: "the trial record: the evidence, the self-defence claim and the sentence",
  remembrance: "Richard Mallory died in 1989. This trial was about him, and about whether the State proved how and why. Six other men are mentioned below only because the court let the jury hear about them, and each of them was a person with a family. Everything below is the Florida Supreme Court's own wording of the trial record, or a party's brief where it says so, and it is shown only because you chose the adult record.",
  notice: "This section is the record, not a dramatisation. It describes a killing in the court's words, the medical examiner's cause-of-death finding in one sentence, the evidence about other deaths, and the defendant's account that she acted in self-defence. It does not describe the scene, give wound counts or show images. The defendant is never quoted as narration: what she said is reported only as the court reports it. Where the record or the sources differ, the passage is marked DISPUTED and says who disagrees. The conviction was affirmed on appeal, and the sentence was carried out in 2002.",
  sections: [
    { id: "discovery", title: "The car and the body", passages: [
      { id: "car-and-body", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 1-2", page: "1; 2",
        summary: "Richard Mallory's abandoned car was found by a Volusia County deputy on 1 December 1989. His body was found twelve days later.",
        record: "The court states: \"On December 1, 1989, a deputy in Volusia County discovered an abandoned vehicle belonging to Richard Mallory.\" And of Mr. Mallory: \"His body was found December 13, several miles away in a wooded area.\" The opinion says no more than that about the places.",
        full: "The court states: \"On December 1, 1989, a deputy in Volusia County discovered an abandoned vehicle belonging to Richard Mallory.\" And of Mr. Mallory: \"His body was found December 13, several miles away in a wooded area.\" The opinion says no more than that about the places. It records that on 1 December 1989 she told a companion \"she had shot and killed a man early that morning\", and, in the court's wording of what she then said, that \"she abandoned the man's car near Ormond Beach, and left his body in a wooded area.\"" },
    ] },
    { id: "examiner", title: "The medical examiner", passages: [
      { id: "cause-of-death", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 1-2", page: "1; 2",
        summary: "The court gives the cause of death in one sentence. The medical examiner could not say whether he was legally intoxicated.",
        record: "The court's sentence on the cause of death: \"Mallory had been shot several times, but two bullets to the left lung were found to have caused hemorrhaging and ultimately death.\" The medical examiner also determined that he had been drinking, \"though it was not clear whether he was legally intoxicated.\" The court gives no figure for either, and this record gives none.",
        full: "The court's sentence on the cause of death: \"Mallory had been shot several times, but two bullets to the left lung were found to have caused hemorrhaging and ultimately death.\" The medical examiner also determined that he had been drinking, \"though it was not clear whether he was legally intoxicated.\" The court gives no figure for either, and this record gives none. The medical examiner's own report and testimony are not in the sources used here." },
      { id: "intoxication", tag: "DISPUTED", graphic: false, rating: "B",
        source: OP + ", slip op. at 2; " + INI + ", p. 104 of the PDF; " + ANS + ", p. 10 of the PDF", page: "2; 104; 10",
        summary: "The two sides' briefs describe the medical examiner's view on drinking differently. The court says only that it was not clear.",
        record: "The court says only that \"it was not clear whether he was legally intoxicated\". The defendant's brief on appeal says the medical examiner \"conceded that, at the time of the shooting, Mallory was legally intoxicated or very close to it.\" The State's brief says the medical examiner testified \"it was debatable whether Richard Mallory would have been under the influence of alcohol at the time of his death.\" This record states no figure and does not say he was intoxicated." },
    ] },
    { id: "property", title: "The car and the property traced to her", passages: [
      { id: "property-traced", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 7", page: "7",
        summary: "A camera from his car was found in a rented warehouse unit that she had rented under an alias. Other items had been pawned or given away.",
        record: "The court records: \"A camera from Mallory's automobile was found inside the rented warehouse unit, which was opened with a key taken from Wuornos' possession.\" It adds: \"Wuornos had rented the unit under an alias.\" And: \"Other items from Mallory's car had been pawned or given away to others by Wuornos.\"" },
      { id: "bullets", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 5; 7", page: "5; 7",
        summary: "The bullets had similar characteristics, but an expert said the markings were common.",
        record: "For the five bodies that were recovered, the court says \"the bullets all bore similar characteristics.\" On the weapon, \"an expert testified that the particular grooves were fairly common and could be found in other weapons.\" What that evidence proved is the subject of the next section." },
    ] },
    { id: "claim", title: "Her statements and the self-defence claim", passages: [
      { id: "statements", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 2-3", page: "2; 3",
        summary: "She gave taped confessions against a lawyer's advice. The court found her statements inconsistent with each other.",
        record: "The court records: \"Wuornos gave taped confessions to a Volusia sheriff's investigator.\" A lawyer from the public defender's office \"strongly advised Wuornos against confessing both before and during her comments to law officers.\" Of her statements the court says: \"The different statements Wuornos made, however, are inconsistent with each other on major points.\"" },
      { id: "her-account", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 3; 4; 12", page: "3; 4; 12",
        summary: "In the court's summary, her account was that she thought he was going to rob and assault her and that she acted in self-defence. It is her account only.",
        record: "This is her account as the court reports it, and it is not a finding. In the earliest confession the court says she told officers she \"felt Mallory was going to\" take her money and rape her. At trial the court says her \"own testimony at trial portrayed her as the actual victim here.\" The court adds that \"Had the jury believed this testimony, it might have concluded that Wuornos lacked premeditated intent and thus should be convicted of some lesser degree of homicide or acquitted.\"",
        full: "This is her account as the court reports it, and it is not a finding. In the earliest confession the court says she told officers she \"felt Mallory was going to\" take her money and rape her. " + LATER_ACCOUNT + " At trial the court says her \"own testimony at trial portrayed her as the actual victim here.\" The court adds that \"Had the jury believed this testimony, it might have concluded that Wuornos lacked premeditated intent and thus should be convicted of some lesser degree of homicide or acquitted.\"" },
      { id: "court-held", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 12; 16; 18", page: "12; 16; 18",
        summary: "The court held that the jury and judge were entitled to reject her account, and called the claim largely controverted by the record.",
        record: "The court found her trial testimony \"obviously was inconsistent with her own prior confessions made to law officers and others.\" It held that the \"judge and jury were entitled to reject that testimony as self-serving, unbelievable in light of Wuornos' constantly changing confessions\". Of the claim itself: \"we believe that claim was largely controverted by the facts of the murder and the similar crimes evidence\". The court did not hold that nothing happened to her; it held that the trial court and jury were entitled to disbelieve her account." },
      { id: "concurrence", tag: "DISPUTED", graphic: false, rating: "A",
        source: OP + ", slip op. at 27-28 (a Justice concurring specially)", page: "27; 28",
        summary: "One justice, agreeing with the result, wrote that the facts present two different pictures and that her claim was colorable but seriously undermined.",
        record: "A concurring Justice wrote: \"The facts here present two quite different pictures of Aileen Wuornos.\" He said her later statements and testimony alone \"established a colorable claim of self-defense\", but that their believability \"is seriously undermined by her initial confession and other inconsistent statements.\" He joined the court's result, and the majority's view stands as the court's holding." },
    ] },
    { id: "williams", title: "The evidence of other killings (the Williams rule)", passages: [
      { id: "williams-what", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 5", page: "5",
        summary: "The jury was allowed to hear similar-crimes evidence about other killings.",
        record: "The court says: \"At trial, the State was allowed to introduce similar crimes evidence about Wuornos' alleged involvement in several other murders.\" Six other men were the subject of that evidence. They are remembered on their own cards, and this record gives no names, places or detail about them.",
        full: "The court says: \"At trial, the State was allowed to introduce similar crimes evidence about Wuornos' alleged involvement in several other murders.\" Six other men were the subject of that evidence. They are remembered on their own cards, and this record gives no names, places, dates or detail about them. The court's reasons for admitting it follow." },
      { id: "williams-why", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 12; 13", page: "12; 13",
        summary: "The court said the evidence was admitted to answer her self-defence and intent claims, and that its relevance outweighed the prejudice.",
        record: "The court explained: \"In other words, the State relied on the similar crimes evidence to rebut Wuornos' claims regarding her level of intent and whether she had acted in self-defense. This was a proper purpose under the Williams rule.\" It found that \"The nature of the various crimes was relevant in establishing a pattern of similarities among the homicides.\" And: \"Relevance clearly outweighs prejudice here;\"." },
      { id: "williams-dispute", tag: "DISPUTED", graphic: false, rating: "B",
        source: INI + ", p. 18 of the PDF; " + ANS + ", p. 13 of the PDF; " + OP + ", slip op. at 5", page: "18; 13; 5",
        summary: "The defence objected strongly to this evidence. The State said the killings were alike. The court sided with the State.",
        record: "The defendant's brief says: \"Over strenuous defense objection, the State was allowed to present evidence that Aileen Wuornos was accused of numerous other murders\". The State's brief answers: \"Similar incidents took place in the same type of isolated area, involved the same weapon, the same modus operandi\". The court's own note on the weapon is that \"the particular grooves were fairly common and could be found in other weapons.\" The court held for the State (previous passage). These are the parties' arguments, not findings." },
    ] },
    { id: "outcome", title: "The verdict, the recommendation and the sentence", passages: [
      { id: "trial-start", tag: "DISPUTED", graphic: false, rating: "B",
        source: INI + ", p. 11 of the PDF; " + WIKI, page: "11; n/a",
        summary: "The trial began in January 1992. The sources give two different days.",
        record: "The trial began in January 1992, and the sources give different days. The defendant's brief says: \"This case proceeded to a jury trial on January 13, 1992.\" The Wikipedia article (a secondary source) says: \"On January 14, 1992, Wuornos went to trial\". The court's opinion gives no start date." },
      { id: "verdict", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 7", page: "7",
        summary: "The jury found her guilty of first-degree murder and armed robbery with a firearm. The penalty phase began on 28 January 1992.",
        record: "The court records: \"The trial jury found Wuornos guilty of first-degree murder and armed robbery with a firearm.\" And: \"Her penalty phase commenced January 28, 1992.\" The opinion does not give the date of the verdict." },
      { id: "recommendation", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 9", page: "9",
        summary: "The jury recommended death by 12 to 0. The recommendation was advisory: the trial judge made the sentence.",
        record: "The court records: \"The jury recommended death by a vote of 12 to 0.\" That vote was advisory. The sentence was the trial judge's own: \"The trial court found five aggravating circumstances and one mitigating\" factor, and \"then sentenced Wuornos to death on the murder charge and ten years for the armed robbery.\"",
        full: "The court records: \"The jury recommended death by a vote of 12 to 0.\" That vote was advisory. The sentence was the trial judge's own: \"The trial court found five aggravating circumstances and one mitigating\" factor, and \"then sentenced Wuornos to death on the murder charge and ten years for the armed robbery.\" The mitigating factor was this: \"The mitigating factor found by the trial court was that Wuornos suffered borderline personality disorder.\"" },
      { id: "childhood", tag: "DISPUTED", graphic: false, rating: "A",
        source: OP + ", slip op. at 9; 25", page: "9; 25 (reporter pin 1011 unconfirmed)",
        summary: "Defence witnesses described an abusive childhood. A State rebuttal witness disputed it. The court weighed it at sentencing.",
        record: "At the penalty phase defence witnesses described an abusive upbringing (the court: \"life with her grandparents was physically and verbally abusive.\"). A State rebuttal witness disputed that account. The Florida Supreme Court called it \"the large and largely uncontroverted body of evidence about the difficulties Wuornos faced as a child\" and held that any failure to find these factors in mitigation was \"harmless beyond a reasonable doubt, because their weight is slight when compared with the case for aggravation.\" It is recorded here as evidence the court weighed, not as a justification for the killing." },
      { id: "affirmed", tag: "RECORD", graphic: false, rating: "A",
        source: OP + ", slip op. at 1; 26", page: "1; 26",
        summary: "The Florida Supreme Court affirmed the conviction and the sentence in September 1994.",
        record: "In an opinion dated \"September 22, 1994\" the Florida Supreme Court held: \"we hold that the judgment and sentence are affirmed.\"" },
      { id: "execution", tag: "RECORD", graphic: false, rating: "B",
        source: WIKI + ", section on her execution (secondary; the date is also in this case's own history text)", page: "n/a",
        summary: "She was executed on 9 October 2002.",
        record: "She was executed by lethal injection. The Wikipedia article (a secondary source) records that it \"took place on October 9, 2002.\" No court document for the execution was read for this record." },
    ] },
  ],
};

// No diagrams: the opinion gives no positions of the car, the body or any person, and nothing is invented.
export const diagrams = { note: "", items: [] };

// Redacted exhibit cards (src/exhibit.js). Descriptions are the record's own text; no image of any person or place.
// The letters A, B and M are this game's labels: the court exhibit numbers are not in the sources used.
export const exhibits = [
  { id: "A", kind: "object", title: "The abandoned car", location: "Found 1 December 1989", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: OP + ", slip op. at 1", page: "1",
      summary: "The car belonging to Richard Mallory, found abandoned.",
      record: "The court: \"On December 1, 1989, a deputy in Volusia County discovered an abandoned vehicle belonging to Richard Mallory.\"",
      full: "The court: \"On December 1, 1989, a deputy in Volusia County discovered an abandoned vehicle belonging to Richard Mallory.\" The opinion does not describe the car or where it stood, and no scene is described here." } },
  { id: "B", kind: "object", title: "Property traced to her", location: "A rented warehouse unit", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: OP + ", slip op. at 7", page: "7",
      summary: "A camera from his car, found in a unit she rented under an alias.",
      record: "The court: \"A camera from Mallory's automobile was found inside the rented warehouse unit, which was opened with a key taken from Wuornos' possession.\" And: \"Wuornos had rented the unit under an alias.\"",
      full: "The court: \"A camera from Mallory's automobile was found inside the rented warehouse unit, which was opened with a key taken from Wuornos' possession.\" And: \"Wuornos had rented the unit under an alias.\" The court adds: \"Other items from Mallory's car had been pawned or given away to others by Wuornos.\"" } },
  { id: "M", kind: "document", title: "The medical examiner's findings, as the court states them", location: "Florida Supreme Court opinion, 1994", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: OP + ", slip op. at 1-2", page: "1; 2",
      summary: "The cause of death as the court states it, and the question of drinking.",
      record: "The court: \"Mallory had been shot several times, but two bullets to the left lung were found to have caused hemorrhaging and ultimately death.\" It was \"not clear whether he was legally intoxicated.\"",
      full: "The court: \"Mallory had been shot several times, but two bullets to the left lung were found to have caused hemorrhaging and ultimately death.\" The medical examiner also found he had been drinking, \"though it was not clear whether he was legally intoxicated.\" The report itself is not among the sources used, only the court's sentence about it." } },
];
