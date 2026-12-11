// BOBBITT, ADULT PASS (version 2, thin, DRAFT). Imported by cases/bobbitt.js as `adult`, `diagrams` and `exhibits`.
// NOT a murder: no one died. Commonwealth v. Lorena Bobbitt (Prince William County, trial 10-21 January 1994) and the
// companion trial of her husband (acquitted 10 November 1993). Both people are treated as living private citizens.
// Source of every fact: docs/ADULT_RESEARCH_bobbitt.md, rows rated A (a contemporaneous wire report of testimony or a court
// event, or the 1952 Supreme Court of Virginia opinion). Every quotation was re-checked in W19-B as a substring of the raw
// text, re-fetched by curl (verify script and table in the commit body). These are newspaper reports, NOT transcripts.
// Page = the newspaper page printed in the archive header; "body para N" counts the article's body paragraphs from the first
// sentence under the headline (the headline is not counted). Deseret News pages are online only (no print page).
// OWNER RULES APPLIED (docs/ROADMAP.md 'Owner decisions', docs/CASES_RESEARCH_MODERN.md M7 and section 3): sober tone, no jokes
// and no nicknames; the injury is NOT described in this file (it is stated once, in plain words, in cases/bobbitt.js 'What
// really happened'); never shown; photographs of her are only said to have been introduced; her police statement (B2) is OUT;
// the 1991 plea record (C6) is OUT; the Washington Post sentence that "the doctors concluded that she had been raped" (the
// 'para 20' sentence) appears ONLY in 'What really happened' and NOT here; here her testimony of an allegation of rape is an
// unquoted paraphrase (the word 'raped' is not used in this file; it appears in the case only in 'What really happened'). The 1993 spousal-rape statute is not used here.
// Not used: any row rated C; 'DO NOT USE' rows; the surgery; the knife as an exhibit (no row says it was one); trial day
// counts (the reports count the days differently and nothing here reconciles them); the husband's later life; hers.
// Names rule: judges, lawyers, psychiatrists, the detective, the surgeon and jurors are by title only; the two parties are
// named only as the source titles require. Both are shown only as silhouettes in play.
// Shown only in the Case file's "Adult record" (src/diagramview.js), behind the 18+ gate, at the player's detail level.
// tag RECORD = stated in the cited source; DISPUTED = the reports word it differently (the text says who). `rating` = research grade.
const RT = "https://scholar-dev.cloud.lib.vt.edu/VA-news/ROA-Times/issues/";
const NOV93 = "Associated Press via The Roanoke Times, 11 November 1993, page A-1 - " + RT + "1993/rt9311/931111/11110192.htm";
const JAN11 = "Los Angeles Times via The Roanoke Times, 11 January 1994, page C-1 - " + RT + "1994/rt9401/940111/01110193.htm";
const JAN13 = "The Washington Post via The Roanoke Times, 13 January 1994, page C1 - " + RT + "1994/rt9401/940113/01130193.htm";
const JAN19 = "The Washington Post via The Roanoke Times, 19 January 1994, page C1 - " + RT + "1994/rt9401/940119/01190174.htm";
const JAN21 = "Associated Press via The Roanoke Times, 21 January 1994, page B-1 - " + RT + "1994/rt9401/940121/01210146.htm";
const JAN22 = "Los Angeles Times via The Roanoke Times, 22 January 1994, page A-1 - " + RT + "1994/rt9401/940122/01220234.htm";
const JAN25 = "Associated Press via The Roanoke Times, 25 January 1994, page C3 - " + RT + "1994/rt9401/940125/01250152.htm";
const DN0123 = "Associated Press via Deseret News, 23 January 1994 (online, no print page) - https://www.deseret.com/1994/1/23/19088157/jury-re-enacted-bobbitt-s-nightmare/";
const DN0228 = "Associated Press via Deseret News, 28 February 1994 (online, no print page) - https://www.deseret.com/1994/2/28/19094546/lorena-bobbitt-released-ordered-to-receive-therapy/";
const THOMPSON = "Thompson v. Commonwealth, 193 Va. 704 (1952), Supreme Court of Virginia, Caselaw Access Project text - https://static.case.law/va/193/cases/0704-01.json";

