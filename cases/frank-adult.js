// FRANK, ADULT PASS (version 2, draft). Imported by cases/frank.js as `adult`, `diagrams` and `exhibits`.
// CHILD-VICTIM CASE (`childVictims: true` in cases/frank.js): this data is shown at SUMMARY level only. Every passage and every
// exhibit description has a `summary`; the `record` text (which holds the verbatim quotes) is kept so the sourcing can be audited,
// but src/detail.js effectiveLevel() means a player never sees it. There are no diagrams at all.
// Source of every fact: docs/ADULT_RESEARCH_beck_frank.md, Frank section, rows rated A or B only.
//   B = "Brief of the Evidence, Leo M. Frank v. State of Georgia", Supreme Court of Georgia, Fall Term 1913 (archive.org item
//       brief-of-the-evidence-leo-m-frank-v-state-of-georgia-1913). The stenographers' digest of the 1913 trial testimony, approved
//       by the trial judge as a true, correct and complete brief. OCR text: page = nearest preceding printed page number, plus or minus 1.
//   G = Frank v. State, 141 Ga. 243 (17 Feb 1914), Georgia Supreme Court (Caselaw Access Project JSON, static.case.law/ga/141/cases/0243-01.json).
//   K = Wikipedia "Leo Frank" (secondary, rated B): the commutation, the verdict date, the lynching, the 1986 pardon wording, the Supreme Court vote.
// Every quotation in this file was checked as a substring of the raw text (whitespace, curly quotes and hyphens normalised); the verify
// script is in the W9-A scratchpad and the claim table is in the commit body.
// Content restraint (child victim): used are ONLY the last sighting, the discovery in the basement and where the notes lay. No cause of death, no injury detail.
// The wording of the notes and every racist or antisemitic remark in the record are paraphrased or left out, never displayed.
// The game never says who killed Mary Phagan. It never says Frank was guilty or innocent as fact: the 1986 pardon is quoted as not addressing
// guilt or innocence, and "modern researchers agree Frank was innocent" is attributed to Wikipedia and tagged DISPUTED.
// The lynching is one sober line. The commutation DAY is omitted (it is not in the raw text used; docs research "Not confirmed").
// Names rule: officials scripted with invented errors (the Solicitor, the trial judge) are not named anywhere; witnesses other than
// Newt Lee and Jim Conley appear by role.
// tag RECORD = stated in the cited source; DISPUTED = sides differ (the text says who). `rating` is the research file's grade.
const B = "Brief of the Evidence, Leo M. Frank v. State of Georgia (Georgia Supreme Court, Fall Term 1913)";
const G = "Frank v. State, 141 Ga. 243 (Georgia Supreme Court, 17 February 1914)";
const K = "Wikipedia, 'Leo Frank' (secondary source)";

