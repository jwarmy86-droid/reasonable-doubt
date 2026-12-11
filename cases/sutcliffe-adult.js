// SUTCLIFFE, ADULT PASS (version 2, draft, THIN). Shared by all three role files through cases/sutcliffe-common.js, so every role shows the same record.
// CHILD-VICTIM CASE (childVictims: true on all three roles): three of the women were minors (the 2010 judgment gives ages fourteen, sixteen and
// sixteen: one murdered, two who survived). No age is printed here. Shown at Summary level only (src/detail.js effectiveLevel, tools/check.mjs [child-cap],
// docs/CONTENT_POLICY.md "Special cases"). Every passage and exhibit has a `summary`; no diagrams; no injuries, no clothing, no weapons, no
// sexual-violence wording and no occupations in ANY variant (summary, record or full). The record is name, date and place only.
// Source of every fact: docs/ADULT_RESEARCH_sutcliffe.md, rows rated A only. Raw text read with curl and every quotation below was checked as a
// substring of the raw page text (whitespace, quote marks and hyphens normalised; verify script in the W14-A scratchpad; table in the commit body):
//   HC  = R v Coonan (formerly Sutcliffe) [2010] EWHC 1741 (QB), High Court (QBD), 16 July 2010, 27 paragraphs
//   CA  = R v Coonan (formerly Sutcliffe) [2011] EWCA Crim 5, Court of Appeal (Criminal Division), 14 January 2011
//   HAN = Hansard, 19 January 1982: the Home Secretary's statement in the Commons and the report's conclusion as read in the Lords
// `page` = the paragraph of the judgment (or the Hansard sitting). Rating is the research file's grade (all A here).
// Names rule (docs/AGENT_BRIEF.md, standing): the trial judge, the Attorney General, the defence psychiatrists and the reviewer are scripted in
// gameplay with invented errors, so they are NOT named here (titles only), although the judgments name them. Only the thirteen murdered women are
// named. The women who survived, the woman arrested with him, and the alleged attempt the court did not take into account are never named or
// described. The media nickname is never used. No occupations: the court's record of the women's circumstances is not used in any role.
// Never: the confession detail, the press accounts of the plea, the police apology and the 2020 death (research rows C, not for the game).
const HC = "R v Coonan (formerly Sutcliffe) [2010] EWHC 1741 (QB), High Court (QBD), 16 July 2010";
const CA = "R v Coonan (formerly Sutcliffe) [2011] EWCA Crim 5, Court of Appeal (Criminal Division), 14 January 2011";
const HAN = "Hansard, 19 January 1982, the Home Secretary's statement on the review of the police inquiry (Commons) and the review's conclusion as read in the Lords";

