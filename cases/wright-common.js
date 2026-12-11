// SHARED DATA (DRAFT) for the three role files of State of Texas v. Wright, Harris County, 2004 (resentencing 2010):
//   cases/wright-prosecutor.js   (id "wright-2004-prosecution", roleLabel "Prosecutor")
//   cases/wright-defence.js      (id "wright-2010-review",      roleLabel "Defence review")
//   cases/wright-investigator.js (id "wright-2003-file",        roleLabel "Investigator")
// All three share roleGroup "wright-2004" (read by the role chooser), the facts, the evidence texts and the art keys.
// Not a case file itself: cases/index.js registers only the three role files.
// Research: docs/CASES_RESEARCH_MODERN.md section M5 (Historian, 2026-11-13; researched, NOT verified).
// OWNER DECISIONS (2026-11-13): title "The Self-Defence Question" (subtitle Harris County, 2004); the media nickname for
// the case is never used anywhere. Gameplay uses GENERIC TITLES for public officials (Historian fix A: no altered
// near-homophone names); their mistaken claims are invented teaching devices (INVENTED_NOTE, shown on every role);
// real names appear only in What really happened, with a note. Private people (the
// children, friends, the defendant's mother, Jeff Wright's former partner) are fictionalised and never named.
// OWNER DECISION 2026-11-15 (docs/BOARD_LOG.md) relaxed EXACTLY THREE items, ADULT RECORD AT FULL DETAIL LEVEL ONLY
// (cases/wright-adult.js: CAUSE_LINE, CLAIM_RAPE, STATE_THEORY): (M1) the court's one-line cause of death; (A5) one attributed sentence
// in the court's words, her claim that her husband raped her and threatened her with a knife; (A18) one attributed sentence, the State's
// seduction theory in the court's words. Everything else below STANDS, and nothing of the three appears in this file, at Summary or Record,
// or in gameplay text.
// SENSITIVITY (binding, owner + docs/CASES_RESEARCH_MODERN.md section 3): no wound counts and no injury description
// beyond "injuries to his hands" (apart from the one M1 line above); no scene, no bedroom, no staging of the bed (it is an exhibit tag, text only); no knife
// art; the abuse is NEVER stated as fact or as invented: always attributed ("she testified", "her mother testified",
// "a former partner testified"); the defendant is "the defendant" in gameplay, shown only as a dark silhouette (art
// "silhouette"), and never speaks: her testimony is summarized by others. Jeff Wright gets a remembrance card (no image,
// art "bg", nothing about how he died). No acquittal ending anywhere: she was convicted of murder and the conviction
// stood; only the punishment was retried. Cass stays sober.

export const ROLE_GROUP = "wright-2004";
export const ROLE_GROUP_SUBTITLE = "State of Texas v. Wright (Harris County, 2004)";
export const TITLE = "The Self-Defence Question";

// Gameplay names: GENERIC TITLES ONLY (Historian fix A, 2026-11-13: near-homophone altered names were a defamation
// risk for living people, since some of them are scripted with invented errors). No real or altered name of an
// official appears in gameplay; real names appear only in What really happened and the sources.
export const NAMES = {
  prosecutor: "The lead prosecutor",
  coProsecutor: "the second prosecutor",
  defence: "The defence lawyer",
  detective: "The detective",
  trialJudge: "The trial judge",
  judge2010: "the resentencing judge",
  prosecutor2010: "The 2010 prosecutor",
  habeasCounsel: "The State's habeas lawyer",
  recordsOfficer: "The records officer",
};
// Shown on every role (intro line + card): the mistaken claims are teaching devices.
export const INVENTED_NOTE = "The people in this reconstruction are generic roles, not portraits. Every mistaken claim they make is an invented teaching device for the player to correct; none is something a real prosecutor, lawyer, detective or judge in this case said.";
export const INVENTED_CARD = { kind: "witness", name: "About these witnesses", note: INVENTED_NOTE };
export const NAMES_NOTE = "In gameplay every official is a generic role (the lead prosecutor, the defence lawyer, the detective, the 2010 prosecutor, the trial judge, the resentencing judge), and their mistaken claims are invented teaching devices, not things the real people said. The children, the defendant's mother and Jeff Wright's former partner are fictionalised and not named. Real names of officials appear only here and in the sources. Officials whose generic roles are scripted with invented errors are not named here.";

