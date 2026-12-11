// BECK, ADULT PASS (version 2, draft). Imported by cases/beck.js as `adult`, `diagrams` and `exhibits`.
// NOT a murder case: a wrongful conviction by mistaken identity. Adolf Beck was INNOCENT; he was convicted twice and received
// free pardons for both convictions. Nothing here presents him as guilty.
// Source of every fact: docs/ADULT_RESEARCH_beck_frank.md, Beck section, rows B1-B27 rated A or B only, all from
// E. R. Watson (ed.), Adolf Beck (1877-1904), Notable British Trials (Hodge, 1924), "W" below (archive.org adolfbeck187719000beck).
// The 1904 Committee of Inquiry report is quoted only as printed in Watson's Appendix XI/XII extracts (the full Cd. 2315 was not obtained).
// Every quotation in this file was checked as a substring of the raw OCR text (verify script in the W8-B scratchpad; table in the commit body).
// Names rule: the defrauded women, the Crown's handwriting expert and the retired constable appear by role or initial only, never by name.
// The women are not named at all in this file. Their honesty is not questioned; only how they were asked to identify a man.
// The real offender is shown only as "William Thomas, alias John Smith": the 1904 guilty plea and sentence. The editor's wider
// identification (Smith = Meyer = Wyatt = Thomas, B27) is marked as the editor's. NOBODY named Meyer was convicted in 1904.
// The 1896 sentence's release date (8 July 1901) and the pardon date are in the editor's table only and are not stated here.
// Not used: any row rated C; anything from the Not-confirmed list (full Cd. 2315 text, the 1904 Old Bailey depositions, exact July days).
// No diagrams: the record gives no positions (the women's rooms, the police station) to draw. Two document exhibit cards plus a third.
// Shown only in the Case file's "Adult record" (src/diagramview.js), behind the 18+ gate, at the player's detail level.
// tag RECORD = stated in the cited source; DISPUTED = sides differ (the text says who). `rating` is the research file's grade.
// `page` = printed page of W (OCR text, plus or minus 1).
const W = "Adolf Beck (1877-1904), ed. E. R. Watson, Notable British Trials (1924)";
export const adult = {
  heading: "identification, handwriting and the Committee's findings",
  remembrance: "Adolf Beck was a Norwegian-born man living in London. On 16 December 1895 a woman accused him in Victoria Street of having robbed her, and he went with her to a constable. He was convicted in 1896 and again in 1904. He was an innocent man, and both convictions were later pardoned. Everything below is what the printed 1924 record says, in the words of the witnesses, the judge and the Committee that examined the case, and it is shown only because you chose the adult record.",
  notice: "This section is the record, not a dramatisation. It is about wrongful conviction by mistaken identification and handwriting opinion. Adolf Beck did not commit the frauds: he was convicted in 1896 and again in 1904, and was released and given free pardons for both convictions after the real offender was caught in 1904. No one was killed or injured. The women who were defrauded were real people and are shown by role only. Where the record shows a dispute, the passage is marked DISPUTED and says who disagrees.",
  sections: [
    { id: "accusation", title: "The accusation and the identifications", passages: [
      { id: "street-accusation", tag: "RECORD", graphic: false, rating: "B",
        source: W + ", editor's Leading Dates table", page: "109",
        summary: "On 16 December 1895 a woman accused Beck in the street and they both went to a constable.",
        record: "The editor's table records that on 16 December 1895 one of the women saw Beck in Victoria Street and \"accused him of having stolen her rings and watches.\" Both went to a constable. The table is the editor's summary, not testimony." },
      { id: "identification-confidence", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", Appendix XI, Committee of Inquiry report extract", page: "248",
        summary: "The women's confidence varied. The Committee said so.",
        record: "The Committee summarised the identifications: \"Of these, several with varying degrees of confidence affirmed that he was the man\". Some of the women were less sure than others, as the next passage shows." },
      { id: "how-they-identified", tag: "RECORD", graphic: false, rating: "A/B",
        source: W + ", 1896 Old Bailey evidence of three of the women; the editor's Introduction quoting a police court deposition", page: "121; 134; 137; 12/187",
        summary: "One woman first said she knew him by his back, one had seen his picture in the paper, one would not swear until he took his hat off.",
        record: "At the police court, one woman said \"I swear to the back of him\" (the editor's Introduction, quoting her deposition). At the 1896 trial she said \"I thought he was English; he might have had a slight foreign accent.\" Another said \"I saw a very good picture of him in the paper, but not before I picked him out.\" A third \"said I should not like to swear till he took his hat off\". They were all asked to say whether this man was the swindler, and none of them is shown here as lying.",
        full: "At the police court, one woman said \"I swear to the back of him\" (the editor's Introduction, quoting her deposition). At the 1896 trial she said \"I thought he was English; he might have had a slight foreign accent.\" Beck was a Norwegian. Another said \"I saw a very good picture of him in the paper, but not before I picked him out.\" A third \"said I should not like to swear till he took his hat off\". The Committee of 1904 later wrote that \"evidence as to identity based on personal impressions, however bona fide, is perhaps of all classes of evidence the least to be relied upon\" (p. 250). None of the women is shown here as lying; the question the Committee raised was the method." },
      { id: "retired-constable", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", Appendix XI, Committee of Inquiry report extract", page: "248",
        summary: "A retired constable swore Beck was the convict of 1877, and another officer agreed.",
        record: "The Committee summarised the police evidence: \"He swore positively that Mr. Beck was Smith, and was confirmed in his opinion by another officer who had been concerned in the Smith case.\" Smith was the name of the man convicted of a similar fraud in 1877; Beck was not that man." },
    ] },
    { id: "handwriting", title: "The handwriting and the 1877 records", passages: [
      { id: "expert-1896", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", 1896 Old Bailey, the Crown's handwriting expert", page: "148-149",
        summary: "The Crown's expert said the cheques and lists were not in Beck's own hand but in two forms of disguise.",
        record: "The Crown's handwriting expert told the jury: \"The cheques and lists are not written in the prisoner’s ordinary hand. Two forms of disguise have been adopted.\" He also described the writing as that of a foreigner, \"the Scandinavian type, which would include Norway\". Beck was born in Norway." },
      { id: "excluded-1877", tag: "DISPUTED", graphic: false, rating: "A",
        source: W + ", 1896 Old Bailey, the Common Serjeant's ruling; Appendix XI (the Committee's view)", page: "149/258; 259",
        summary: "The court would not let the jury hear whether Beck was the 1877 convict. Whether that shut the defence out is disputed.",
        record: "The court ruled that the defence line on the 1877 documents \"related to another and distinct issue, and one calculated to mislead the jury\". A leading solicitor and others said the defence had been improperly shut out. In 1904 the Committee found that these complaints \"have, in our opinion, no shadow of foundation\". The Committee's own finding was that the miscarriage came from a different missing fact, in the next passage." },
      { id: "smith-1877", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", Appendix XI, Committee of Inquiry report extract", page: "247",
        summary: "John Smith was sentenced to five years in 1877 and released on licence in 1881.",
        record: "The Committee's report: \"John Smith was sentenced to five years’ penal servitude; he continued in prison till April, 1881, when he was released on licence.\" The man convicted as Smith in 1877 was the swindler of similar frauds, and he was a different man from Adolf Beck." },
      { id: "missing-medical-fact", tag: "RECORD", graphic: false, rating: "B",
        source: W + ", editor's Leading Dates table", page: "108; 112",
        summary: "Prison medical records showed Smith and Beck differed in one physical respect. The police and the prosecutor did not know it.",
        record: "A prison medical certificate of 1879 had recorded a physical fact about Smith that did not fit Beck. The editor's table records that the Home Office was told on 19 May 1898: \"The Governor of Portland informed the Home Office that Smith was circumcised and that Mr. Beck was uncircumcised.\" It is recorded here as a clinical record point and nothing more. The Committee found that the police and the Public Prosecutor were ignorant of it." },
    ] },
    { id: "trial-1896", title: "The 1896 trial and sentence", passages: [
      { id: "verdict-1896", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", 1896 Old Bailey, Verdict and Sentence", page: "155-156",
        summary: "Beck was convicted in March 1896. The judge said the identity evidence was overwhelming. He was sentenced to seven years.",
        record: "At the end of the 1896 trial Beck was convicted. The judge said: \"The evidence of identity has been absolutely overwhelming.\" The total sentence was \"so that the total sentence that the prisoner will undergo is one of seven years’ penal servitude\". On the day of sentence defence counsel said: \"This is a case of a grave miscarriage of justice.\" Beck was innocent." },
    ] },
    { id: "second-trial", title: "1904: a second conviction, and the real offender", passages: [
      { id: "second-conviction", tag: "RECORD", graphic: false, rating: "B",
        source: W + ", editor's Leading Dates table", page: "113",
        summary: "In June 1904 Beck was convicted again, but the judge had doubts and passed no sentence.",
        record: "After Beck was again accused of similar frauds, the editor's table records that he was tried before the trial judge \"and was convicted; but the learned judge, having some doubts about the case, did not pass sentence.\" No sentence was passed at that trial." },
      { id: "thomas-arrest", tag: "RECORD", graphic: false, rating: "B",
        source: W + ", editor's Leading Dates table", page: "113",
        summary: "In July 1904 a man named William Thomas, alias John Smith, was arrested pawning rings.",
        record: "The table records that \"William Thomas, alias John Smith, was arrested in the act of pawning certain rings\" which he had just obtained from two women. A letter he had written to one of the women was found to be \"obviously in the same handwriting\" as the documents of 1877, 1894-5 and 1904. The table then records that the Crown's handwriting expert withdrew his evidence that the incriminating documents were in Beck's handwriting." },
      { id: "guilty-plea", tag: "RECORD", graphic: false, rating: "B",
        source: W + ", editor's Leading Dates table, 15 September 1904; Appendix IX, The Times report of 16 September 1904", page: "114; 222",
        summary: "William Thomas, alias John Smith, pleaded guilty on 15 September 1904 and was sentenced to five years.",
        record: "\"William Thomas, alias John Smith, pleaded guilty at the Central Criminal Court to various charges, and was sentenced to five years’ penal servitude.\" The Times report printed in the volume says he \"also pleaded ‘‘ Guilty ’’’ yesterday to a previous conviction in May, 1877, in the name of John Smith.\" The 1904 plea was entered in the name of William Thomas, alias John Smith." },
      { id: "meyer-link", tag: "DISPUTED", graphic: false, rating: "B",
        source: W + ", editor's Leading Dates table", page: "108",
        summary: "The editor linked Smith to other names. That identification is his, and it is not what was pleaded in 1904.",
        record: "The editor wrote of Smith after 1881: \"he went to South Australia and set up at Adelaide as a doctor under the name of Augustus Wilhelm Meyer\". The editor argued that several names belong to one man. That is the editor's identification, not a court finding. The man who pleaded guilty in 1904 was entered as William Thomas, alias John Smith; no one named Meyer was convicted in 1904." },
      { id: "expert-recants", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", Appendix XII, evidence before the Committee, the Crown's handwriting expert", page: "292",
        summary: "The expert told the Committee why he had thought the two groups of writing were by one hand.",
        record: "Before the Committee the expert said that what he had seen \"led me to the belief that the two groups of. writing were by the same hand, only that in the one case they were disguised.\" The row gives no further detail of which two groups of writing he meant." },
    ] },
    { id: "committee", title: "The Committee of Inquiry and the pardons", passages: [
      { id: "primary-cause", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", Appendix XI, Committee of Inquiry report extract", page: "255",
        summary: "The Committee named the missing medical fact as the primary cause of the miscarriage.",
        record: "The Committee reported that the missing fact \"was, in our opinion, the primary cause of the miscarriage of justice in this case\"." },
      { id: "innocent-convicted", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", Appendix XI, Committee of Inquiry report extract", page: "260",
        summary: "The Committee stated that an innocent man was convicted.",
        record: "The Committee's words: \"an innocent man was. convicted through the ignorance of the police and the Public Prosecutor of a material fact\" (the full stop after \"was\" is in the printed text)." },
      { id: "home-office-1898", tag: "RECORD", graphic: false, rating: "A",
        source: W + ", Appendix XI, Committee of Inquiry report extract", page: "261",
        summary: "The Committee said the Home Office's handling in 1898 was defective.",
        record: "The Committee reported of the Home Office: \"we regret to have to say that we think that its action was defective in dealing with the case in 1898\"." },
      { id: "pardon", tag: "RECORD", graphic: false, rating: "B",
        source: W + ", editor's Leading Dates table", page: "113",
        summary: "Beck was released and given free pardons for both convictions.",
        record: "The table records that Beck was released from prison, and that \"Free Pardons were granted to Mr. Beck in respect of his convictions of 1896 and 1904.\" Adolf Beck was innocent of the frauds he was convicted of." },
    ] },
  ],
};