export const adult = {
  heading: "the sentencing record and the diminished-responsibility issue",
  remembrance: "Thirteen women were murdered between 1975 and 1980 in Yorkshire and Manchester: Wilma McCann, Emily Jackson, Irene Richardson, Patricia Atkinson, Jayne McDonald, Jean Jordan, Yvonne Pearson, Helen Rytka, Vera Millward, Josephine Whitaker, Barbara Leach, Marguerite Walls and Jacqueline Hill. Each had a family and people who still remember her. Other women were attacked and survived; they are not named here. This record gives each woman's name, the date and the place, and nothing else about what was done to her.",
  notice: "This section is the court record, not a dramatisation, and this case involves child victims, so it is shown at Summary level only. It sets out the thirteen murders by name, date and place; the one issue at the 1981 trial (diminished responsibility); and the sentences. Where the sources give two figures for one thing, the passage is marked DISPUTED. No injuries are described and no image is shown. Mental illness is treated as an illness, never as a cause of violence and never as a lie.",
  sections: [
    { id: "women", title: "The thirteen women", passages: [
      { id: "roll-1", tag: "RECORD", graphic: true, rating: "A",
        source: HC, page: "para 4(iv), (v), (vii), (viii)",
        summary: "Wilma McCann, in Leeds, on 30 October 1975. Emily Jackson, in Leeds, on 20 January 1976. Irene Richardson, in Leeds, on 6 February 1977. Patricia Atkinson, in Bradford, on 23 April 1977.",
        record: "The judgment lists: \"On 30 October 1975, in Leeds, he murdered Wilma McCann\"; \"On 20 January 1976, in Leeds, he murdered Emily Jackson\"; \"On 6 February 1977, in Leeds, he murdered Irene Richardson\"; \"On 23 April 1977 in Bradford, he murdered Patricia Atkinson\". The rest of each paragraph is not used." },
      { id: "roll-2", tag: "RECORD", graphic: true, rating: "A",
        source: HC, page: "para 4(ix), (xi), (xiii), (xiv)",
        summary: "Jayne McDonald, in Leeds, on 26 June 1977. Jean Jordan, in Manchester, on 1 October 1977. Yvonne Pearson, in Bradford, on 21 January 1978. Helen Rytka, in Huddersfield, on 31 January 1978.",
        record: "The judgment lists: \"On 26 June 1977, in Leeds, he murdered Jayne Michelle McDonald\"; \"On 1 October 1977 in Manchester, he murdered Jean Bernadette Jordan\"; \"On 21 January 1978, in Bradford, he murdered Yvonne Anne Pearson\"; \"On 31 January 1978, in Huddersfield, he murdered Helen Maria Rytka\". The rest of each paragraph is not used." },
      { id: "roll-3", tag: "RECORD", graphic: true, rating: "A",
        source: HC, page: "para 4(xv), (xvi), (xvii), (xviii), (xxi)",
        summary: "Vera Millward, in Manchester, on 16 May 1978. Josephine Whitaker, in Halifax, on 4 April 1979. Barbara Leach, in Bradford, on 2 September 1979. Marguerite Walls, in Farsley, on 20 August 1980. Jacqueline Hill, in Leeds, on 17 November 1980.",
        record: "The judgment lists: \"On 16 May 1978 in Manchester he murdered Vera Evelyn Millward\"; \"On 4 April 1979, in Halifax, he murdered Josephine Whitaker\"; \"On 2 September 1979, in Bradford, he murdered Barbara Janine Leach\"; \"On 20 August 1980, in Farsley, he murdered Marguerite Walls\"; \"On 17 November 1980, in Leeds, he murdered Jacqueline Hill\". The rest of each paragraph is not used." },
      { id: "families", tag: "RECORD", graphic: false, rating: "A",
        source: HC, page: "para 27",
        summary: "The High Court took account of the families' statements, which spoke of great loss and widespread and permanent harm to the living.",
        record: "The judgment says of the relatives' statements that they described \"great loss and widespread and permanent harm to the living\". The statements themselves are not reproduced." },
    ] },
    { id: "counts", title: "The counts", passages: [
      { id: "attempts-disputed", tag: "DISPUTED", graphic: false, rating: "A",
        source: HC + "; " + CA, page: "2010 para 3; 2011 para 1",
        summary: "The convictions were thirteen murders after a trial. For the attacks on women who survived, the figures are given in two ways: eight more women he attempted to kill, and, as offences, seven pleaded guilty plus one more admitted. Eight women and eight counts are not the same statement, and no single number is settled here.",
        record: "The High Court says he \"killed thirteen women and attempted to kill eight more\" and, in the same paragraph, \"He pleaded guilty to seven offences of attempted murder and has unequivocally admitted one more such offence. He was convicted after a trial of thirteen offences of murder.\" The Court of Appeal of 2011 says only that he pleaded guilty to \"7 counts of attempted murder\". The judgment does not say which attack is the one admitted without a plea. This record does not give one number." },
    ] },
    { id: "issue", title: "The one issue at the trial", passages: [
      { id: "sole-issue", tag: "RECORD", graphic: false, rating: "A",
        source: HC, page: "para 6",
        summary: "The only issue at the 1981 trial was diminished responsibility: whether, when he committed the killings, his responsibility was diminished by mental abnormality. The killings themselves were not in dispute.",
        record: "The judgment: \"The sole issue at the trial was whether or not, when he committed the thirteen killings, his responsibility for the killings was diminished by mental abnormality.\"" },
      { id: "three-psychiatrists", tag: "RECORD", graphic: false, rating: "A",
        source: HC, page: "para 6",
        summary: "The defence called three psychiatrists, who each diagnosed encapsulated paranoid schizophrenia. The judgment names them; the game does not.",
        record: "The judgment says the defence \"called three psychiatrists\" \"who each diagnosed that he suffered from encapsulated paranoid schizophrenia\"." },
      { id: "two-accounts", tag: "RECORD", graphic: false, rating: "A",
        source: HC, page: "para 5",
        summary: "At trial the defendant said he had heard a voice he took to be divine. The judgment adds that when interviewed after his arrest he made no mention of divine voices. This is his evidence, attributed to him, not the game's explanation.",
        record: "The judgment records his case at trial that \"he had heard a voice, which he took to be a divine voice, in a graveyard in which he was working\", and that in interview after arrest \"he made no mention of divine voices\"." },
      { id: "all-or-nothing", tag: "RECORD", graphic: false, rating: "A",
        source: HC, page: "para 7",
        summary: "The High Court called it an all or nothing case: the question was whether the account he gave the psychiatrists was true.",
        record: "The judgment says \"this was an all or nothing case\", and that \"By its verdict, the jury rejected, on balance of probabilities, the truth of the account given to the psychiatrists by the Respondent.\" That is the High Court's reading of the verdict; the jury gave no reasons." },
      { id: "diagnosis-rested", tag: "RECORD", graphic: false, rating: "A",
        source: CA, page: "para 12; para 14(i)",
        summary: "All the psychiatrists accepted that the diagnosis depended on the truthfulness of his account. The jury was told that if that account was not true the diagnosis collapsed.",
        record: "The Court of Appeal: \"it was accepted by all the psychiatrists that the diagnosis depended on the truthfulness of the appellant's account\". It quotes the summing-up: \"if that is not true the diagnosis collapses\"." },
      { id: "appeal-1982", tag: "RECORD", graphic: false, rating: "A",
        source: CA, page: "para 16",
        summary: "The 2011 judgment quotes the Court of Appeal judgment of 24 May 1982, which said the diagnosis rested very largely, if not entirely, on what the accused had told the doctors.",
        record: "The 2011 court quotes the earlier Court of Appeal: \"the diagnosis was necessarily based very largely, if not entirely, upon what the accused man had told them\". The 1982 judgment itself is not quoted here." },
      { id: "burden", tag: "RECORD", graphic: false, rating: "A",
        source: HC, page: "para 18",
        summary: "The burden of proof was on the defendant. Whether responsibility was diminished is for the jury, not the judge, to decide.",
        record: "The judgment: \"The burden of proof is on the Defendant.\" It also holds that \"it is for the jury, not the Judge, to decide whether a person's responsibility for killing is diminished by reason of mental abnormality\"." },
      { id: "not-established", tag: "RECORD", graphic: false, rating: "A",
        source: CA, page: "para 1",
        summary: "The jury convicted him of murder on all thirteen counts. The Court of Appeal later said the partial defence of diminished responsibility was not established.",
        record: "The 2011 judgment says he was convicted on 22 May 1981 \"of 13 counts of murder\" and that \"This partial defence was not established.\"" },
    ] },
    { id: "sentence", title: "The sentences", passages: [
      { id: "life-1981", tag: "RECORD", graphic: false, rating: "A",
        source: HC, page: "para 1; para 8",
        summary: "On 22 May 1981 the trial judge imposed mandatory life sentences. He recommended a minimum of thirty years.",
        record: "The High Court refers to the \"mandatory life sentences imposed upon him\" on 22 May 1981, and records that the trial judge \"recommended a tariff of thirty years\"." },
      { id: "whole-life-2010", tag: "RECORD", graphic: false, rating: "A",
        source: HC, page: "para 16; para 26",
        summary: "On 16 July 2010 the High Court directed that the early-release provisions were not to apply to him: a whole life order. The judge called it a campaign of murder that terrorised a large part of Yorkshire for several years.",
        record: "The order: \"I direct that the provisions of s28(5) -(8) of the Crime (Sentences) Act 1997 (the early release provisions) are not to apply to the Respondent.\" The reason in brief: \"This was a campaign of murder which terrorised the population of a large part of Yorkshire for several years.\"" },
      { id: "tribunal-2010", tag: "RECORD", graphic: false, rating: "A",
        source: HC, page: "para 23",
        summary: "A mental health tribunal on 7 July 2010 found that his treatment had produced \"complete remission of his positive symptoms\". This did not change the verdict; the High Court held that diminished responsibility in 1981 was for the jury to decide.",
        record: "The judgment says the First-Tier Mental Health Tribunal on 7 July 2010 \"found that his treatment had produced\" \"complete remission of his positive symptoms\"." },
      { id: "appeal-2011", tag: "RECORD", graphic: false, rating: "A",
        source: CA, page: "para 40",
        summary: "On 14 January 2011 the Court of Appeal dismissed his appeal against the whole life order.",
        record: "The Court of Appeal of 14 January 2011: \"This appeal is dismissed.\"" },
    ] },
    { id: "inquiry", title: "The police inquiry, 1982", passages: [
      { id: "errors-of-judgment", tag: "RECORD", graphic: false, rating: "A",
        source: HAN, page: "Commons statement",
        summary: "On 19 January 1982 the Home Secretary told the Commons that the review found major errors of judgment by the police and some inefficiencies, that excessive credence was given to the letters and tape, and that the incident room became overloaded with unprocessed information.",
        record: "The statement: \"there were major errors of judgment by the police and some inefficiencies in the conduct of the operation at various levels\"; \"excessive credence was given to the letters and tape\"; \"the major incident room which became overloaded with unprocessed information\". This is the statement to Parliament; the report itself is not quoted here." },
      { id: "arrested-earlier", tag: "RECORD", graphic: false, rating: "A",
        source: HAN, page: "Lords reading of the conclusion; Commons reply",
        summary: "The review's conclusion, as read in the Lords, was that there was little doubt he should have been arrested earlier. In the Commons the Home Secretary agreed that, with hindsight, he would have been identified sooner as a prime suspect.",
        record: "As read in the Lords: \"little doubt that he should have been arrested earlier, on the facts associated with his various police interviews\". In reply in the Commons the Home Secretary agreed he \"would have been identified sooner as a prime suspect\". These are findings about the inquiry, not about any woman." },
    ] },
  ],
};