export const S_WIKI = "Susan Wright (murderer), Wikipedia (secondary; used only for the outline and dates, checked against the court records below) - https://en.wikipedia.org/wiki/Susan_Wright_(murderer); trial 24 February 2004, verdict 3 March 2004 after more than five hours, sentence 4 March 2004 (citing Houston Chronicle and AP)";
export const S_CHRON = "Oxygen.com, '\"Courtroom Theater\" Helps Texas Prosecutor Convict...' (secondary): the defence lawyer went to the DA's office on the evening of 18 January 2003; deputies went to the home that night; identified by fingerprint analysis; charged 23 January 2003 and surrendered the next day; about five hours of deliberation - https://www.oxygen.com/prosecuting-evil-with-kelly-siegler/crime-news/trial-blue-eyed-butcher-susan-jeff-wright-murder-texas";
export const S_APPEAL = "Wright v. State, 178 S.W.3d 905 (Tex. App. Houston [14th Dist.] 2005), No. 14-04-00244-CR, opinion of 17 November 2005 affirming the murder conviction (263rd District Court, Harris County; the bed demonstration upheld; 'the crux of the case is when he was restrained and how he came to be stabbed') - https://www.hallapproved.com/tx/cases/appeals/2005/1633619";
export const S_OXYGEN = "Oxygen.com article on the 2004 trial and the bed demonstration (secondary)";
export const S_ABC13 = "ABC13 Houston (KTRK) archive reports 6428748, 7744959 and 7746418, and later post 9184616 (secondary; trial, resentencing including her mother's testimony about bruises at the 2010 hearing (7746418) and reporting that credited the former partner's account with winning the new hearing (7744959), and parole)";
export const S_CBS = "CBS News, 48 Hours, 'Right or Wrong', 2004 (secondary; trial coverage)";
export const S_GMA = "ABC News, Good Morning America, 2004 (secondary; trial coverage)";
export const S_CCA = "Ex parte Wright, No. AP-76,245 (Tex. Crim. App. 28 October 2009), a short per curiam order: relief granted for 'ineffective assistance during the punishment phase'; new punishment hearing ordered. The reasons (prior-abuse evidence, including Jeff Wright's former partner, not investigated or presented) come from reporting, not from the order - https://www.hallapproved.com/tx/cases/criminal/2009/2941404";
export const S_ABC2010 = "ABC11 / ABC7 archive reports, November 2010 resentencing (secondary; reporting differs on what the State asked; the defence argued for probation; reporting says sudden passion was not found; 20 years); about ten hours of deliberation; two assistant district attorneys for the State, two defence counsel - https://abc7.com/archive/7760589/";
export const S_STATUTE = "Texas Penal Code section 19.02(d), sudden passion at the punishment stage (proved by the defendant by a preponderance of the evidence; the offence then becomes a felony of the second degree) - https://statutes.capitol.texas.gov/Docs/PE/htm/PE.19.htm";
export const S_FOX = "ABC13 Houston, 30 December 2020 (released that morning from the Lane Murray Unit; parole granted July 2020; denied twice before) - https://abc13.com/9184616/; exact dates (denied 12 June 2014 and 24 July 2017, approved 2 July 2020) from Wikipedia citing TDCJ records";
export const S_RESEARCH = "Each claim above gives its source and page.";