// No diagrams: the record used does not give positions that can be drawn, and nothing is invented.
export const diagrams = { note: "", items: [] };

// Redacted exhibit cards (src/exhibit.js). Descriptions are the record's own text; no image of any person.
// The letters H, C and S are this game's labels: the court exhibit numbers are not in the rows used.
export const exhibits = [
  { id: "H", kind: "document", title: "The cheques and lists in disguised handwriting", location: "Crown handwriting evidence, 1896", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: W + ", 1896 Old Bailey, the Crown's handwriting expert", page: "148-149",
      summary: "The documents said to be in a disguised hand.",
      record: "The Crown's expert said of the cheques and lists: \"The cheques and lists are not written in the prisoner’s ordinary hand. Two forms of disguise have been adopted.\"",
      full: "The Crown's expert said of the cheques and lists: \"The cheques and lists are not written in the prisoner’s ordinary hand. Two forms of disguise have been adopted.\" He described the hand as that of \"the Scandinavian type, which would include Norway\". Beck was Norwegian. In 1904 the same expert told the Committee that the two groups of writing were by one hand, \"only that in the one case they were disguised\". The editor's table records that he later withdrew his evidence that the documents were in Beck's handwriting (p. 113)." } },
  { id: "C", kind: "document", title: "The Committee of Inquiry's report, 1904", location: "Extracts printed in Appendix XI", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: W + ", Appendix XI, Committee of Inquiry report extract", page: "250; 255; 260",
      summary: "The Committee's findings that an innocent man was convicted.",
      record: "The Committee found that \"an innocent man was. convicted through the ignorance of the police and the Public Prosecutor of a material fact\", and named that fact \"the primary cause of the miscarriage of justice in this case\".",
      full: "The Committee found that \"an innocent man was. convicted through the ignorance of the police and the Public Prosecutor of a material fact\", and named that fact \"the primary cause of the miscarriage of justice in this case\". On identification it wrote that \"evidence as to identity based on personal impressions, however bona fide, is perhaps of all classes of evidence the least to be relied upon\". Only the extracts Watson printed were used; the full Command Paper was not read." } },
  { id: "S", kind: "document", title: "The record of the 1877 convict, John Smith", location: "Prison and Home Office records", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: W + ", Appendix XI; editor's Leading Dates table", page: "247; 112",
      summary: "The record of the man convicted in 1877, who was not Beck.",
      record: "The Committee: \"John Smith was sentenced to five years’ penal servitude; he continued in prison till April, 1881, when he was released on licence.\"",
      full: "The Committee: \"John Smith was sentenced to five years’ penal servitude; he continued in prison till April, 1881, when he was released on licence.\" The Home Office was told on 19 May 1898 of a medical record that distinguished Smith from Beck, and the Committee later called the lack of that knowledge the primary cause of the miscarriage." } },
];