// No diagrams: a child-victim case renders none.
export const diagrams = { note: "", items: [] };

// Redacted document cards (src/exhibit.js). Each description has a summary variant; none shows a person.
export const exhibits = [
  { id: "X1", kind: "document", title: "The counts in the 2010 judgment", location: "High Court (QBD), 16 July 2010, para 4", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: HC, page: "para 3; para 4",
      summary: "The High Court's list of the counts: thirteen women murdered, and attacks on other women who survived, each given by date and place.",
      record: "The judgment gives the totals (\"killed thirteen women and attempted to kill eight more\") and then lists each count by date and place. The list is not reproduced here." } },
  { id: "X2", kind: "document", title: "The Home Secretary's statement, 19 January 1982", location: "Hansard, House of Commons", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: HAN, page: "Commons statement",
      summary: "The Home Secretary's statement to the Commons on the review of the police inquiry: major errors of judgment and some inefficiencies.",
      record: "The statement says \"there were major errors of judgment by the police and some inefficiencies in the conduct of the operation at various levels\"." } },
  { id: "X3", kind: "document", title: "The Court of Appeal on the diagnosis", location: "Court of Appeal (Criminal Division), 14 January 2011, para 12", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: CA, page: "para 12",
      summary: "The Court of Appeal's statement that all the psychiatrists accepted the diagnosis depended on the truthfulness of his account.",
      record: "\"it was accepted by all the psychiatrists that the diagnosis depended on the truthfulness of the appellant's account\"." } },
];