export const SOURCES = [
  S_APPEAL + ". Used for: the 25-year sentence, the State's theory that he was restrained before the fatal acts, the defence of self-defence, her testimony as summarized in the opinion, the medical evidence of restraint and the injuries to his hands, which the medical examiner said were consistent with defensive injuries, the bed demonstration (the couple's bed brought into court; the detective questioned with a co-prosecutor playing the husband; the defence objections; allowed once the State laid a basis in the evidence for it; the judge told the jury the tie positions shown were not exact and noted there was no evidence of a second tie) and its affirmance.",
  S_CCA + ". Used for: the 2009 order granting relief for ineffective assistance during the punishment phase only. The prior-abuse reasons, including a former partner's account, are attributed to reporting (Wikipedia; ABC13 archive 7744959).",
  S_STATUTE + ". Used for: what sudden passion means, who must prove it and to what standard, and what it changes.",
  S_WIKI, S_CHRON, S_OXYGEN, S_ABC13, S_CBS, S_GMA, S_ABC2010, S_FOX, S_RESEARCH,
  "Adult record research (every quotation re-checked against the raw text of Ex parte Wright, AP-76,245, and Wright v. State, 178 S.W.3d 905, re-fetched from search.txcourts.gov; the habeas memorandum, No. 937134-A, is her appeal lawyer's filing and is cited only as her lawyers' argument).",
];

// Short, plain topics shown under the title on the menu (derived from the warnings below; never more detail than they give).
export const CONTENT_TOPICS = ["Killing of a spouse", "Alleged domestic violence", "Sexual assault allegation"];
export const CONTENT_WARNINGS = [
  "The death of a husband at the hands of his wife. Her testimony, given in words only, describes a stabbing and that he was tied to the bed; a child was in the house. No images, no injury detail, no wound counts.",
  "The trial included a courtroom re-enactment on the couple's bed; it is described in words, never shown.",
  "Allegations of domestic violence, always given as what a witness testified, never as established fact.",
  "An allegation of sexual assault is part of the record. It is mentioned, not shown or described.",
  "Two young children lived in the household. They are never named or shown.",
  {
    summary: "The Case file's Adult record (shown only if you choose it) quotes the courts' own words: the verdict, a courtroom re-enactment as a legal question, the medical examiner's evidence about injuries to his hands, and the 2009 order that sent back only the punishment. It gives no wound counts, no description of injuries, no cause-of-death sentence and no scene; abuse is given only as what a lawyer or witness said.",
    record: "The Case file's Adult record (shown only if you choose it) quotes the courts' own words: the verdict, a courtroom re-enactment as a legal question, the medical examiner's evidence about injuries to his hands, and the 2009 order that sent back only the punishment. It gives no wound counts, no description of injuries, no cause-of-death sentence and no scene; abuse is given only as what a lawyer or witness said.",
    full: "The Case file's Adult record (shown only if you choose it) quotes the courts' own words: the verdict, a courtroom re-enactment as a legal question, the medical examiner's evidence about injuries to his hands, and the 2009 order that sent back only the punishment. At this Full level it also includes three single sentences from the appeal court's opinion: the court's one-line cause of death, one sentence recording her claim that her husband raped her and threatened her with a knife, and one sentence recording the State's theory that she seduced him. It still gives no wound counts, no description of injuries and no scene; abuse is given only as what a lawyer or witness said.",
  },
  "Recommended for players 18 and over.",
];

