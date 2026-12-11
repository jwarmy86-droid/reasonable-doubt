// MAAMTRASNA, ADULT PASS (version 2, draft). Imported by cases/maamtrasna.js as `adult`, `diagrams` and `exhibits`.
// CHILD-VICTIM CASE (childVictims: true in cases/maamtrasna.js): shown at Summary level only (src/detail.js effectiveLevel,
// tools/check.mjs [child-cap], docs/CONTENT_POLICY.md "Special cases"). Every passage and every exhibit description has a
// `summary`; no body diagram; and NO injury detail for any member of the family appears in ANY variant (summary, record or full).
// The graphic injury text in the sources is deliberately not quoted. Where a source line gives injuries, only the neutral part is used.
// Source of every fact: docs/ADULT_RESEARCH_maamtrasna.md, rows rated A or B only. Raw text: Timothy Harrington MP, The Maamtrasna
// Massacre: Impeachment of the Trials (Dublin, 1884), archive.org maamtrasnamassac00harr ("H" below). Two 2018 rows come from RTE
// and Wikipedia ("S4"/"S5" in the research file), both rated B (secondary).
// Every quotation in this file was checked as a substring of the raw text (verify script in the W9-B scratchpad; table in the commit body).
// `page` = the printed page of H nearest before the quote in the OCR. "Appx" = Harrington's Appendix, which restarts at p. 1; its
// pp. 1-5 have no page markers in this OCR (range given). "main" = the main text pp. 1-43.
// Harrington was a campaigning MP: his commentary and interview are advocacy (rated B, tagged DISPUTED). The Appendix reprints the
// Freeman's Journal trial reports (newspaper reports, not a transcript) and the Lord Lieutenant's memorandum of 1884 (the Government's account).
// Never presented: Myles Joyce as guilty. The 2018 pardon covers Myles Joyce ONLY: nobody else is said to be cleared.
// Outcomes exactly as the memorandum gives them: three men hanged on 15 December 1882; five others pleaded guilty and the sentence of
// death on them was commuted to penal servitude for life. The word "transported" is not used (no source says it).
// Names rule: the two men named in Michael's declaration and the two men Casey said joined the party are never named; the children's
// own declarations are not quoted. The household appears only as the memorandum and the Freeman's heading give them.
// Names rule (standing, tests/maamtrasna-names.test.js): the interpreter, defence counsel, judge and Crown counsel appear by TITLE ONLY,
// as in the gameplay, although the Freeman's Journal prints their names (the owner brief used the names; reinstating them also means
// relaxing that test). Quotes below are chosen so that no official's surname is printed.
// tag RECORD = stated in the cited source; DISPUTED = sides differ (the text says who). `rating` is the research file's grade.
const H = "Timothy Harrington MP, The Maamtrasna Massacre: Impeachment of the Trials (Dublin, 1884)";
const FJ = H + ", Appendix (Freeman's Journal trial reports, 1882)";
const MEMO = H + ", Appendix (Lord Lieutenant's office memorandum, 1884: the Government's account)";
export const adult = {
  heading: "the trial record: identification, the interpreter and the approvers",
  remembrance: "In the early hours of 18 August 1882, five members of one family were killed in their home at Maamtrasna, on the Galway-Mayo border: John Joyce; his wife, Bridget; his mother; his daughter, Margaret; and his son Michael. They are named first, and they are remembered as the people they were. This record does not describe what happened to them. It is about the trial of a man who spoke Irish, and about whether the evidence against him was safe.",
  notice: "This section is the record, not a dramatisation, and this case involves child victims, so it is shown at Summary level only. It is about a murder trial in 1882 held in English with Irish-speaking men in the dock: identification in the dark, the interpreter, and two approvers. Three men were hanged. One of them, Myles Joyce, was pardoned by the President of Ireland in 2018; the pardon covers him only. Where the sources disagree, the passage is marked DISPUTED and says who disputes it. No injuries are described and no image is shown.",
  sections: [
    { id: "family", title: "The family and the house", passages: [
      { id: "household", tag: "RECORD", graphic: true, rating: "A",
        source: MEMO, page: "38",
        summary: "In August 1882 four members of the Joyce household were killed in their home at Maamtrasna; two of John Joyce's sons were in the house that night.",
        record: "The Government's memorandum says a man named John Collins found the door off its hinges, and that \"John Joyce, his mother, his wife, and his daughter were found murdered\", and that two of his sons were also in the house." },
      { id: "house-scene", tag: "RECORD", graphic: true, rating: "A",
        source: FJ + ", the evidence of John Collins", page: "Appx pp. 1-5 (page not given)",
        summary: "The door had been broken off its hinges, and John Joyce was found dead on the kitchen floor.",
        record: "The first witness on the scene said: \"The door was broken off its hinges.\" He added: \"I went in and saw John Joyce lying on the floor of the kitchen, dead.\"" },
      { id: "margaret-age", tag: "DISPUTED", graphic: true, rating: "A",
        source: FJ + " (the Crown's opening; the report of Myles Joyce's trial)", page: "Appx pp. 1-5 (page not given); Appx 34",
        summary: "The daughter, Margaret, was a girl. The two reports disagree about her, and no detail about her is settled here.",
        record: "The Crown's opening and the Freeman's Journal heading for Myles Joyce's trial name the daughter, Margaret Joyce, but the two sources disagree about her. No detail about her is settled here." },
    ] },
    { id: "identification", title: "A dark night and the identification", passages: [
      { id: "dark-night", tag: "RECORD", graphic: false, rating: "A",
        source: FJ + ", the Crown's opening (Appx pp. 1-5); " + H + ", main text, quoting the Attorney-General's statement of the case (a campaigner's book)", page: "Appx pp. 1-5 (page not given); main 9",
        summary: "The Crown's opening described the night as dark, and the moon as new, so that there was not much light.",
        record: "The report of the Crown's opening says \"the night was dark, but fine\" and Harrington prints the Attorney-General as saying that \"the new moon was about her fourth day, and therefore there was not much light\"." },
      { id: "starlight", tag: "DISPUTED", graphic: false, rating: "A",
        source: FJ + ", the evidence of a constable", page: "Appx pp. 1-5 (page not given)",
        summary: "A constable said there was bright starlight. The Crown's own opening called the night dark. The reports do not settle it.",
        record: "A constable who was out that night said: \"There was a bright starlight at the time.\" That sits against the Crown's opening (\"the night was dark, but fine\"). The reports do not reconcile the two, and neither does this record." },
      { id: "three-recognised", tag: "RECORD", graphic: false, rating: "A",
        source: FJ + ", a relative's evidence at the first trial; " + MEMO, page: "main 4; Appx 38",
        summary: "Three relatives said they recognised the men. The Government says two of them identified all ten who were arrested.",
        record: "The report of one relative's evidence says: \"He then recognised the six men.\" The Government's memorandum says two of the three witnesses \"identified the entire ten arrested, including Myles Joyce\", and that they \"had known him all their lives\". That is the Government's account." },
      { id: "faces-blackened", tag: "DISPUTED", graphic: false, rating: "B",
        source: H + ", main text, Harrington's 1884 interview with Thomas Casey (unsworn)", page: "main 24",
        summary: "In 1884 Casey told Harrington the men were strangers with blackened faces. Harrington was an advocate and this was not evidence at trial.",
        record: "Harrington prints Casey saying: \"They were all strangers, for they had blackened faces.\" This is Harrington's own record of an unsworn interview, years later; the Government disputes Casey's 1884 account (see the approvers, below)." },
      { id: "young-boy-not-examined", tag: "RECORD", graphic: true, rating: "A",
        source: FJ + ", the first trial, as printed in Harrington's main text", page: "main 40",
        summary: "A younger son was brought to court, but the Crown did not examine him.",
        record: "The report says of the younger son: \"Under these circumstances the Crown did not examine him.\" What he had said earlier is not used in this record." },
    ] },
    { id: "interpreter", title: "A trial in a language the accused did not speak", passages: [
      { id: "the-charge", tag: "RECORD", graphic: true, rating: "A",
        source: FJ + ", report of the trial of Myles Joyce", page: "34",
        summary: "Myles Joyce, about 45, of Cappanacreha, was tried for the murder of the family's daughter, Margaret.",
        record: "The heading of the report reads \"the trial of Myles Joyce, aged about 45 years, of Cappanacreha\", for the murder of Margaret Joyce, junior, \"daughter of John Joyce and Bridget Joyce, of Maamtrasna\"." },
      { id: "no-english", tag: "RECORD", graphic: false, rating: "A",
        source: FJ + ", report of the opening of the trial", page: "29",
        summary: "The newspaper said the prisoner did not appear to have the slightest knowledge of the language of his trial.",
        record: "The Freeman's Journal reported that \"he did not appear to have the slightest knowledge of the language in which his trial is being conducted\". That is the reporter's observation, not a finding." },
      { id: "counsel-doubt", tag: "RECORD", graphic: false, rating: "A",
        source: FJ + ", report of the trial of Myles Joyce", page: "34",
        summary: "Defence counsel said he thought Myles Joyce did not understand English.",
        record: "The Attorney-General asked defence counsel whether the prisoner understood English. defence counsel replied \"that he thought he did not\", and suggested the evidence be interpreted to him in Irish." },
      { id: "interpreter-yes", tag: "DISPUTED", graphic: false, rating: "A",
        source: FJ + ", report of the trial of Myles Joyce", page: "34",
        summary: "The court's interpreter put the question in Irish and reported that Myles Joyce said yes. His own counsel and the newspaper reporter doubted he followed.",
        record: "The report says the interpreter asked the prisoner in Irish if he understood the evidence, and \"informed the Court that the prisoner replied in the affirmative\". The question was put and answered through the same interpreter. Defence counsel, and the reporter at the verdict, doubted that Myles Joyce understood." },
      { id: "interpreter-constable", tag: "RECORD", graphic: false, rating: "A",
        source: FJ + ", report of the verdict", page: "35",
        summary: "The interpreter was a serving police constable.",
        record: "After the verdict the report names the interpreter as a police constable, called \"by direction of the learned judge\" to tell the prisoner he had been found guilty." },
      { id: "vaguest-notion", tag: "RECORD", graphic: false, rating: "A",
        source: FJ + ", report of the verdict", page: "35",
        summary: "At the verdict the reporter wrote that he seemed to have only the vaguest notion of what was going on.",
        record: "The Freeman's Journal reporter wrote that the prisoner \"seemed like a man who had only the vaguest notion of what was going on\". That is the reporter's description, not a finding." },
      { id: "casey-irish", tag: "RECORD", graphic: false, rating: "A",
        source: FJ + ", report of the sentencing of Patrick Casey", page: "28",
        summary: "At his own sentence, Patrick Casey asked for it to be put to him in Irish.",
        record: "The report says that when the interpreter began in English, the prisoner \"requested him to speak in Irish\". Patrick Casey was later hanged." },
      { id: "jury-six", tag: "RECORD", graphic: false, rating: "A",
        source: FJ + ", report of the trial of Myles Joyce", page: "34",
        summary: "The jury for Myles Joyce returned a verdict of guilty after six minutes. The first jury had been out eight minutes.",
        record: "The jury retired at three o'clock. The report says: \"At six minutes past that hour they entered the box and announced a verdict of Guilty.\" The jury at the first trial \"had been absent only eight minutes\". The State pardoned Myles Joyce in 2018." },
      { id: "judge-doubt", tag: "DISPUTED", graphic: false, rating: "A",
        source: FJ + ", the sentence of Patrick Casey, the second prisoner tried", page: "Appx 28",
        summary: "Minutes before Myles Joyce's trial, the judge told the previous prisoner, Patrick Casey, that there was no doubt of his guilt. Those words are the judge's, not a finding about Myles Joyce.",
        record: "Passing sentence on Patrick Casey, the second prisoner tried, the judge said that the evidence had established his guilt \"so as not to leave a doubt of your guilt upon the mind of any sane person\". The report says the address was delivered in the presence of the jurors who were waiting to try Myles Joyce, whose trial began within minutes. They are the judge's view of another prisoner; the 2018 pardon does not cover him." },
    ] },
    { id: "approvers", title: "The approvers", passages: [
      { id: "save-his-life", tag: "RECORD", graphic: false, rating: "A",
        source: FJ + ", the evidence of Thomas Casey, first trial", page: "13",
        summary: "Thomas Casey, one of the accused who gave evidence for the Crown, agreed he had given his information to save his life.",
        record: "Cross-examined, the approver Thomas Casey was asked: \"Have you given this information to save your life ?\" He answered: \"I have.\"" },
      { id: "three-or-five", tag: "DISPUTED", graphic: false, rating: "A",
        source: FJ + ", the evidence of the approvers Anthony Philbin and Thomas Casey, first trial", page: "12; 13",
        summary: "One approver said only three men went into the house. The other said he believed five.",
        record: "Asked how many men went into the house, Philbin answered: \"Only three\". Casey is reported as saying \"he believed five\". The two men Casey added were never charged and are not named here. The reports do not reconcile the two accounts." },
      { id: "casey-retraction", tag: "DISPUTED", graphic: false, rating: "B",
        source: H + ", main text, Harrington's 1884 interview with Thomas Casey (unsworn)", page: "main 31",
        summary: "In 1884 Casey said Myles Joyce knew nothing of it. The Government said his earlier oaths contradicted him.",
        record: "Harrington prints Casey as saying: \"Myles Joyce knew no more of that murder than you did\". It is Harrington's own record of an interview, not testimony. The Government's memorandum replies that at Ballinrobe in May 1884 he \"distinctly swore that Philbin (who he now says was innocent) was at the murder\"." },
    ] },
    { id: "exhibits", title: "The exhibits", passages: [
      { id: "bullets", tag: "RECORD", graphic: false, rating: "A",
        source: FJ + ", the evidence of a constable, cross-examined", page: "Appx pp. 1-5 (page not given)",
        summary: "Five bullets of three sizes were found.",
        record: "The constable said: \"There were in all five bullets found, and they are of three sizes.\"" },
      { id: "revolver-case", tag: "RECORD", graphic: false, rating: "A",
        source: FJ + ", the evidence of a sub-inspector, first trial", page: "15",
        summary: "A revolver case was found in the thatch of an accused man's house.",
        record: "The sub-inspector said of it: \"it was at the foot of the thatch with some rags, and could not have been observed except by a tall person\"." },
      { id: "trousers", tag: "RECORD", graphic: false, rating: "A",
        source: FJ + ", evidence of a sub-constable (p. 14) and the judge's charge (p. 19), first trial", page: "14; 19",
        summary: "A pair of trousers was found in an accused man's house. The judge told the jury to place very little reliance on it.",
        record: "The sub-constable said of the trousers: \"It was damp, and had the appearance of having been washed.\" The judge told the jury: \"I would place very little reliance on it.\"" },
    ] },
    { id: "outcome", title: "What happened to the men", passages: [
      { id: "pleas", tag: "RECORD", graphic: false, rating: "A",
        source: MEMO, page: "Appx 40",
        summary: "Five other accused pleaded guilty and were reprieved to penal servitude for life.",
        record: "After the three convictions, \"the five prisoners severally pleaded guilty\". The memorandum says the Lord Lieutenant \"commuted the sentence of death passed on the five others to penal servitude for life\"." },
      { id: "hanged", tag: "RECORD", graphic: false, rating: "A",
        source: MEMO, page: "Appx 40",
        summary: "Three men were hanged at Galway on 15 December 1882: Patrick Joyce of Shanvallycahill, Patrick Casey and Myles Joyce.",
        record: "The memorandum: \"Patrick Joyce, of Shanvallycahill, Patrick Casey, and Myles Joyce were subsequently executed on the 15th December, 1882\"." },
      { id: "pardon-2018", tag: "RECORD", graphic: false, rating: "B",
        source: "Wikipedia, Maolra Seoighe (secondary, quoting the President of Ireland's statement); RTE News, 4 April 2018 (secondary)", page: "online",
        summary: "On 4 April 2018 the President of Ireland pardoned Myles Joyce after his death. The pardon covers him only.",
        record: "The President's statement said Myles Joyce was \"wrongly convicted of murder and was hanged for a crime that he did not commit\". RTE reported it as \"the first time one has been issued to a person convicted before the State's foundation\". The pardon covers Myles Joyce only. Nobody else, hanged or reprieved, was pardoned, and nobody else is cleared by it." },
    ] },
  ],
};