export const adult = {
  heading: "the trial record of the discovery and the contested evidence",
  remembrance: "Her mother told the 1913 trial that on Saturday 26 April 1913 Mary Phagan left home about a quarter to twelve, ready to go to the pencil factory to get her pay envelope. A neighbour who rode the street car with her said she told him she was going to see a parade at two o'clock. She is remembered here as a girl who went to collect her pay, not by how she died.",
  notice: "This section is the trial record, not a dramatisation, and it is shown at Summary level only because Mary Phagan was a child. It gives only the last sighting of her, the finding of her in the factory basement, where two notes lay, and the contested evidence. It describes no injuries. The wording of the notes and the racist and antisemitic remarks in the record are described, not reproduced. The game does not say who killed Mary Phagan. Leo Frank was convicted in 1913; his sentence was commuted in 1915; he was lynched that August; Georgia pardoned him in 1986 without deciding guilt or innocence. Whether he was guilty remains contested, and where the record shows a dispute the passage is marked DISPUTED and says who disagrees. The trial testimony is the stenographers' digest approved by the trial judge, not a word-for-word transcript.",
  sections: [
    { id: "last-seen", title: "Mary Phagan, 26 April 1913", passages: [
      { id: "who-she-was", tag: "RECORD", graphic: false, rating: "A",
        source: B + ", testimony of Mary Phagan's mother", page: "1",
        summary: "Her mother said Mary Phagan left home about a quarter to twelve on 26 April 1913 to get her pay envelope at the pencil factory.",
        record: "Her mother testified: \"She was getting ready to go to the pencil factory to get her pay envelope.\" She \"left home at a quarter to twelve\"." },
      { id: "last-sighting", tag: "RECORD", graphic: false, rating: "A",
        source: B + ", testimony of a neighbour of Mary Phagan, a State witness", page: "1",
        summary: "A neighbour who rode the street car with her last saw her about seven minutes after twelve, near the factory, on her way to collect her pay.",
        record: "The neighbour testified that he left her about seven minutes after twelve at the corner of Forsyth and Marietta Streets: \"She was going to the pencil factory to draw her money.\" He said she told him she was going to see the parade at two o'clock." },
      { id: "pay-paid", tag: "RECORD", graphic: false, rating: "A",
        source: B + ", testimony of a city policeman, and the unsworn statement of Leo Frank to the jury", page: "19; 185",
        summary: "Frank told the jury that a girl he later learned was Mary Phagan came to his office for her pay envelope. A city policeman said that the next day Frank, looking at the book, said he had paid her.",
        record: "A city policeman testified that when they went back to the factory on 27 April, Frank opened the book at her name and said: \"Yes, this little girl worked here and I paid her $1.20 yesterday.\" In his own statement to the jury Frank said: \"this little girl, whom I afterwards found to be Mary Phagan, entered my office and asked for her pay envelope\"." },
    ] },
    { id: "discovery", title: "The discovery in the factory", passages: [
      { id: "body-found", tag: "RECORD", graphic: true, rating: "A",
        source: B + ", testimony of Newt Lee, night watchman", page: "3-4",
        summary: "Newt Lee, the night watchman, found her in the factory basement on his three o'clock round on 27 April 1913 and called the police.",
        record: "Newt Lee testified about his three o’clock round in the basement. He then \"got up the ladder and called up police station\"." },
      { id: "notes-location", tag: "RECORD", graphic: true, rating: "A",
        source: B + ", testimony of a police sergeant; the State's Exhibit A diagram", page: "8",
        summary: "Police found two notes in the basement, with a scratch pad nearby. The notes' wording is not reproduced here.",
        record: "A police sergeant testified that he found the notes under the sawdust. The scratch pad lay near the notes. He identified the places on a diagram of the factory, State's Exhibit A. One note blamed a Black man; its wording is not reproduced." },
      { id: "notes-paper", tag: "RECORD", graphic: false, rating: "A",
        source: B + ", testimony of a witness shown the notes by the police", page: "207",
        summary: "The two notes were State's Exhibits Y and Z. One was on a sheet of pencil pad paper and the other on a yellow order sheet of the pencil company.",
        record: "A witness shown the notes by the police said: \"One of these notes (State’s Exhibit Y) was written on a sheet of pencil pad paper\"; the other, Exhibit Z, was written on a yellow sheet apparently from the company's order pad." },
    ] },
    { id: "contested", title: "The contested evidence", passages: [
      { id: "stover-timing", tag: "DISPUTED", graphic: false, rating: "A",
        source: B + ", testimony of a young State witness; Leo Frank's statement to the jury", page: "26; 186",
        summary: "A young State witness said she went into Frank's office and he was not there. Frank said he did not leave his inner office, except possibly to answer a call. The two accounts are disputed.",
        record: "The State witness testified: \"I went in Mr. Frank’s office. He was not there.\" She added: \"I didn’t see or hear anybody in the building. The door to the metal room was closed.\" Frank told the jury: \"I did not stir out of the inner office\", and added that he might have gone out to answer a call. The State used the first account to question where he was; the defence and Frank's own statement placed him in his office." },
      { id: "conley-notes", tag: "DISPUTED", graphic: false, rating: "A",
        source: B + ", testimony of Jim Conley; the affidavit of 28 May 1913 reproduced in the defence petition", page: "57; 317",
        summary: "Jim Conley, the State's key witness, said Frank dictated the notes to him. Conley had earlier given other accounts. His testimony is disputed and is not treated here as proven.",
        record: "Jim Conley, a sweeper at the factory, testified: \"Mr. Frank dictated the notes to me.\" His 28 May 1913 affidavit, as reproduced in the defence petition (an advocacy document), opens: \"I make this statement in regard to Friday in order that I might not be accused of knowing anything of this murder\". The State relied on his account; the defence attacked it. It is not presented here as proven." },
      { id: "timing-experiment", tag: "DISPUTED", graphic: false, rating: "A",
        source: B + ", testimony of a defence witness on a timed re-enactment", page: "145",
        summary: "A defence witness said a timed re-enactment of Conley's account showed it would have taken more than 36 minutes. This was the defence's experiment and is disputed.",
        record: "A defence witness described an experiment in which Conley's account was read aloud and acted out. He testified that \"the whole performance would have taken 36 1-2 minutes\", counting the minutes Conley said he spent in a wardrobe and writing the notes. This is the defence's own experiment." },
      { id: "circumstantial", tag: "RECORD", graphic: false, rating: "A",
        source: G, page: "opinion text",
        summary: "The Georgia Supreme Court wrote that the State relied largely on circumstantial evidence.",
        record: "The court wrote: \"The State relied largely on circumstantial evidence to show the perpetrator of the crime.\"" },
      { id: "crowd-pressure", tag: "DISPUTED", graphic: false, rating: "A",
        source: B + ", sur-rebuttal testimony for the defence", page: "242",
        summary: "A defence witness said she heard a street car conductor say most of the city thought Frank was guilty and ought to hang. It shows the mood of the time; it is not shown that he sat on the jury.",
        record: "A defence witness testified that she had heard a street car conductor say \"90 per cent. of the best people in the city, including himself, thought that Frank was guilty and ought to hang\". This is her report of what he said. Other hostile remarks in the record, including antisemitic ones, are not reproduced." },
      { id: "brief-approved", tag: "RECORD", graphic: false, rating: "A",
        source: B + ", certificate at the end", page: "318",
        summary: "The trial judge approved the written brief of the evidence as a true and complete record.",
        record: "The brief ends with the approval: \"hereby approved as a true, correct and complete brief of the evidence\". It is the stenographers' digest, not a word-for-word transcript." },
    ] },
    { id: "afterwards", title: "Verdict, appeals and what followed", passages: [
      { id: "conviction", tag: "RECORD", graphic: false, rating: "A/B",
        source: G + ", statement of the case; " + K, page: "opinion text; article text",
        summary: "Leo Frank was convicted of the murder of Mary Phagan on 25 August 1913 and sentenced to be hanged.",
        record: "The Georgia Supreme Court's statement of the case: \"On the trial the accused was convicted, and sentenced to be hanged.\" The date of the verdict is from Wikipedia (secondary): \"On August 25, 1913, after less than four hours of deliberation, the jury reached a unanimous guilty verdict convicting Frank of murder.\" The primary verdict document was not seen." },
      { id: "appeals", tag: "RECORD", graphic: false, rating: "A/B",
        source: G + "; " + K, page: "opinion text; article text",
        summary: "The Georgia Supreme Court affirmed the judgment in February 1914, with two Justices dissenting. The United States Supreme Court denied the appeal in April 1915 by 7 to 2.",
        record: "The Georgia Supreme Court's decision of 17 February 1914 states \"Judgment affirmed.\" and records a dissent by two of the Justices. Wikipedia (secondary) states: \"On April 19, 1915, the Supreme Court denied the appeal by a 7–2 vote in the case Frank v. Mangum.\"" },
      { id: "commutation", tag: "RECORD", graphic: false, rating: "B",
        source: K, page: "article text",
        summary: "After the appeals failed, the Governor of Georgia commuted Frank's sentence from death to life imprisonment.",
        record: "Wikipedia (secondary): \"[The Governor of Georgia] commuted Frank's sentence from death to life imprisonment.\" (editorial bracket: the Governor's name withheld) The exact day of the commutation is not in the raw text used for this passage." },
      { id: "lynching", tag: "RECORD", graphic: false, rating: "B",
        source: K, page: "article text",
        summary: "In August 1915 Leo Frank was taken from prison by armed men and lynched. No one was ever charged.",
        record: "Wikipedia (secondary): \"On August 16, 1915, he was kidnapped from prison by a group of armed men, and lynched at Marietta, Mary Phagan's hometown, the next morning.\" The article adds that nobody was charged." },
      { id: "pardon-1986", tag: "RECORD", graphic: false, rating: "B",
        source: K + ", quoting the Board of Pardons and Paroles", page: "article text",
        summary: "In 1986 Georgia pardoned Frank. The board said it acted without attempting to address the question of guilt or innocence.",
        record: "Wikipedia (secondary) quotes the board: \"Without attempting to address the question of guilt or innocence, and in recognition of the State's failure to protect the person of Leo M. Frank\". The pardon did not declare him innocent. The signed pardon document was not seen." },
      { id: "modern-view", tag: "DISPUTED", graphic: false, rating: "B",
        source: K, page: "article text",
        summary: "Wikipedia says modern researchers agree Frank was innocent. That is a secondary article's statement, not a court finding, and some people dispute it.",
        record: "Wikipedia (secondary) states: \"Modern researchers agree that Frank was innocent.\" This is not a finding of any court or board. Some people maintain the opposite. This game does not decide it and does not say who killed Mary Phagan." },
    ] },
  ],
};