// Shared evidence texts (each role uses a subset; `locked` / `distractor` are set per role file).
export const EV = {
  "her-testimony": { id: "her-testimony", icon: "person", name: "Her testimony (summary)",
    desc: "The defendant testified in her own defence. As summarized in the appeal record: she described years of abuse, said he came home agitated with 'red, glassy eyes' (her lawyers' opening said he had taken cocaine), and described a struggle; she testified that she stabbed him, stopped when her son knocked, tied his arm to the bed while she put the boy to bed, and then returned and continued. The appeals court put the question this way: 'the crux of the case is when he was restrained and how he came to be stabbed' (178 S.W.3d 905)." },
  "me-findings": { id: "me-findings", icon: "document", name: "Medical examiner's findings (report)",
    desc: "A written report, no images. The medical examiner's evidence supported the State's account that he had been restrained. The appeal court's opinion records that the medical examiner testified to injuries to his hands consistent with defensive injuries. That is the defence's point: it argued such injuries could not have happened if his hands were tightly tied. The court answered that such conflicts go to the weight of the evidence, not its admissibility (178 S.W.3d 905)." },
  "bed-exhibit": { id: "bed-exhibit", icon: "object", name: "Exhibit: the couple's bed",
    desc: "Exhibit tag only. At the State's request the couple's bed was brought into the courtroom. The lead prosecutor questioned the detective on it while her co-prosecutor played the part of the husband, to illustrate the State's account. The defence objected (178 S.W.3d 905; secondary coverage)." },
  "demo-ruling": { id: "demo-ruling", icon: "document", name: "The trial judge's ruling on the demonstration",
    desc: "The trial judge overruled the defence objections and allowed the demonstration once the State laid a basis in the evidence for it. The judge told the jury the tie positions shown were not exact, and noted there was no evidence of a second tie (178 S.W.3d 905)." },
  "appeal-2005": { id: "appeal-2005", icon: "document", name: "The 2005 appeal",
    desc: "The Fourteenth Court of Appeals in Houston affirmed the murder conviction. It held that the trial judge had not erred in allowing the bed demonstration (Wright v. State, 178 S.W.3d 905 (Tex. App. Houston [14th Dist.] 2005))." },
  "insurance-record": { id: "insurance-record", icon: "document", name: "Life insurance record",
    desc: "A life insurance policy of $200,000 on Jeff Wright. The State argued it was a motive. A policy can show a possible reason; it cannot show what happened that night (178 S.W.3d 905; secondary coverage)." },
  "lawyer-tip": { id: "lawyer-tip", icon: "document", name: "Note of the lawyer's call, 18 January 2003",
    desc: "On 18 January 2003 the defendant's lawyer told the District Attorney's office where a body could be found. Officers went to the family home and found Jeff Wright there (Houston Chronicle, January 2003; secondary)." },
  "fingerprint-id": { id: "fingerprint-id", icon: "document", name: "Identification report",
    desc: "He was identified by fingerprints (Houston Chronicle, January 2003; Oxygen.com; secondary). A written report; nothing is shown." },
  "surrender": { id: "surrender", icon: "person", name: "The murder charge and her surrender",
    desc: "Charged with murder, the defendant surrendered to the authorities on 24 January 2003, eleven days after Jeff Wright died on 13 January (Houston Chronicle, January 2003; secondary)." },
  "mother-testimony": { id: "mother-testimony", icon: "person", name: "Her mother's testimony",
    desc: "The defendant's mother testified that she had seen bruises on her daughter. It is what a witness said; it was not proved or disproved as a fact by the verdict. Sources differ on which hearing and which year, so none is given (ABC13 archive 7746418; Wikipedia; secondary)." },
  "fiancee-testimony": { id: "fiancee-testimony", icon: "person", name: "A former partner's account",
    desc: "Jeff Wright's former partner was not called at the 2004 trial. At later hearings (reporting differs on the dates) she testified about her own relationship with him, describing abuse. The court's order is a short per curiam grant for ineffective assistance during the punishment phase; reporting credited her account with winning the new hearing (Wikipedia; ABC13 archive 7744959)." },
  "cca-2009": { id: "cca-2009", icon: "document", name: "Ex parte Wright, 28 October 2009",
    desc: "A short per curiam order of the Texas Court of Criminal Appeals granted relief for \"ineffective assistance during the punishment phase\". Relief was on punishment only: the murder conviction stood, and a new punishment hearing was ordered (Ex parte Wright, AP-76,245). Reporting attributed the ruling to available prior-abuse evidence that trial counsel had not investigated or presented (Wikipedia; ABC13 archive 7744959)." },
  "sudden-passion-law": { id: "sudden-passion-law", icon: "document", name: "Texas Penal Code 19.02(d): sudden passion",
    desc: "At the punishment stage the defendant may raise whether she caused the death under the immediate influence of sudden passion arising from an adequate cause. She must prove it by a preponderance of the evidence. If the jury finds it, murder becomes a felony of the second degree, with a much lower maximum sentence (Tex. Penal Code 19.02(d))." },
  // W42-A depth pass: text records from the appeal opinion's account of the trial transcript, and three passages of her lawyers'
  // application. Each answers exactly one claim in one role (see docs/DEPTH_PASS_WRIGHT.md). Text only; nothing is shown.
  "stand-in-size": { id: "stand-in-size", icon: "document", name: "Record: the stand-in's build",
    desc: "A text record from the appeal opinion's account of the trial transcript, before the demonstration began. The lead prosecutor 'established that a prosecutor from [the lead prosecutor's] office, [the second prosecutor], was approximately the same height and weight as Jeff Wright' (178 S.W.3d 905, page 913). Text record only; nothing is shown." },
  "defence-part": { id: "defence-part", icon: "document", name: "Record: the defence's part in the demonstration",
    desc: "A text record from the appeal opinion's account of the trial transcript. '[a]t defense counsel's request' the two prosecutors 'demonstrated [the stand-in's] limited ability to move', and 'defense counsel was permitted to cross-examine [the detective] concerning the demonstration'. When the State then sought to portray the 'hypothetical facts' of her self-defence claim, 'the trial court sustained several objections' to its questions (178 S.W.3d 905, page 915). Text record only; nothing is shown." },
  "detective-voir-dire": { id: "detective-voir-dire", icon: "document", name: "Record: the detective questioned by the defence",
    desc: "A text record from the appeal opinion's account of the trial transcript. Before the demonstration began, 'defense counsel took [the detective] on voir dire', and '[the detective] admitted that he was not present on the night of the alleged incident' (178 S.W.3d 905, page 913). Text record only; nothing is shown." },
  "first-officers": { id: "first-officers", icon: "document", name: "Record: the first officers' report",
    desc: "A text record from the appeal opinion's account of the facts. It says that 'On Saturday, January 18, 2003, officers from the Harris County Precinct 4 Constable's Office investigated a report of a dead body' at the Wright home (178 S.W.3d 905, page 911). Text record only; nothing is shown." },
  "admitted-record": { id: "admitted-record", icon: "document", name: "Record: how the items were admitted",
    desc: "A text record from the appeal opinion's account of the trial transcript. After the trial court overruled the defence's renewed objections to the demonstration, the bed frame, mattress and box springs 'were then admitted into evidence without objection for the State's proposed demonstration' (178 S.W.3d 905, page 913). Text record only; nothing is shown." },
  "demo-record": { id: "demo-record", icon: "document", name: "Record: how the demonstration is kept",
    desc: "A text record from the appeal opinion. The court wrote that the demonstration 'is captured in detail in over twenty pages of ... trial testimony'. A DVD of television coverage had been attached to her motion for a hearing and new trial; the court wrote that 'She never requested that the trial court admit it into evidence' and that it was 'unwilling to rely on it when we have an acceptable alternative' (178 S.W.3d 905, page 917). Text record only; nothing is shown." },
  "expert-note": { id: "expert-note", icon: "document", name: "Her lawyers' application: an expert",
    desc: "From her lawyers' application for a writ of habeas corpus: a party's argument, not a finding. The application says that 'the defense designated [the expert] as an expert on January 21, 2004', and that '[the expert] was never called as a witness at either stage of trial by the defense' (application, page 31). Text record only." },
  "late-request": { id: "late-request", icon: "document", name: "Her lawyers' application: the request for the former partner",
    desc: "From her lawyers' application for a writ of habeas corpus: a party's argument, not a finding. The application reports that the trial court 'expressed its concern that [counsel] had presented his motion less than two weeks away from starting the trial', and pointed out, without contradiction from counsel, that he had 'known of [the former partner] for a while'. The trial court granted the motion to secure her appearance (application, page 25). Text record only." },
  "passion-terms": { id: "passion-terms", icon: "document", name: "Her lawyers' application: the statute's definitions",
    desc: "From her lawyers' application for a writ of habeas corpus, which quotes the Penal Code. 'Sudden passion' is 'passion directly caused by and arising out of provocation by the individual killed ... which passion arises at the time of the offense and is not solely the result of former provocation'. 'Adequate cause' is 'cause that would commonly produce a degree of anger, rage, resentment, or terror in a person of ordinary temper, sufficient to render the mind incapable of cool reflection' (application, page 66). The application's quotation, not a finding." },
  "family-testimony": { id: "family-testimony", icon: "document", name: "Record: his parents' testimony",
    desc: "A text record from the appeal opinion. The court wrote that 'Jeff Wright's parents testified to the extreme grief and pain they experienced from losing their son', and that the State's argument 'simply acknowledged the devastating effect Jeff Wright's death had on his parents' (178 S.W.3d 905, page 932). Text record only." },
  "resentencing-2010": { id: "resentencing-2010", name: "The 2010 resentencing record",
    desc: "2010, a new jury on punishment only. Her lawyers argued for probation; reporting differs on what the State asked. Reporting says the jury did not find sudden passion. It set the sentence at 20 years (secondary coverage)." },
};
export const ev = (id, extra = {}) => ({ ...EV[id], ...extra });

