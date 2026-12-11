// CASE (DRAFT, NOT A MURDER; owner request 2026-11-13): Commonwealth of Virginia v. Lorena Bobbitt, Prince William
// County Circuit Court, Manassas, 10-21 January 1994. Charge: malicious wounding. Verdict: not guilty by reason of
// insanity (the defence argued an irresistible impulse), then a hospital evaluation and release on 28 February 1994.
// The companion trial: her husband was tried for marital sexual assault and ACQUITTED on 10 November 1993.
// Research: docs/CASES_RESEARCH_MODERN.md section M7 (dossier, M7.10 contradictions) and M7.11 (this draft's
// claim | source | para table).
//
// ONE CASE, NOT A ROLE SET: the sourced contradictions (C1, C2, C4, C5, C7, B4-B7, and C3 as an unresolved
// conflict) are record-reading points about one trial and its aftermath. Splitting them over three roles would repeat
// the same sensitive material three times without adding a new legal question.
// Role: Jeri prepares a neutral record review of both trials (a reconstruction). She checks three generic,
// invented reviewers against the record. There is no "winning side": the best ending reads both verdicts accurately.
//
// SENSITIVITY (binding: docs/CASES_RESEARCH_MODERN.md section 3, M7.6, M7.9, M7.10; docs/ROADMAP.md owner decisions):
// - NOT A MURDER. No one died. No remembrance card; the case ends with the help-line end card (case.endCard, M7.9).
// - The injury is named once, in plain words, in What really happened, and nowhere else. Injury photographs and
//   medical treatment are never described. No weapon is shown or named as evidence.
// - No jokes, no media nicknames, no film or TV framing. Cass is quiet and sober (tone "sober").
// - No point of view of the person who committed the act: she never speaks, never narrates and is never quoted.
//   Her testimony is summarized by others in one attributed line. Shown only as a silhouette ("The defendant").
// - The abuse and assault allegations are CONTESTED: always attributed ("she testified", "a detective testified",
//   "he testified"). C3 (his denial against the detective's account) is presented as unresolved and stays unresolved.
// - Her husband is always stated with his acquittal (10 November 1993). Shown only as a silhouette ("Her husband").
//   Dossier item C6 is OMITTED entirely (owner default; defamation risk).
// - Officials, experts, the detective and jurors appear by generic title only. Nobody is named in this case except the
//   two parties, and only in the case title, subtitle and What really happened. test/bobbitt-names.test.js enforces it.
// - The 1993 text of the Virginia spousal-rape statute is UNVERIFIED (not found; the 2005 opinion that quotes a later
//   version returned 403 and was not read). Only AP's one-sentence 1993 paraphrase is used, as a labelled, non-required item.
// - ADULT PASS (W19-B, draft): the Case file's Adult record is cases/bobbitt-adult.js (no diagrams, no body diagram).
//   Pins in this file count the article BODY paragraphs from the first sentence (the headline is NOT counted); every pin was
//   re-checked against the re-fetched raw text in W19-B (an earlier draft counted some pins one paragraph differently).

// --------------------------------------------------------------------------------------------------------------
// Sources. Roanoke Times (RT) archive pages at scholar-dev.cloud.lib.vt.edu (read 2026-11-14). Paragraphs are counted
// from the first paragraph of the article body. Headlines are deliberately not repeated here.
import { adult, diagrams, exhibits } from "./bobbitt-adult.js";   // adult pass (W19-B, draft): the Case file's Adult record

const RT = "https://scholar-dev.cloud.lib.vt.edu/VA-news/ROA-Times/issues/";
const S_AUG93 = "Cox News Service via The Roanoke Times, 13 August 1993 (preliminary hearing) - " + RT + "1993/rt9308/930813/08130244.htm";
const S_OCT93 = "Associated Press via The Roanoke Times, 6 October 1993 - " + RT + "1993/rt9310/931006/10060148.htm";
const S_NOV93 = "Associated Press via The Roanoke Times, 11 November 1993 (the husband's trial) - " + RT + "1993/rt9311/931111/11110192.htm";
const S_JAN11 = "Los Angeles Times via The Roanoke Times, 11 January 1994 - " + RT + "1994/rt9401/940111/01110193.htm";
const S_JAN12 = "Associated Press via The Roanoke Times, 12 January 1994 - " + RT + "1994/rt9401/940112/01120096.htm";
const S_JAN13 = "The Washington Post via The Roanoke Times, 13 January 1994 - " + RT + "1994/rt9401/940113/01130193.htm";
const S_JAN19 = "The Washington Post via The Roanoke Times, 19 January 1994 (the psychiatric evidence) - " + RT + "1994/rt9401/940119/01190174.htm";
const S_JAN21 = "Associated Press via The Roanoke Times, 21 January 1994 (closing arguments) - " + RT + "1994/rt9401/940121/01210146.htm";
const S_JAN22 = "Los Angeles Times via The Roanoke Times, 22 January 1994 (the verdict) - " + RT + "1994/rt9401/940122/01220234.htm";
const S_DN0123 = "Associated Press via Deseret News, 23 January 1994 (jurors' account; paragraphs counted from the top) - https://www.deseret.com/1994/1/23/19088157/jury-re-enacted-bobbitt-s-nightmare/";
const S_DN0228 = "Associated Press via Deseret News, 28 February 1994 (the release; paragraphs counted from the top) - https://www.deseret.com/1994/2/28/19094546/lorena-bobbitt-released-ordered-to-receive-therapy/";
const S_STATUTE = "Virginia's 1993 spousal-offence provision: only the Associated Press's one-sentence paraphrase (AP via The Roanoke Times, 11 November 1993, body para 23) is used. Not confirmed for 1993: the 1993 Code text was not found.";
const S_TEST = "Thompson v. Commonwealth, 193 Va. 704 (1952), Supreme Court of Virginia, Caselaw Access Project text - https://static.case.law/va/193/cases/0704-01.json (the 1952 statement of the law, not the instruction given to the January 1994 jury, which is not in the sources used; the page within the opinion is not given by the source text)";
const S_HELP = "Help-line card (owner decision); National Domestic Violence Hotline, https://www.thehotline.org/ (numbers checked 2026-11-14); NO MORE Global Directory, https://nomoredirectory.org/";
const S_RESEARCH = "Each claim above gives its source and paragraph.";