export const adult = {
  heading: "the two trials: testimony, the psychiatric evidence and the verdicts",
  remembrance: "No one died in this case. The two people in it are treated here as private citizens, and this is the record of two trials, not a judgment on either of them. What follows is what newspapers reported at the time, in their words, shown only because you chose the adult record.",
  notice: "This section is the record, not a dramatisation. It is built from newspaper reports of the testimony and the verdicts: no trial transcript was used, so every account of abuse or assault is attributed to the person who gave it, never stated as established. Her husband denied the allegation and was acquitted of marital sexual assault on 10 November 1993. This section does not describe the injury, the photographs or any medical treatment, and it shows no images. \"Not guilty by reason of insanity\" is a verdict about her state of mind at the time; it is not a finding about what happened that night. Where two reports word something differently, the passage is marked DISPUTED and says who said what.",
  sections: [
    { id: "his-trial", title: "The husband's trial, November 1993", passages: [
      { id: "his-verdict", tag: "RECORD", graphic: false, rating: "A",
        source: NOV93 + " (body paras 1, 2, 6)", page: "A-1",
        summary: "On Wednesday 10 November 1993 a jury acquitted her husband of marital sexual assault, after about four hours, at the end of a three-day trial.",
        record: "The Associated Press reported that he \"was acquitted Wednesday of a charge of marital sexual assault.\" \"The jury of nine women and three men deliberated about four hours before returning its verdict.\" It came \"at the end of the three-day trial\". The article is dated Thursday 11 November 1993, so \"Wednesday\" was 10 November." },
      { id: "his-juror", tag: "RECORD", graphic: false, rating: "A",
        source: NOV93 + " (body para 6)", page: "A-1",
        summary: "One juror said afterwards that the proof was not there for most of the jury.",
        record: "The Associated Press reported that one juror said later that \"the proof just didn't exist for the majority of us.\" That is one juror's explanation, not a statement by the court." },
    ] },
    { id: "her-trial", title: "Her trial, January 1994", passages: [
      { id: "her-opening", tag: "RECORD", graphic: false, rating: "A",
        source: JAN11 + " (body paras 1-3); " + DN0123 + " (para 7)", page: "C-1; online",
        summary: "Her trial opened on Monday 10 January 1994 on a charge of malicious wounding, which carried up to 20 years in prison. She pleaded not guilty.",
        record: "The Los Angeles Times reported that she \"went on trial Monday\" and was facing \"charges of malicious wounding\". \"She faces up to 20 years in prison.\" The article is dated Tuesday 11 January 1994, so \"Monday\" was 10 January. The Associated Press reported that she \"pleaded not guilty to malicious wounding, a felony punishable by up to 20 years in prison.\"" },
      { id: "her-options", tag: "RECORD", graphic: false, rating: "A",
        source: JAN21 + " (body paras 2, 3)", page: "B-1",
        summary: "The judge told the jury it could also consider a lesser charge, unlawful wounding, which carried up to five years.",
        record: "The Associated Press reported that the jury \"got the case at 4:35 p.m.\" on Thursday 20 January 1994 (the article is dated Friday 21 January). The judge \"told jurors they could also consider a lesser charge of unlawful wounding, which has a maximum penalty of five years in prison, or find Bobbitt innocent.\"" },
    ] },
    { id: "testimony", title: "What was said at her trial, as reported", passages: [
      { id: "her-testimony", tag: "RECORD", graphic: false, rating: "A",
        source: JAN13 + " (body para 4); " + JAN21 + " (body para 5); " + JAN19 + " (body para 8); " + NOV93 + " (body para 1)", page: "C1; B-1; C1; A-1",
        summary: "She testified about abuse by her husband, including an allegation of rape. He testified at her trial and denied it. He had been acquitted of marital sexual assault in November 1993.",
        record: "The Washington Post reported that in more than two hours on the stand she \"related more than a dozen instances\" of abuse by her husband, and that she testified to an allegation of rape (an unquoted paraphrase). This is a newspaper's summary of her testimony. The Associated Press reported that he \"took the stand and denied ever beating or sexually assaulting his wife\", and the Washington Post that he \"has denied his wife's allegations.\" A jury had acquitted him of marital sexual assault on 10 November 1993. This record does not decide between the accounts." },
      { id: "her-memory", tag: "RECORD", graphic: false, rating: "A",
        source: JAN25 + " (body para 8)", page: "C3",
        summary: "At her trial she said she does not remember the act.",
        record: "The Associated Press reported that at her trial she \"said she does not remember the act.\" It is attributed to her, as reported; the defence psychiatrist's explanation of memory loss is in the psychiatric evidence below." },
      { id: "scope", tag: "RECORD", graphic: false, rating: "A",
        source: JAN13 + " (body paras 7, 8)", page: "C1",
        summary: "Her jury heard testimony about the whole marriage, from 16 defence witnesses and from her. His jury had not. Photographs of her were introduced as evidence; they are not described or shown here.",
        record: "The Washington Post reported \"16 defense witnesses who preceded her on the stand\" to testify about his temper (\"a volatile temper\"), and that photographs of her \"have been introduced as evidence\". The photographs are not described or shown in this record. It also reported: \"The testimony about the couple's marriage was barred from his November trial, which focused solely on the five days leading up to the early hours of June 23\". The two juries heard different evidence." },
    ] },
    { id: "psychiatry", title: "The psychiatric evidence, Tuesday 18 January 1994", passages: [
      { id: "psy-conflict", tag: "RECORD", graphic: false, rating: "A",
        source: JAN19 + " (body paras 1, 5, 14, 15)", page: "C1",
        summary: "Two psychiatrists, one called by each side, gave conflicting views on her mental state at the time. The defence psychiatrist testified that she had no control over her actions.",
        record: "The Washington Post reported \"doctors for the defense and prosecution giving conflicting views on her mental state at the moment\" of the act. The defence psychiatrist testified: \"I don't believe she had control over her actions,\" and diagnosed \"depression, post-traumatic stress disorder and a panic disorder.\" She testified to \"a brief psychotic episode over which Lorena Bobbitt had no control.\"" },
      { id: "psy-state", tag: "RECORD", graphic: false, rating: "A",
        source: JAN19 + " (body paras 6, 7, 19)", page: "C1",
        summary: "The State's psychiatrist testified that it was \"not an irresistible impulse, but an impulse that she did not resist.\"",
        record: "The Washington Post reported that the State's psychiatrist characterized the action as \"not an irresistible impulse, but an impulse that she did not resist.\" He testified: \"She could either complete the act, or back off and leave.\" He also said \"there was no evidence she was out of touch with reality or experiencing any delusions\". These are the testimony of one expert called by the prosecution, as a newspaper reported it, and not a finding of the court." },
      { id: "psy-agree", tag: "RECORD", graphic: false, rating: "A",
        source: JAN19 + " (body para 8)", page: "C1",
        summary: "Both psychiatrists agreed she had depression and post-traumatic stress disorder. They differed on whether she could resist.",
        record: "The Washington Post reported: \"Both psychiatrists agreed that Lorena Bobbitt remains a sick woman, troubled to this day by depression and a post-traumatic stress disorder\". The phrase \"sick woman\" is the newspaper's, not a diagnosis. So the experts did not disagree about everything: both agreed on the two diagnoses, and the dispute was whether the act was an impulse she could not resist." },
      { id: "psy-law", tag: "RECORD", graphic: false, rating: "A",
        source: THOMPSON + " (the page within 193 Va. 704 is not given by the source text)", page: "n/a (193 Va. 704)",
        summary: "Virginia's Supreme Court stated the irresistible-impulse test in 1952. That is the 1952 law, not the instruction this jury received in 1994.",
        record: "This is the 1952 law, as the Supreme Court of Virginia stated it, and not the instruction given to the jury in 1994, which is not in the sources used here. The court said irresistible impulse is \"an additional test\" applied \"in a minority of the States.\" It held that \"The irresistible impulse doctrine is applicable only to that class of cases where the accused is able to understand the nature and consequences of his act and knows it is wrong, but his mind has become so impaired by disease that he is totally deprived of the mental power to control or restrain his act.\"" },
    ] },
    { id: "verdict", title: "The verdict and what followed", passages: [
      { id: "jury-question", tag: "RECORD", graphic: false, rating: "A",
        source: DN0123 + " (para 18)", page: "online",
        summary: "The jury sent the judge a question asking for clarification of the instruction on temporary insanity.",
        record: "The Associated Press reported: \"The question asked for clarification of jury instructions on temporary insanity.\" It added that \"the judge responded that jurors must stay within the guidelines he set\". The wording of the instruction is not in the sources used here." },
      { id: "verdict-wording", tag: "RECORD", graphic: false, rating: "A",
        source: JAN22 + " (body paras 2, 5)", page: "A-1",
        summary: "On Friday 21 January 1994 the verdict was \"not guilty by reason of insanity\". It did not mean she went free: the judge ordered 45 days of psychiatric examinations.",
        record: "The Los Angeles Times reported the verdict as read in court: \"not guilty by reason of insanity\". The article is dated Saturday 22 January 1994, so the verdict was on Friday 21 January. It reported: \"The verdict did not mean that Bobbitt could go free, however.\" The judge, \"Denying her attorneys' request that she be released on bond,\" \"ordered her to undergo 45 days of psychiatric examinations, as required by Virginia law in an insanity verdict.\" \"She was to be taken to Central State Hospital in Petersburg.\" The verdict is about her state of mind at the time; it is not a finding about what happened that night." },
      { id: "verdict-time", tag: "DISPUTED", graphic: false, rating: "A",
        source: JAN22 + " (body para 9); " + DN0123 + " (para 5)", page: "A-1; online",
        summary: "Two reports word the jury's deliberation time differently: \"seven hours\" and \"more than seven hours\".",
        record: "The Los Angeles Times wrote that the verdict came \"after seven hours of deliberation\". The Associated Press wrote: \"Jurors deliberated more than seven hours before delivering the verdict Friday.\" The two reports word the time differently, and neither gives the minutes." },
      { id: "release", tag: "RECORD", graphic: false, rating: "A",
        source: DN0228 + " (paras 1, 2, 5, 6, 8)", page: "online",
        summary: "On Monday 28 February 1994 a judge released her from the hospital on conditions, after a report said she posed no threat to herself or others.",
        record: "The Associated Press reported (article dated 28 February 1994) that \"A judge ordered Lorena Bobbitt released from a mental hospital Monday\". The judge \"agreed with a psychiatric report that Bobbitt poses no threat to herself or others.\" He followed \"recommendations from a state-appointed psychiatrist and psychologist who evaluated Bobbitt at Central State Hospital.\" She \"could not leave Virginia without permission of the court and the local community service board that will supervise her rehabilitation.\" The prosecutor said she \"could remain under control of the court indefinitely.\"" },
    ] },
  ],
};