// Remembrance card (owner decision): written as a person, no image (art "bg"), nothing about how he died.
export const REMEMBRANCE_CARDS = [
  { kind: "remembrance", name: "Jeff Wright", art: "bg",
    note: "34. A husband, and the father of two young children, in Harris County, Texas. He died on 13 January 2003. This file begins with him." },
];
export const DEFENDANT_CARD = { kind: "suspect", name: "The defendant", art: "silhouette",
  note: "His wife, 26. Charged with murder; she said she acted in self-defence and testified at trial. No portrait is shown." };

// Shared "What really happened" text. Real names here only, with the note.
export const WHAT_HAPPENED = [
  "Jeff Wright, 34, died on 13 January 2003 at the family home in Harris County, Texas. He and his wife, Susan Wright, 26, had two young children. On 18 January her lawyer told the District Attorney's office where a body could be found; he was found at the home and identified by fingerprints. Charged with murder, she surrendered on 24 January 2003.",
  "The trial (Cause No. 937134, 263rd District Court) ran from 24 February to 4 March 2004. Two Assistant District Attorneys prosecuted; Her retained lawyers defended. She said she had acted in self-defence. She testified to years of abuse, to a struggle that night (her lawyers said he had taken drugs); she testified that she stabbed him, restrained him while she checked on her son, and then continued. The State argued he was restrained before the fatal acts and pointed to a $200,000 life insurance policy as motive. The medical evidence supported restraint; the medical examiner also testified to injuries to his hands consistent with defensive injuries, which the defence relied on.",
  "The couple's bed was brought into court. One prosecutor questioned a detective on it while the other played the husband; the defence objected; the judge allowed it once the State laid a basis in the evidence, told the jury the tie positions shown were not exact, and noted there was no evidence of a second tie. On 3 March 2004, after more than five hours of deliberation, the jury found her guilty of murder; in March 2004 it set her sentence at 25 years. In 2005 the Fourteenth Court of Appeals affirmed, upholding the demonstration: 'the crux of the case is when he was restrained and how he came to be stabbed' (178 S.W.3d 905).",
  "On 28 October 2009 the Texas Court of Criminal Appeals granted relief, in a short per curiam order, for ineffective assistance during the punishment phase only (Ex parte Wright, AP-76,245). The conviction stood. Reporting credited the account of a former partner of Jeff Wright, who testified at later hearings (reporting differs on the dates), with winning the new hearing (Wikipedia; ABC13 archive 7744959).",
  "In 2010 a new jury heard punishment only (ABC13 archive 7744959). Two assistant district attorneys appeared for the State; two defence counsel appeared for her (ABC7). Her mother testified at a hearing to seeing bruises on her; the sources differ on which hearing (ABC13 archive 7746418; Wikipedia). Her lawyers argued for probation; reporting differs on what the State asked. Sudden passion (Texas Penal Code 19.02(d)) was argued; reporting says the jury did not find it. It set the sentence at 20 years.",
  "Parole was denied in 2014 and 2017, approved on 2 July 2020, and she was released on 30 December 2020.",
  "What was said about abuse in this case is given as testimony: what she, her mother and a former partner said under oath, and what others said against it. No court found it proved or disproved as a fact. The jury in 2004 rejected self-defence; reporting says the 2010 jury did not find sudden passion.",
  NAMES_NOTE,
  "Jeff Wright was a father of two. Remember him before anything else in this file.",
];
export const HISTORY_SOURCES = [S_APPEAL, S_CCA, S_STATUTE, S_WIKI, S_CHRON, S_OXYGEN, S_ABC13, S_CBS, S_GMA, S_ABC2010, S_FOX];
export const HISTORY_HEADLINE = "Guilty of murder - 3 March 2004; resentenced to 20 years - 2010";
export const HISTORY_OUTCOME = "A Harris County jury rejected self-defence and convicted her of murder; she was sentenced to 25 years. In 2009 the highest criminal court in Texas ordered a new punishment hearing for ineffective assistance at punishment. In 2010 a new jury set 20 years; reporting says it did not find sudden passion. She was paroled in 2020.";