// No diagrams: a child-victim case renders none, and the record gives no positions that can be drawn.
export const diagrams = { note: "", items: [] };

// Redacted exhibit cards (src/exhibit.js). Each description has a summary variant; none shows a person or a wound.
export const exhibits = [
  { id: "R", kind: "object", title: "The revolver case", location: "Found in the thatch of an accused man's house", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: FJ + ", the evidence of a sub-inspector, first trial", page: "15",
      summary: "A revolver case found in the thatch of an accused man's house.",
      record: "The sub-inspector said of it: \"it was at the foot of the thatch with some rags, and could not have been observed except by a tall person\"." } },
  { id: "T", kind: "object", title: "The trousers", location: "Found in an accused man's house", notReproduced: true,
    description: { tag: "DISPUTED", graphic: false, source: FJ + ", evidence of a sub-constable and the judge's charge, first trial", page: "14; 19",
      summary: "A pair of trousers. The judge told the jury to place very little reliance on it.",
      record: "The sub-constable said: \"It was damp, and had the appearance of having been washed.\" The judge told the jury: \"I would place very little reliance on it.\"" } },
  { id: "I", kind: "document", title: "The interpreter's report to the court", location: "Freeman's Journal report of the trial of Myles Joyce", notReproduced: true,
    description: { tag: "DISPUTED", graphic: false, source: FJ + ", report of the trial of Myles Joyce", page: "34; 35",
      summary: "The interpreter reported that the prisoner said yes when asked if he understood the evidence in English.",
      record: "The report says the interpreter \"informed the Court that the prisoner replied in the affirmative\". Defence counsel \"thought he did not\" understand English, and at the verdict the reporter wrote that he \"seemed like a man who had only the vaguest notion of what was going on\"." } },
];