// No diagrams for a child-victim case.
export const diagrams = { note: "", items: [] };

// Redacted exhibit cards (src/exhibit.js). Every description has a summary. No image. Letters are the record's own exhibit labels.
export const exhibits = [
  { id: "Y", kind: "document", title: "The two notes, State's Exhibits Y and Z", location: "Found in the basement", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: B + ", testimony of a police sergeant and of a witness shown the notes", page: "8; 207",
      summary: "Two notes found in the basement. One was on pencil pad paper and one on a yellow company order sheet. Their wording is not reproduced.",
      record: "The police sergeant testified that he found the notes under the sawdust. A witness shown them: \"One of these notes (State’s Exhibit Y) was written on a sheet of pencil pad paper\". Who wrote them is disputed." } },
  { id: "P", kind: "document", title: "The factory pay book", location: "The office safe", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: B + ", testimony of a city policeman; Leo Frank's statement to the jury", page: "19; 185",
      summary: "The book the factory used to record pay. A city policeman said Frank read from it that she worked there and had been paid $1.20.",
      record: "A city policeman said Frank opened the book and said: \"Yes, this little girl worked here and I paid her $1.20 yesterday.\" Frank told the jury that she came to his office \"and asked for her pay envelope\". This pay book is described in testimony; the passages used give it no exhibit number, so the letter P is this game's label." } },
];