// Comic recap (no real-person bubbles; Jeri only; no gore; no image of him; the defendant only as a silhouette;
// no bed or knife art).
export const HISTORY_COMIC = [
  { caption: "Harris County, Texas, January 2003. Jeff Wright, 34, a father of two young children, died at the family home.", art: "bg",
    bubble: { speaker: "Jeri", text: "Jeff Wright. His name first." } },
  { caption: "Five days later the defendant's lawyer told the District Attorney's office where he could be found. She surrendered on 24 January.", art: "silhouette" },
  { caption: "Trial, February 2004. She said self-defence and testified to years of abuse. The State said he was restrained before the fatal acts.", art: "establish" },
  { caption: "The appeals court later named the real question: when was he restrained, and how did he come to be stabbed?", art: "bg" },
  { caption: "3 March 2004: guilty of murder. 25 years. In 2005 the conviction was affirmed.", art: "establish" },
  { caption: "2009: the Court of Criminal Appeals ordered a new punishment hearing for ineffective assistance at punishment. The guilty verdict stood. Reporting tied the ruling to abuse evidence the 2004 jury never heard.", art: "bg" },
  { caption: "2010: a new jury heard it. Reporting says it did not find sudden passion. 20 years.", art: "silhouette",
    bubble: { speaker: "Jeri", text: "Two juries. Both heard her account. Neither accepted it in law." } },
  { caption: "Paroled in 2020. What was said about abuse stays what it was in court: testimony, weighed, not proved either way.", art: "jeri" },
];