// No diagrams: nothing in the reports gives positions or a plan, and nothing is invented. No body diagram.
export const diagrams = { note: "", items: [] };

// Redacted exhibit cards (src/exhibit.js). Descriptions are the reports' own words; no image of any person or place.
// The letters A, B and C are this game's labels: the court exhibit numbers are not in the sources used.
export const exhibits = [
  { id: "A", kind: "document", title: "The verdict, as the newspapers reported it", location: "Prince William County Circuit Court, 21 January 1994", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: JAN22 + " (body para 2)", page: "A-1",
      summary: "The verdict as read in court: not guilty by reason of insanity.",
      record: "The Los Angeles Times reported the verdict as read in court: \"not guilty by reason of insanity\". It is a verdict about her state of mind at the time, not a finding about what happened that night.",
      full: "The Los Angeles Times reported the verdict as read in court: \"not guilty by reason of insanity\". It is a verdict about her state of mind at the time, not a finding about what happened that night. The court order itself is not among the sources used, only the newspaper's report of it." } },
  { id: "B", kind: "document", title: "The evaluation and the release, as reported", location: "Central State Hospital, Petersburg; order of 28 February 1994", notReproduced: true,
    description: { tag: "RECORD", graphic: false, source: JAN22 + " (body para 5); " + DN0228 + " (paras 2, 5)", page: "A-1; online",
      summary: "The judge ordered 45 days of psychiatric examinations, and on 28 February 1994 released her on conditions after a report said she posed no threat to herself or others.",
      record: "The Los Angeles Times: the judge \"ordered her to undergo 45 days of psychiatric examinations, as required by Virginia law in an insanity verdict.\" The Associated Press, 28 February 1994: the judge \"agreed with a psychiatric report that Bobbitt poses no threat to herself or others.\"",
      full: "The Los Angeles Times: the judge \"ordered her to undergo 45 days of psychiatric examinations, as required by Virginia law in an insanity verdict.\" The Associated Press, 28 February 1994: the judge \"agreed with a psychiatric report that Bobbitt poses no threat to herself or others.\" The judge also followed \"recommendations from a state-appointed psychiatrist and psychologist who evaluated Bobbitt at Central State Hospital.\" The report itself is not among the sources used." } },
  { id: "C", kind: "document", title: "The jury's time, as two reports word it", location: "Reports of 22 and 23 January 1994", notReproduced: true,
    description: { tag: "DISPUTED", graphic: false, source: JAN22 + " (body para 9); " + DN0123 + " (para 5)", page: "A-1; online",
      summary: "Two reports word the deliberation time differently: \"seven hours\" and \"more than seven hours\".",
      record: "The Los Angeles Times: \"after seven hours of deliberation\". The Associated Press: \"Jurors deliberated more than seven hours before delivering the verdict Friday.\" The wording differs and neither gives the minutes.",
      full: "The Los Angeles Times: \"after seven hours of deliberation\". The Associated Press: \"Jurors deliberated more than seven hours before delivering the verdict Friday.\" The wording differs and neither gives the minutes. The jurors' own account in the same Associated Press story: the first vote, about three hours in, \"was 7-5 in favor of insanity, a female juror said.\"" } },
];