const NAMES = {
  trainee: "The trainee reviewer",
  analyst: "The courtroom analyst",
  clerk: "The records clerk",
};
const INVENTED_NOTE = "The three reviewers in this reconstruction are invented roles, not portraits of anyone. Every mistaken claim they make is an invented teaching device for the player to correct. The judge, the lawyers, the psychiatrists, the detective and the jurors are real people and appear only by title, with what the reports say they said.";

export default {
  id: "bobbitt-1994",
  status: "signed-off", // signed off by the owner 2026-11-16 ("sign off on all drafts waiting for me"); open items recorded in docs/OWNER_SIGNOFF_SHEET.md
  track: "modern",
  tone: "sober", // src/engine.js isSober: no slapstick Cass or MD lines
  minAge: 18,
  adult, diagrams, exhibits,   // adult pass (cases/bobbitt-adult.js): no diagrams, no body diagram; three redacted document cards
  contentTopics: ["Genital injury (non-fatal)", "Domestic abuse allegations", "Sexual assault allegations"],
  background: "courtroom",
  dramatization: true,
  prosecution: "the Commonwealth",
  contentWarnings: [
    "This case is NOT a murder. No one died. It concerns a serious, non-fatal injury to a man's genitals: in June 1993 a woman in Manassas, Virginia, was charged with malicious wounding after injuring her husband in that way. The injury is named once, in plain words, in What really happened. It is never shown or described further.",
    "Alleged domestic abuse and an alleged marital sexual assault. These are contested in the record: her husband was acquitted of marital sexual assault in November 1993, and he denied the allegation at both trials. Every allegation appears only as attributed testimony, as newspapers reported it. Nothing is shown, and no detail is given beyond the allegation itself.",
    "Adult record (shown only if you choose it): newspaper reports of the two trials' testimony and verdicts. It never describes the injury or any medical treatment. It says only that photographs of her were introduced as evidence; they are never shown or described.",
    "Mental illness and the insanity defence: depression, post-traumatic stress disorder and a brief psychotic episode, as the defence psychiatrist testified, and what a verdict of not guilty by reason of insanity leads to.",
    "The case ends with information about confidential domestic-abuse help-lines.",
    "Recommended for players 18 and over.",
  ],
  title: "The Irresistible Impulse Question",
  subtitle: "Commonwealth of Virginia v. Lorena Bobbitt (Prince William County, 1994)",
  role: "You review the record of two trials: the husband's in November 1993 and the defendant's in January 1994.",
  maxPenalties: 5,
  intro: [
    "Manassas, Virginia, January 1994. This is not a murder case. No one died. A woman is on trial for malicious wounding of her husband. Her defence says years of abuse, and an assault that night, left her unable to resist an impulse.",
    "Two months earlier, in the same courthouse, her husband was tried for marital sexual assault of her on the same night. On 10 November 1993 a jury acquitted him.",
    "Your task is a record review: what did each jury decide, on what question, and what does the record actually say? Neither verdict is a finding of what happened that night, and this review must not pretend otherwise.",
    INVENTED_NOTE,
  ],
  introComic: {
    comic: [
      { caption: "ARCHIVED CASE FILE. Prince William County, Virginia, 1993-1994. No one died in this case. What follows is a reconstruction of the court record.", art: "establish", layout: "wide", fx: "archive",
        bubble: { speaker: "Jeri", text: "Not a murder, Cass. Two trials, two juries, two different questions." } },
      { caption: "June 1993. A woman is charged with malicious wounding of her husband. She alleges he assaulted her that night; he denies it.", art: "silhouette", fx: "archive" },
      { caption: "November 1993. Her husband is tried for marital sexual assault. The jury acquits him.", art: "evidence:acquittal-1993", layout: "tall" },
      { caption: "January 1994. Her trial. The defence: an irresistible impulse, a temporary insanity. The Commonwealth: a choice she made.", art: "evidence:defence-theory", fx: "zoom" },
      { caption: "Three reviewers have written up the record. Each is sure of something.", art: "witness:trainee" },
      { caption: "Cass settles by the file and keeps very still.", art: "cass", fx: "pan" },
      { caption: "In the reconstruction, Jeri checks every claim against the record.", art: "jeri", layout: "wide",
        bubble: { speaker: "Jeri", text: "We say what the courts decided. We don't decide what they didn't." } },
    ],
    cards: [
      { kind: "accused", name: "The defendant", art: "silhouette", note: "Charged with malicious wounding. Found not guilty by reason of insanity on 21 January 1994. No portrait is shown, and she is not quoted in this game." },
      { kind: "accused", name: "Her husband", art: "silhouette", note: "Tried for marital sexual assault of his wife and acquitted on 10 November 1993. He testified at her trial. No portrait is shown." },
      { kind: "witness", name: NAMES.trainee, art: "witness:trainee", note: "Wrote the summary of the two trials. An invented role." },
      { kind: "witness", name: NAMES.analyst, art: "witness:analyst", note: "Wrote up the expert evidence and the closing arguments. An invented role." },
      { kind: "witness", name: NAMES.clerk, art: "witness:clerk", note: "Keeps the file on the verdict and what followed it. An invented role." },
      { kind: "witness", name: "About these reviewers", note: INVENTED_NOTE },
      { kind: "evidence", name: "The November 1993 verdict", art: "evidence:acquittal-1993", note: "The husband's trial." },
      { kind: "evidence", name: "The psychiatric evidence", art: "evidence:psychiatrists", note: "What both psychiatrists testified." },
      { kind: "evidence", name: "The jury's account", art: "evidence:jury-record", note: "How the January jury reached its verdict." },
    ],
    sources: [S_AUG93, S_OCT93, S_NOV93, S_JAN11, S_JAN19, S_JAN22, S_RESEARCH],
    mission: "Jeri reviews both trials in a reconstruction. Correct each reviewer where the record says otherwise, and keep every contested account attributed to the person who gave it.",
  },
  tutorialHints: [
    "Press each reviewer's statement, then present the record that does not fit. Mistakes are made on every side.",
    "Cass's Alert Bark tells you if the current statement hides a contradiction. A wrong present costs a penalty; five and the review fails.",
    "One record starts out missing; Cass's Fetch can find it.",
    "Read each record for what it says and who said it. Stuck? The Hint button gives a free three-step nudge.",
  ],
  sources: [
    S_AUG93 + ". Used for: the preliminary hearing sending the malicious wounding charge to a grand jury (para 10); her lawyer's statement that self-defence would 'certainly be one of our themes' (para 23); her allegation and his denial (para 6); his arraignment on marital sexual assault (para 11).",
    S_OCT93 + ". Used for: her lawyer's plan to argue she was 'temporarily insane', seized by an 'irresistible impulse' (paras 1-2); her trial set on malicious wounding (para 3); his trial set for 8 November (para 6).",
    S_NOV93 + ". Used for: his acquittal of marital sexual assault on Wednesday 10 November 1993 (para 1); nine women and three men, about four hours (para 2); a juror: 'the proof just didn't exist for the majority of us'; a three-day trial (para 6); the Commonwealth's Attorney: the acquittal 'will have no bearing on' her trial (para 15).",
    S_JAN11 + ". Used for: her trial opening on Monday 10 January 1994 on malicious wounding (paras 1-2); his acquittal in November in the same courtroom (para 2); up to 20 years (para 3); the defence opening (paras 4-7); his testimony as the Commonwealth's first witness, denying that he forced sex that night (para 8).",
    S_JAN12 + ". Used for: the Commonwealth resting on 11 January; the husband recalled by the defence as an adverse witness (para 7); a detective's testimony that she told him early on 23 June that her husband had 'forced himself on her' (paras 15-16).",
    S_JAN13 + ". Used for: her testimony on 12 January (para 2); 16 defence witnesses before her (para 7); testimony about the marriage barred from his trial, which 'focused solely on the five days leading up to the early hours of June 23' (para 8); her testimony summarized (para 4).",
    S_JAN19 + ". Used for: the defence psychiatrist's evidence (paras 4, 5, 14, 15); the Commonwealth's psychiatrist: 'not an irresistible impulse, but an impulse that she did not resist' (paras 6-7), his team (para 18), and his testimony that there was no evidence she was out of touch with reality or experiencing any delusions (para 19); both agreeing she was troubled by depression and post-traumatic stress disorder (para 8); the defence psychiatrist's three diagnoses, from interviews over several months (para 14); 'partial amnesia' (para 17).",
    S_JAN21 + ". Used for: the jury receiving the case at 4:35 pm on Thursday 20 January (para 2; the article is dated Friday 21 January); the three outcomes open to it (para 3); closing arguments (paras 6-7); the lead prosecutor agreeing that her husband forced sex on her but arguing she had other options (paras 8-9).",
    S_JAN22 + ". Used for: the verdict on Friday 21 January 1994, not guilty by reason of insanity (paras 1-2); the verdict as read by a court official, 'not guilty by reason of insanity' (para 2); bond denied and 45 days of evaluation at Central State Hospital, as Virginia law required (para 5); seven women and five men; seven hours of deliberation (para 9).",
    S_DN0123 + ". Used for: her plea of not guilty to malicious wounding, up to 20 years, and the lesser charge of unlawful wounding (para 7); more than seven hours (para 5); the first jury poll, about three hours in, 7-5 in favor of insanity, a juror said, with the minority voting to convict of unlawful wounding (para 9); one holdout when the question went to the judge (paras 16-17); the jury's question on the temporary-insanity instruction and the judge's reply that jurors must stay within the guidelines he set (paras 17-18).",
    S_DN0228 + ". Used for: the release on Monday 28 February 1994 (para 1); 'poses no threat to herself or others' (para 2); the conditions (paras 4, 6); the evaluation at Central State Hospital after 'the Jan. 21 verdict' (para 5); the prosecutor: she 'could remain under control of the court indefinitely' (para 8); the defence: 'no longer suffering from the conditions' (para 11).",
    S_STATUTE, S_TEST, S_HELP, S_RESEARCH,
    "Adult record research (every quotation re-checked against the raw text, re-fetched; newspaper reports of testimony, not transcripts).",
  ],
  notes: [
    "Contradictions: t1 'always insanity' vs defence-theory (C1); t2 'same evidence' vs scope-ruling (C4); t3 'everyone agreed about that morning' vs morning-accounts (C3, left unresolved); a1 'disagreed on everything' vs psychiatrists (C2); a2 'State's psychiatrist called her psychotic' vs state-psychiatrist (B4); a3 'the Commonwealth denied any assault' vs closing-1994 (C5); c1 'unanimous from the first vote' vs jury-record (B5/C8); c2 'walked free that day' vs hospital-order (B6); c3 'still a danger at release' vs release-order (B7); c4 'every report gives the same time' vs deliberation-reports (C7). Depth pass (W42-B, per-line sources in docs/DEPTH_PASS_BOBBITT.md): t5 'the Commonwealth gave up its case' vs no-bearing; a5 'neither doctor spoke to her memory' vs partial-amnesia; c6 'a plain innocent' vs verdict-words; a4 and c5 are plain statements; every contradiction carries a hint ladder.",
    "Not used: dossier C6 (owner default: omitted; defamation risk); B2 (it would quote the defendant; no owner approval); B1 and B3 (replaced by C1 and C4 per M7.10); the Commonwealth evaluators' reported conclusion about the assault (WaPo via RT, 19 Jan 1994, page C1, headline 'BOBBITT TRIAL NOW BATTLE OF DIAGNOSES') appears only in What really happened, as clinical testimony next to the acquittal (owner decision 2026-11-14), never in evidence or clues; the Seattle Times closing quote (page returned 404 this pass).",
  ],
  cass: {
    barks: 3,
    fetches: 2,
    fetchJokes: [
      "Cass brings back a folder from the previous year. It is not the one. She goes back to look again.",
      "Cass returns with a file from another shelf. It is not the one. She looks again.",
    ],
  },
  evidence: [
    { id: "acquittal-1993", icon: "document", name: "The November 1993 verdict", distractor: true,
      desc: "On Wednesday 10 November 1993 a jury of nine women and three men acquitted her husband of marital sexual assault after about four hours, at the end of a three-day trial. A juror: 'the proof just didn't exist for the majority of us' (AP via RT, 11 Nov 1993, paras 1, 2, 6). An acquittal means the Commonwealth did not prove the charge beyond reasonable doubt." },
    { id: "defence-theory", icon: "document", name: "What her lawyers said, 1993-1994",
      desc: "13 August 1993, after the preliminary hearing, her lawyer at the time said self-defence would 'certainly be one of our themes' (Cox via RT, 13 Aug 1993, para 23). 6 October 1993: her lawyer planned to argue she was 'temporarily insane', seized by an 'irresistible impulse' (AP via RT, 6 Oct 1993, paras 1-2). January 1994: at trial the defence argued temporary insanity and an 'irresistible impulse' (LA Times via RT, 11 Jan 1994, paras 4-7)." },
    { id: "scope-ruling", icon: "document", name: "What each jury was allowed to hear",
      desc: "The Washington Post, 13 January 1994: testimony about the couple's marriage 'was barred from his November trial', which 'focused solely on the five days leading up to the early hours of June 23'. At her trial, 16 defence witnesses testified before she did, and she testified about the marriage (WaPo via RT, 13 Jan 1994, paras 4, 7, 8)." },
    { id: "morning-accounts", icon: "person", name: "Two accounts of that morning",
      desc: "Her husband, the Commonwealth's first witness, denied that he forced sex that night (LA Times via RT, 11 Jan 1994, para 8). A detective testified that early on 23 June she told him her husband had 'forced himself on her' (AP via RT, 12 Jan 1994, para 15). Both accounts were given in testimony; the detective reported what she told him. In November 1993 a jury had acquitted him of marital sexual assault (AP via RT, 11 Nov 1993, para 1)." },
    { id: "psychiatrists", icon: "person", name: "The psychiatric evidence: where the two agreed",
      desc: "The defence psychiatrist testified to depression, post-traumatic stress disorder and panic disorder, and that the act was an irresistible impulse in a brief psychotic episode. The Commonwealth's psychiatrist disagreed on the impulse. The Washington Post: both doctors agreed she remained ill, troubled by depression and post-traumatic stress disorder (WaPo via RT, 19 Jan 1994, paras 4, 5, 8, 14, 15)." },
    { id: "state-psychiatrist", icon: "person", name: "The Commonwealth's psychiatrist",
      desc: "He was part of a three-doctor team from Central State Hospital that examined her for prosecutors (WaPo via RT, 19 Jan 1994, para 18). He testified that it was 'not an irresistible impulse, but an impulse that she did not resist', and that she had a choice (paras 6-7). He also said there was no evidence she was out of touch with reality or experiencing any delusions (para 19). This is one expert's testimony, as a newspaper reported it, not a finding of the court." },
    { id: "closing-1994", icon: "document", name: "The Commonwealth's closing argument",
      desc: "AP reported that, in closing, the lead prosecutor agreed that her husband forced sex on her but argued that she had other options: 'Two wrongs don't make a right. You can't take the law in your own hands' (AP via RT, 21 Jan 1994, paras 8-9). He had denied it on the stand (para 5). A closing argument is advocacy, not evidence or a verdict. Her husband had been acquitted of marital sexual assault on 10 November 1993 (AP via RT, 11 Nov 1993, para 1)." },
    { id: "jury-record", icon: "clock", name: "The jury's account, January 1994",
      desc: "The jury of seven women and five men got the case at 4:35 pm on 20 January (AP via RT, 21 Jan 1994, para 2) and deliberated more than seven hours (AP via Deseret News, 23 Jan 1994, para 5). A juror said the first vote, about three hours in, was 7-5 in favor of insanity, and the minority voted to convict of unlawful wounding (para 9). The jury sent the judge a question asking for clarification of the instruction on temporary insanity (para 18)." },
    { id: "hospital-order", icon: "key", name: "The order after the verdict",
      desc: "After the verdict on Friday 21 January 1994 the judge denied bond and ordered 45 days of psychiatric evaluation at Central State Hospital in Petersburg, as Virginia law required after an insanity verdict (LA Times via RT, 22 Jan 1994, para 5). She was sent there right after 'the Jan. 21 verdict' (AP via Deseret News, 28 Feb 1994, para 5)." },
    { id: "release-order", icon: "document", name: "The release order, 28 February 1994", locked: true,
      desc: "On Monday 28 February 1994 the judge agreed with a psychiatric report that she 'poses no threat to herself or others' (AP via Deseret News, 28 Feb 1994, paras 1-2). The defence said the doctors found she was 'no longer suffering from the conditions' that led to the act (para 11). Conditions: treatment with a private therapist, progress reports to the court, no leaving Virginia without approval, supervision by the local community service board (paras 4, 6). The prosecutor said she 'could remain under control of the court indefinitely' (para 8)." },
    { id: "deliberation-reports", icon: "clock", name: "How long the jury took: two reports",
      desc: "Los Angeles Times: the verdict came 'after seven hours of deliberation' (via RT, 22 Jan 1994, para 9). AP: 'Jurors deliberated more than seven hours' (via Deseret News, 23 Jan 1994, para 5). The two reports word the time differently, and neither gives the minutes." },
    { id: "no-bearing", icon: "document", name: "The prosecutor on her trial, November 1993",
      desc: "In its report of the verdict on 10 November 1993, AP wrote that the Commonwealth's Attorney said her husband's acquittal 'will have no bearing on' her trial, which he said he would prosecute (AP via RT, 11 Nov 1993, para 15). Her trial on the charge of malicious wounding opened on Monday 10 January 1994 (LA Times via RT, 11 Jan 1994, paras 1-2)." },
    { id: "partial-amnesia", icon: "person", name: "What the defence psychiatrist said about memory",
      desc: "The Washington Post reported that she says she cannot remember the act, and that the defence psychiatrist said 'partial amnesia' is not uncommon among people who have been through trauma (WaPo via RT, 19 Jan 1994, para 17). This is one doctor's testimony as a newspaper reported it, not a finding of the court." },
    { id: "verdict-words", icon: "document", name: "How the verdict was read out",
      desc: "The Los Angeles Times reported that when a court official read the verdict, it was 'not guilty by reason of insanity' (LA Times via RT, 22 Jan 1994, para 2). The verdict came on Friday 21 January 1994." },
    { id: "statute-unverified", icon: "document", name: "Why the charge was marital sexual assault (not confirmed for 1993)", distractor: true,
      desc: "AP reported that he was charged with marital sexual assault, 'not rape, because under Virginia law, the latter charge only applies to couples living apart' (AP via RT, 11 Nov 1993, para 23), and added a second condition: when the spouse is seriously injured (AP's paraphrase). That is a newspaper's one-sentence paraphrase of the law as it then stood. Not confirmed: the 1993 statute text was not found. He was acquitted of marital sexual assault on 10 November 1993." },
  ],
  witnesses: [
    {
      id: "trainee",
      name: NAMES.trainee,
      role: "Wrote the summary of the two trials (invented)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "t1", dramatization: true,
          source: S_AUG93 + ", para 23; " + S_OCT93 + ", paras 1-2; " + S_JAN11 + ", paras 4-7 (the claim is invented)",
          text: "Her defence was always insanity, from the first hearing in August to the verdict.",
          press: ["Her lawyers never changed course.", "It was an insanity case from day one."],
          contradictedBy: "defence-theory", wrong: "What did her lawyer say in August 1993, and what in October?",
          hints: { look: "'Always insanity' is a claim about what her side argued over time. Ask what her lawyer said at different dates.", kind: "Think about written records of what her lawyers said, dated across the months before the trial.", group: "It is a set of dated statements by her lawyers. It is not about the juries, the doctors or the verdict." },
          explain: "In August 1993 her lawyer at the time said self-defence would 'certainly be one of our themes'. By October the plan was an 'irresistible impulse', and at trial the defence argued temporary insanity. The theory moved. That is not unusual, but a review should record it accurately." },
        { id: "t2", dramatization: true,
          source: S_JAN13 + ", paras 4, 7, 8 (the claim is invented)",
          text: "Both juries heard the same evidence about the marriage, so their verdicts can be compared directly.",
          press: ["Same courthouse, same couple, same night.", "One jury believed him and the other believed her. Simple."],
          contradictedBy: "scope-ruling", wrong: "What was each jury allowed to hear about the marriage?",
          hints: { look: "'The same evidence' is a claim about what the two juries heard. Ask what was kept from one of them.", kind: "Think about a newspaper's account of what a court allowed, or barred, at each trial.", group: "It compares the evidence at the two trials. It is not about the verdicts or the doctors." },
          explain: "Testimony about the marriage was barred from his November trial, which focused on the five days before 23 June. Her January jury heard 16 defence witnesses and her own testimony about the marriage. The juries also answered different questions: in November, whether her husband was guilty of marital sexual assault; in January, whether she was guilty of malicious wounding, guilty of the lesser charge, or not guilty by reason of insanity. Their verdicts cannot simply be set against each other." },
        { id: "t3", dramatization: true,
          source: S_JAN11 + ", para 8; " + S_JAN12 + ", paras 15-16; " + S_NOV93 + ", para 1 (the claim is invented)",
          text: "And everyone who testified about that morning told the same story.",
          press: ["The record of that morning is settled.", "There is nothing left to weigh."],
          contradictedBy: "morning-accounts", wrong: "What did her husband say on the stand, and what did the detective say she told him?",
          hints: { look: "'Everyone told the same story' is a claim about all the testimony on one subject. Ask who gave which version.", kind: "Think about what two different people each said about that morning, and who reported it.", group: "It sets two people's testimony side by side. It is not about the verdict or the doctors." },
          explain: "The two accounts conflict. Her husband testified he did not force sex that night; a detective testified that she told him that morning her husband had forced himself on her. Neither verdict is a finding about which account is true: the November jury acquitted him of the charge, and the January verdict was about her state of mind. The record leaves this unresolved, and so does this review." },
        { id: "t4", dramatization: true,
          source: S_DN0123 + ", para 7; " + S_JAN21 + ", para 3",
          text: "The charge was malicious wounding, up to 20 years. The jury could also choose the lesser charge of unlawful wounding, up to five.",
          press: ["Or it could find her not guilty.", "The insanity defence was the third road."] },
        { id: "t5", dramatization: true,
          source: S_NOV93 + ", para 15; " + S_DN0228 + ", para 8 (the claim is invented)",
          text: "After her husband's November acquittal, the Commonwealth's Attorney said the verdict would shape how he handled her trial.",
          press: ["He said it would change things.", "Her husband's acquittal was a reason to rethink."],
          contradictedBy: "no-bearing", wrong: "What did the Commonwealth's Attorney say about the November verdict and her trial?",
          hints: { look: "'Would shape how he handled her trial' is a claim about what the prosecutor said after the November verdict. Ask what his words were.", kind: "Think about a newspaper report of what the prosecutor said, in its report of the verdict.", group: "It records the prosecutor's words in November 1993. It is not about the jury, the doctors or the hospital." },
          explain: "In its report of the verdict, AP wrote that the Commonwealth's Attorney said her husband's acquittal 'will have no bearing on' her trial, which he said he would prosecute. His office prosecuted both cases (Deseret News, 28 February 1994, para 8). Her trial opened on 10 January 1994. That is the prosecutor's statement as AP reported it, not a ruling of the court." },
      ],
    },
    {
      id: "analyst",
      name: NAMES.analyst,
      role: "Wrote up the expert evidence and the closings (invented)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "a1", dramatization: true,
          source: S_JAN19 + ", paras 1, 5, 6, 8, 14, 15 (the claim is invented)",
          text: "The two psychiatrists disagreed on everything. Nothing in their evidence overlapped.",
          press: ["One for the defence, one for the Commonwealth.", "A battle of diagnoses, start to finish."],
          contradictedBy: "psychiatrists", wrong: "Where did the two psychiatrists agree?",
          hints: { look: "'Nothing overlapped' is a claim about the doctors' evidence taken together. Ask what both of them said.", kind: "Think about a newspaper's summary of the medical testimony from both sides.", group: "It covers the doctors on both sides at once. A record of just one of them will not do." },
          explain: "They disagreed on the legal question, whether the act was an irresistible impulse. But both agreed that she was troubled by depression and post-traumatic stress disorder. The reports describe a narrower dispute than 'everything': not whether she was ill, but whether she could resist the impulse." },
        { id: "a2", dramatization: true,
          source: S_JAN19 + ", paras 6-7, 19 (the claim is invented)",
          text: "Even the Commonwealth's own psychiatrist testified that she was psychotic that night.",
          press: ["He came from the state hospital.", "That is what sank the prosecution."],
          contradictedBy: "state-psychiatrist", wrong: "What did the Commonwealth's psychiatrist actually say about the impulse?",
          hints: { look: "'Even the Commonwealth's own doctor said she was psychotic' is a claim about one person's testimony. Ask what he actually said.", kind: "Think about a record of one expert's own words, as the newspaper reported them.", group: "It is about a single witness called by the Commonwealth, not about the doctors as a pair." },
          explain: "He testified the opposite: 'not an irresistible impulse, but an impulse that she did not resist', and he said there was no evidence she was out of touch with reality or experiencing any delusions. It was the defence psychiatrist who described a brief psychotic episode. Each is testimony, attributed to the expert who gave it." },
        { id: "a3", dramatization: true,
          source: S_JAN21 + ", paras 8-9; " + S_NOV93 + ", para 1 (the claim is invented)",
          text: "In January the Commonwealth argued that no assault took place that night.",
          press: ["They stood by the November verdict.", "Their case was that she made it up."],
          contradictedBy: "closing-1994", wrong: "What did the lead prosecutor say in closing, as AP reported it?",
          hints: { look: "'No assault took place' is a claim about the Commonwealth's position in January. Ask what its lawyer said at the end of the trial.", kind: "Think about a report of a lawyer's final speech to the jury.", group: "It is advocacy, not evidence. Look for a record of what was argued, not what was found." },
          explain: "AP reported the opposite: in closing the lead prosecutor agreed that her husband forced sex on her, and argued that she had other options: 'Two wrongs don't make a right.' Keep both facts side by side and exactly as they are: that was the prosecution's argument at her trial, not a verdict or a finding, and her husband had been acquitted of marital sexual assault in November 1993." },
        { id: "a4", dramatization: true,
          source: S_JAN19 + ", paras 8, 14 (wording dramatized)",
          text: "As reported, the defence psychiatrist diagnosed three conditions, based on interviews over several months: depression, post-traumatic stress disorder and a panic disorder.",
          press: ["That was the defence psychiatrist's evidence, as the Washington Post reported it.", "Both doctors agreed on depression and post-traumatic stress disorder."] },
        { id: "a5", dramatization: true,
          source: S_JAN19 + ", paras 17, 19 (the claim is invented)",
          text: "Neither doctor said anything about her memory of the act.",
          press: ["It never came up in the medical evidence.", "There is no word on it in the file."],
          contradictedBy: "partial-amnesia", wrong: "What did the defence psychiatrist say about her memory?",
          hints: { look: "'Nothing about her memory' is a claim about what the doctors said. Ask whether either of them spoke to it.", kind: "Think about a newspaper's report of one expert's evidence on a single point.", group: "It is a report of expert testimony. It is not about the verdict, the hospital or the lawyers' arguments." },
          explain: "The Washington Post reported that she says she cannot remember the act, and that the defence psychiatrist said 'partial amnesia' is not uncommon among people who have been through trauma. Keep it as one doctor's testimony: the Commonwealth's psychiatrist testified that there was 'no evidence she was out of touch with reality or experiencing any delusions'. Whether the jury accepted the explanation is not in the sources used." },
      ],
    },
    {
      id: "clerk",
      name: NAMES.clerk,
      role: "Keeps the file on the verdict and what followed (invented)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "c1", dramatization: true,
          source: S_DN0123 + ", paras 5, 9, 16-18 (the claim is invented)",
          text: "The jury was unanimous from its first vote. It never hesitated.",
          press: ["Twelve people, one view.", "Quick and clear."],
          contradictedBy: "jury-record", wrong: "How did the jury's first vote go, and did it ask the judge anything?",
          hints: { look: "'Unanimous from its first vote' is a claim about the jury room. Ask what the jurors themselves said about that vote.", kind: "Think about a record of the hours the jury spent deliberating, and what happened in them.", group: "It is a record about the January jury, with times and counts. It is not about the November jury." },
          explain: "A juror said the first vote, about three hours in, was 7-5 in favor of insanity, with the minority for unlawful wounding. The jury asked the judge to clarify the instruction on temporary insanity, and a juror said one holdout remained when the question was sent. It deliberated more than seven hours." },
        { id: "c2", dramatization: true,
          source: S_JAN22 + ", para 5; " + S_DN0228 + ", para 5 (the claim is invented)",
          text: "Not guilty by reason of insanity meant she walked out of court free that day.",
          press: ["The verdict was read, and that was the end of it.", "No conditions, no follow-up."],
          contradictedBy: "hospital-order", wrong: "What did the judge order straight after the verdict?",
          hints: { look: "'Walked out of court free that day' is a claim about the hours after the verdict. Ask what the judge ordered.", kind: "Think about a record of a judge's order.", group: "It is dated the day of the verdict. It is not about the later release." },
          explain: "An insanity verdict did not mean release. The judge denied bond and ordered 45 days of psychiatric evaluation at Central State Hospital, as Virginia law required. She went there directly after the verdict." },
        { id: "c3", dramatization: true,
          source: S_DN0228 + ", paras 1-2, 4, 6, 8, 11 (the claim is invented)",
          text: "When she was released, the doctors reported that she was still ill and still a danger.",
          press: ["The court let her go anyway.", "Nobody watched over her after that."],
          contradictedBy: "release-order", wrong: "What did the report say when the judge ordered her release? If that record is not in your list, Cass may be able to find it with Fetch.",
          hints: { look: "'Still ill and still a danger' is a claim about what a report said at the end of the evaluation. Ask what the judge agreed with.", kind: "Think about a record from the end of the hospital stay. It may not be in your list yet; Cass's Fetch can find it.", group: "It is dated about five weeks after the verdict. It is not about the trial itself." },
          explain: "The report the judge agreed with said she 'poses no threat to herself or others', and the defence said the doctors found she was no longer suffering from the conditions that led to the act. She was released with conditions: treatment, progress reports, no leaving Virginia without approval, and supervision by the community service board. The prosecutor said she could remain under the court's control indefinitely." },
        { id: "c4", dramatization: true,
          source: S_JAN22 + ", para 9; " + S_DN0123 + ", para 5 (the claim is invented)",
          text: "Every report gives the same deliberation time: exactly seven hours.",
          press: ["It is in every summary.", "No need to check the papers."],
          contradictedBy: "deliberation-reports", wrong: "What did the reports written at the time say?",
          hints: { look: "'Every report gives the same time' is a claim about how the papers worded one fact. Compare two of them.", kind: "Think about two newspaper reports of the same thing, side by side.", group: "It is a record of time and wording about the jury. It is not about what the jury decided." },
          explain: "The reports word it differently: 'after seven hours of deliberation' (Los Angeles Times) and 'more than seven hours' (AP). Neither gives the minutes. Small details like this teach the habit that matters: say where sources word a fact differently, and attribute each." },
        { id: "c5", dramatization: true,
          source: S_DN0123 + ", paras 17-18 (a juror's account as AP reported it; wording dramatized)",
          text: "A juror told AP that when the jury asked the judge to clarify the instruction on temporary insanity, the judge replied that jurors must stay within the guidelines he set.",
          press: ["A juror said that after the reply, 'We had our vote.'", "The question was about the instruction on temporary insanity."] },
        { id: "c6", dramatization: true,
          source: S_JAN22 + ", paras 2, 5 (the claim is invented)",
          text: "The verdict read out in court was a plain 'innocent'.",
          press: ["Innocent is innocent.", "That is how it went into the file."],
          contradictedBy: "verdict-words", wrong: "What words did the court official actually read out?",
          hints: { look: "'A plain innocent' is a claim about the exact words of the verdict. Ask what the court official read out.", kind: "Think about a newspaper's report of the moment in court when the jury's decision was announced.", group: "It is a report from the courtroom on the day of the verdict. It is not about the hospital, the jury room or the later release." },
          explain: "The Los Angeles Times reported that the court official read the verdict as 'not guilty by reason of insanity'. That is a verdict about her state of mind at the time. It is not a finding of innocence about what happened, and the same report says (para 5) that the verdict did not mean she could go free." },
      ],
    },
  ],
  verdictOptions: [
    { id: "ngri-record", label: "Not guilty by reason of insanity; both trials recorded accurately", result: "win",
      text: "You record both verdicts for what they are. On 10 November 1993 a jury acquitted her husband of marital sexual assault. On 21 January 1994 a jury found her not guilty by reason of insanity, after a split first vote (a juror said 7-5) and a question about the instruction. She was sent for evaluation and released on 28 February 1994 under court conditions. Neither verdict is a finding about what happened that night, and your review does not make one. This is the real outcome." },
    { id: "ngri-only", label: "Not guilty by reason of insanity, and nothing more", result: "partial",
      text: "The verdict is right, but the review stops there. It leaves out the November acquittal, the different questions the two juries answered, the hospital order and the conditional release. A reader would not understand what the verdict did and did not decide." },
    { id: "proves-assault", label: "The January verdict proves the assault happened", result: "lose",
      text: "Overreach. The January jury decided her own charge, and whether she was not guilty by reason of insanity, not whether her husband committed a crime. He was tried for marital sexual assault and acquitted on 10 November 1993. Jurors' remarks and a prosecutor's closing argument are not convictions." },
    { id: "proves-nothing", label: "The November acquittal proves nothing happened", result: "lose",
      text: "Overreach the other way. The November acquittal of her husband means the Commonwealth did not prove the charge beyond reasonable doubt; it is not a finding that nothing happened. The record holds conflicting accounts given in testimony, and it leaves them unresolved." },
  ],
  epilogue: [
    "On 21 January 1994 the real jury found the defendant not guilty by reason of insanity. She was evaluated at Central State Hospital and released on 28 February 1994 under court conditions.",
    "Her husband had been tried for marital sexual assault of her and acquitted on 10 November 1993.",
    "No one died in this case. The record leaves what happened that night contested, and so does this game.",
  ],
  history: {
    framing: "Archived case: Prince William County, 1993-1994. Not a murder. Jeri reviews the real record of two trials in a reconstruction; every official appears only by title.",
    realVerdict: "ngri-record",
    headline: "Not guilty by reason of insanity - 21 January 1994; released under court conditions, 28 February 1994",
    outcome: "A Prince William County jury found Lorena Bobbitt not guilty of malicious wounding by reason of insanity. After a hospital evaluation she was released on 28 February 1994 under court conditions. Her husband, John Wayne Bobbitt, had been tried for marital sexual assault of her and acquitted on 10 November 1993.",
    whatHappened: [
      "This case is not a murder; no one died. On 23 June 1993, in Manassas, Virginia, Lorena Bobbitt cut off her husband's penis, and was charged with malicious wounding. She alleged that he had raped her that night; he denied it (Cox via RT, 13 Aug 1993, para 6; LA Times via RT, 22 Jan 1994, para 1).",
      "Her husband, John Wayne Bobbitt, was tried in the same courthouse for marital sexual assault of her. On Wednesday 10 November 1993, after a three-day trial, a jury of nine women and three men acquitted him after about four hours. A juror said 'the proof just didn't exist for the majority of us' (AP via RT, 11 Nov 1993, paras 1, 2, 6).",
      "Her own trial opened on Monday 10 January 1994. Her husband testified first for the Commonwealth and denied forcing her. A detective testified that she told him that morning her husband had forced himself on her. On 12 January, after 16 defence witnesses, she testified about the marriage, which the November jury had not been allowed to hear (LA Times via RT, 11 Jan 1994, paras 1, 8; AP via RT, 12 Jan 1994, para 15; WaPo via RT, 13 Jan 1994, paras 2, 4, 7, 8). These accounts conflict, and this file does not resolve them.",
      "The defence argued temporary insanity, an irresistible impulse. Both psychiatrists agreed she had depression and post-traumatic stress disorder. The defence psychiatrist testified that the act was beyond her control, in a brief psychotic episode; the Commonwealth's psychiatrist testified that it was 'not an irresistible impulse, but an impulse that she did not resist' (WaPo via RT, 19 Jan 1994, paras 4-8, 15). In 1952 the Supreme Court of Virginia stated the irresistible-impulse test: it applies where the accused knows the act is wrong 'but his mind has become so impaired by disease that he is totally deprived of the mental power to control or restrain his act' (Thompson v. Commonwealth, 193 Va. 704, 1952). That is the 1952 law, not the instruction given to the January 1994 jury, which is not in the sources used.",
      "In its report of the psychiatric testimony of 18 January 1994, the Washington Post wrote that \"the doctors concluded that she had been raped by her husband June 23\" (The Washington Post via The Roanoke Times, 19 January 1994, page C1, headline 'BOBBITT TRIAL NOW BATTLE OF DIAGNOSES'). The report does not say which doctors gave that opinion or whether the State's psychiatrist was among them. That is a clinical opinion given in testimony and reported by a newspaper, not a finding of any court. Her husband was acquitted of marital sexual assault on 10 November 1993 and denied the allegation at both trials (AP via RT, 11 Nov 1993, para 1; AP via RT, 12 Jan 1994, para 8).",
      "In closing, AP reported, the lead prosecutor agreed that her husband forced sex on her but argued she had other options. That was an argument, not a finding; her husband had denied it on the stand (AP via RT, 21 Jan 1994, paras 5, 8-9).",
      "The jury of seven women and five men got the case on 20 January. A juror said its first vote was 7-5 for insanity; it asked for clarification of the instruction on temporary insanity; after more than seven hours, on Friday 21 January 1994, it found her not guilty by reason of insanity (AP via Deseret News, 23 Jan 1994, paras 5, 9, 18; LA Times via RT, 22 Jan 1994, paras 1-2, 9).",
      "The judge ordered 45 days of evaluation at Central State Hospital, as Virginia law required. On 28 February 1994 he agreed with a report that she 'poses no threat to herself or others' and released her on conditions: treatment, progress reports, no leaving Virginia without approval, and supervision by the local community service board (LA Times via RT, 22 Jan 1994, para 5; AP via Deseret News, 28 Feb 1994, paras 1-2, 4-6, 8).",
      "Two juries, two different questions. The November acquittal means the Commonwealth did not prove the assault beyond reasonable doubt; it is not a finding that nothing happened. The January verdict means the jury found her not guilty by reason of insanity; it is not a conviction of anyone, and it is not a finding about what happened that night. This game states neither as fact.",
      INVENTED_NOTE,
    ],
    sources: [S_AUG93, S_OCT93, S_NOV93, S_JAN11, S_JAN12, S_JAN13, S_JAN19, S_JAN21, S_JAN22, S_DN0123, S_DN0228, S_STATUTE, S_TEST, S_HELP],
    // Comic recap: no real-person bubbles (Jeri only); the two parties only as silhouettes; no scene, no injury.
    comic: [
      { caption: "Prince William County, Virginia, June 1993. No one died. A woman is charged with malicious wounding of her husband. She alleges he assaulted her that night; he denies it.", art: "silhouette",
        bubble: { speaker: "Jeri", text: "Two people, two accounts. We keep both attributed." } },
      { caption: "November 1993. Her husband is tried for marital sexual assault and acquitted. The proof, a juror said, was not there.", art: "evidence:acquittal-1993" },
      { caption: "January 1994. Her jury hears about the whole marriage, which the November jury did not.", art: "evidence:scope-ruling" },
      { caption: "Both psychiatrists agreed she had depression and post-traumatic stress disorder. They differed on whether she could resist the impulse.", art: "evidence:psychiatrists" },
      { caption: "A split first vote, a question to the judge, more than seven hours. Not guilty by reason of insanity.", art: "evidence:jury-record" },
      { caption: "Straight to a state hospital for evaluation. Released on 28 February 1994, under court conditions.", art: "evidence:hospital-order" },
      { caption: "Two verdicts. Neither one decides what happened that night.", art: "jeri",
        bubble: { speaker: "Jeri", text: "His acquittal isn't a finding that nothing happened. An insanity verdict isn't a conviction of anyone else." } },
    ],
  },
  // [endcard] In place of a remembrance card (owner decision, docs/ROADMAP.md; wording from M7.9). Numbers checked 2026-11-14.
  endCard: {
    kind: "help",
    title: "Help is available",
    text: "This case involved allegations of domestic abuse. If you or someone you know is affected, confidential help is available.",
    lines: [
      { label: "United States", text: "National Domestic Violence Hotline: call 1-800-799-SAFE (7233)", href: "tel:+18007997233", aria: "Call the National Domestic Violence Hotline, 1-800-799-7233" },
      { label: "United States, by text", text: "Text START to 88788", href: "sms:88788?&body=START", aria: "Text START to 88788 to reach the National Domestic Violence Hotline" },
      { label: "Online chat and information", text: "thehotline.org", href: "https://www.thehotline.org/", aria: "Open thehotline.org in a new tab" },
      { label: "In immediate danger in the US", text: "Call 911", href: "tel:911", aria: "Call 911, the emergency number" },
      { label: "Other countries", text: "Contact your local emergency number if in danger, or find a national helpline at https://nomoredirectory.org/", href: "https://nomoredirectory.org/" },
    ],
  },
};