export const HISTORY = (framing, realVerdict) => ({
  framing, realVerdict, headline: HISTORY_HEADLINE, outcome: HISTORY_OUTCOME,
  whatHappened: WHAT_HAPPENED.slice(), sources: HISTORY_SOURCES.slice(), comic: HISTORY_COMIC.map(p => ({ ...p })),
  // Shared evidence pool for the comic's "evidence:<id>" art (src/comic.js comicEvidence): each role holds only a
  // subset of EV, so without this some panels fell back to the background. Art only; not added to the court record.
  comicEvidence: Object.values(EV).map(e => ({ ...e })),
});

export const EPILOGUE = [
  "On 3 March 2004 the real jury found the defendant guilty of murder and set 25 years. The conviction was affirmed in 2005, including the bed demonstration, which the judge allowed once the State laid a basis in the evidence for it.",
  "In 2009 the Texas Court of Criminal Appeals found her trial lawyers ineffective at punishment only. In 2010 a new jury set 20 years; reporting says it did not find sudden passion. She was paroled in 2020.",
  "Jeff Wright, 34, was a father of two young children.",
];

export const CASS = (jokes) => ({ barks: 3, fetches: 2, fetchJokes: jokes || [
  "Cass comes back with a box of the wrong year's dockets. Not that one. She goes back quietly.",
  "Cass brings a folder from another shelf and sets it down gently. Wrong file. She tries again.",
] });
