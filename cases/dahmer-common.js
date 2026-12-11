// SHARED DATA (DRAFT) for the three role files of State of Wisconsin v. Dahmer, Milwaukee County Circuit Court,
// January-February 1992 (a trial about mental responsibility only), and the May 1991 police encounter:
//   cases/dahmer-prosecutor.js   (id "dahmer-1992-prosecution", roleLabel "Prosecutor")
//   cases/dahmer-defence.js      (id "dahmer-1992-review",      roleLabel "Defence review")
//   cases/dahmer-investigator.js (id "dahmer-1992-file",        roleLabel "Investigator")
// All three share roleGroup "dahmer-1992" (read by the role chooser). Not a case file itself: cases/index.js registers
// only the three role files. Research: docs/CASES_RESEARCH_MODERN.md section 1 (Historian, 2026-11-12) plus a content-
// builder verification pass on 2026-11-13 (UPI, AP via Deseret News, Seattle Times, Christian Science Monitor,
// Milwaukee Journal Sentinel, the Wisconsin statute). NEEDS HISTORIAN REVIEW BEFORE MERGE.
// OWNER DECISION (2026-11-13): build approved, status "draft". Gameplay uses generic TITLES for real officials and
// experts (no names, no altered names); real names appear only in What really happened and the sources (NAMES_NOTE).
// SENSITIVITY (binding, stricter than Bundy): no gore; nothing about what was done to the victims or their remains is
// described (the crimes are "horrific" and "murders", in clinical general terms only); no apartment scene and no
// scene file at all; the defendant is "the defendant", a dark silhouette (art "silhouette"), never quoted, never
// named in gameplay; the victims appear as people on one collective remembrance card (17 names, from the Milwaukee
// Journal Sentinel), plus a single card for Konerak Sinthasomphone in the Investigator role, whose file is about him;
// private people (the 911 callers, the neighbour who called back, survivors, families) are never named; racial and
// homophobic failures in policing are stated as documented, without mockery; no celebrity, TV or streaming framing;
// Cass stays sober. Unverified points are kept OUT of case data (see notes in each role file and the report).

export const ROLE_GROUP = "dahmer-1992";

// Gameplay uses generic TITLES, never names, for every official and expert (owner policy 2026-11-13, defamation risk:
// some roles are scripted with invented errors). Real names appear only in the What really happened text and sources.
export const NAMES = {
  judge: "The trial judge",                         // real: the trial judge (UPI 15 Feb 1992)
  prosecutor: "The district attorney",              // real: the District Attorney (UPI)
  defence: "The defence lawyer",                    // real: Gerald Boyle (UPI)
  berlin: "The defence psychiatrist",               // real: Dr Fred Berlin, Johns Hopkins (Deseret News 4 Feb 1992)
  becker: "A defence psychologist",                 // real: Dr Judith Becker (Deseret News 5 Feb 1992); not a witness in play
  wahlstrom: "The second defence psychiatrist",     // real: Dr Carl Wahlstrom (Deseret News 6 Feb 1992; side per A&E)
  fosdal: "The State's psychiatrist",               // real: Dr Frederick Fosdal, a PROSECUTION witness (Deseret News 10 Feb 1992);
                                                    // not "court-appointed": those were Drs Palermo and Friedman (secondary)
  dietz: "The prosecution's forensic psychiatrist", // real: Dr Park Dietz (secondary sources)
  officer: "The first officer",                     // real: Officer Joseph Gabrish (Deseret News 25 Aug 1991)
  partner: "The second officer",                    // real: Officer John Balcerzak
  unionLawyer: "The officers' union lawyer",        // real: Laurie Eggert, Milwaukee Police Association (Seattle Times 2 Aug 1991)
  chief: "The police chief",                        // real: the police chief
  chair: "The commission chair",                    // real: M. Nicol Padway, Fire and Police Commission (AP, Nov 1992)
  reserveJudge: "The reserve judge",                // real: a reserve judge (secondary)
  reviewer: "The city file reviewer",               // invented role, 1994; no real counterpart
};
export const NAMES_NOTE = "Gameplay uses titles, not names, for every official and expert; the file reviewer is invented. The 911 callers, the neighbour who called back and the victims' families are private people and are not named. Real names of officials appear only here and in the sources.";
export const TEACHING_NOTE = "Teaching note: the mistaken claim you caught is an invented device for this game, not something the real person said.";
// For a statement that IS a real public quote (the union lawyer's 1991 words): the quote is real; the contrast is the game's.
export const REAL_QUOTE_NOTE = "Teaching note: these words were really said in public in 1991 (see sources). Setting them against the chief's finding is this game's teaching device; the speaker is not shown making any mistaken claim.";
export const CARD_TEACHING = " A mistaken claim here is an invented device for this game, not something the real person said.";
// Appends TEACHING_NOTE to every contradiction's explain text, unless the statement is flagged realQuote (owner decision).
// Also marks the role as a sober case (src/engine.js isSober: no slapstick Cass or MD lines).
export function withTeachingNotes(c) {
  if (!c.tone) c.tone = "sober";
  for (const w of c.witnesses) for (const s of w.statements) {
    if (!s.contradictedBy) continue;
    const note = s.realQuote ? REAL_QUOTE_NOTE : TEACHING_NOTE;
    if (!s.explain.includes(note)) s.explain += " " + note;
  }
  return c;
}
export const S_UPI_VERDICT = "UPI (Jerry Smith), 'Jury finds Dahmer sane', 15 Feb 1992 - https://www.upi.com/Archives/1992/02/15/Jury-finds-Dahmer-sane/6349698130000/";
export const S_PLEA = "Deseret News (AP), 'Dahmer pleads guilty but insane', 13 Jan 1992 - https://www.deseret.com/1992/1/13/18961862/dahmer-pleads-guilty-but-insane";
export const S_BERLIN = "Deseret News (AP), 4 Feb 1992, report on Dr Fred Berlin's testimony (headline omitted)";
export const S_BECKER = "Deseret News (AP), 5 Feb 1992, report on Dr Judith Becker's testimony (headline omitted)";
export const S_WAHL = "Deseret News (AP), 'Witness says Dahmer sought wealth, power', 6 Feb 1992 (Dr Carl Wahlstrom's testimony) - https://www.deseret.com/1992/2/6/18966086/witness-says-dahmer-sought-wealth-power/";
export const S_FOSDAL = "Deseret News (AP), 'Psychiatrist says Dahmer was sick but not insane', 10 Feb 1992 (Dr Frederick Fosdal's testimony) - https://www.deseret.com/1992/2/10/18966874/psychiatrist-says-dahmer-was-sick-but-not-insane";
export const S_AETV = "A&E, 'Dahmer trial' (secondary; used only for Dr Park Dietz's opinion that the killings were planned and deliberate, the trial dates, the burden on the defence, and Wahlstrom as the expert who described psychosis) - https://aetv.com/real-crime/dahmer-trial";
export const S_STATUTE = "Wisconsin Statutes s. 971.15 (mental responsibility): (1) the test; (2) 'mental disease or defect' excludes 'an abnormality manifested only by repeated criminal or otherwise antisocial conduct'; (3) an affirmative defence the defendant 'must establish to a reasonable certainty by the greater weight of the credible evidence' - https://docs.legis.wisconsin.gov/statutes/statutes/971/15 (current text; the 1992 wording of (1) used 'his' instead of 'his or her': not checked letter by letter)";
export const S_SEATTLE = "Seattle Times, 2 Aug 1991, report on the 911 tapes (headline omitted; the 911 call, the radio exchange, the neighbour's call back, the records check, the union lawyer and the chief) - https://archive.seattletimes.com/archive/?date=19910802&slug=1297813";
export const S_UPI_TAPES = "UPI, 'Police tapes in Dahmer case damaging', 31 Jul 1991 - https://www.upi.com/Archives/1991/07/31/Police-tapes-in-Dahmer-case-damaging/7826680932800/";
export const S_DESERET_OFFICER = "Deseret News (AP), 'Officer who returned boy to killer saw nothing amiss', 25 Aug 1991 (the officer's account; three officers suspended with pay; the Justice Department found no civil rights violations) - https://www.deseret.com/1991/8/25/18937713/officer-who-returned-boy-to-killer-saw-nothing-amiss/";
export const S_CSM = "Christian Science Monitor, 'Dahmer Case Unleashes Black Anger in Milwaukee', 16 Aug 1991 (the mayor's panel; community anger; the gay community) - https://csmonitor.com/1991/0816/16041.html";
export const S_COMMISSION = "Deseret News (AP), '2 officers in Dahmer case lose bid to regain police jobs', 28 Nov 1992 (Fire and Police Commission upholds the firings) - https://www.deseret.com/1992/11/28/19018560/2-officers-in-dahmer-case-lose-bid-to-regain-police-jobs/";
export const S_FIRED = "Washington Post (Holewa), '2 Milwaukee Police Officers Fired for Leaving Boy With Dahmer', 7 Sep 1991 (title and date via Wikipedia's reference list; article not opened: 403); OnMilwaukee retrospective: fired by the police chief in September 1991";
export const S_PARINS = "Reinstatement, 1994: Wisconsin State Journal wire story (newspapers.com page 405962247, snippet only) quoting a reserve judge that the firings were 'disproportionate' and that it was unfair to judge the officers in hindsight; Wikipedia's article on one of the dismissed officers (AP 10 May 1994; The Advocate 26 Jul 1994): reinstated in June 1994 with about $55,000 back pay each (Wikipedia only; SECONDARY, the original AP text not opened; a federal opinion gives 27 April 1995 for the reinstatement with 60-day suspensions, so the date is disputed)";
export const S_JS_VICTIMS = "Milwaukee Journal Sentinel (JR Radcliffe), 'Jeffrey Dahmer killed 17 people. These are the victims and what we knew about them', 29 Sep 2022 (the victims' names) - https://ca.news.yahoo.com/jeffrey-dahmer-killed-17-people-133006564.html";
export const S_AP_VICTIMS = "Deseret News (AP), 'List of Dahmer murder victims', 16 Feb 1992 (the 15 Milwaukee County counts) - https://www.deseret.com/1992/2/16/18968025/list-of-dahmer-murder-victims";
export const S_DEATH = "New York Times, 29 Nov 1994 (his death in prison; cited via secondary summaries; not opened): died 28 Nov 1994 after an attack by a fellow inmate at Columbia Correctional Institution, Portage";
export const S_RESEARCH = "Each claim in the game gives the outlet and date it was reported; claims that rest on a secondary account say so.";

export const SOURCES = [
  S_UPI_VERDICT + ". Used for: the verdict (sane on each of the 15 counts; the 10-2 vote count is as reported by UPI); the jurors were asked whether he had a mental disease and, if so, whether he knew his conduct was wrong or could 'conform his conduct to the requirements of law'; the 4-3 expert split (as reported by UPI); 'Only one expert described him as psychotic'; all agreed he 'knew what he was doing was wrong'; if found insane he would have been sent to a mental institution; most victims were young Black men; the prosecutor's 'he's fooled a lot of people'; the trial judge, the District Attorney, the defence attorney.",
  S_PLEA, S_BERLIN, S_BECKER, S_WAHL, S_FOSDAL, S_AETV, S_STATUTE, S_SEATTLE, S_UPI_TAPES, S_DESERET_OFFICER, S_CSM, S_COMMISSION,
  S_FIRED, S_PARINS, S_JS_VICTIMS, S_AP_VICTIMS, S_DEATH, S_RESEARCH,
];

// Short, plain topics shown under the title on the menu (derived from the warnings below; never more detail than they give).
export const CONTENT_TOPICS = ["Child victims", "Police failure", "Racism and homophobia"];
export const CONTENT_WARNINGS = [
  "This case concerns the murders of young men and a boy by a serial killer. The murders are not depicted: nothing of them is shown or described, with no scenes, no injuries, no remains and no images.",
  "Sexual violence was part of the crimes. It is not depicted or described.",
  "Racism and homophobia in policing, quoted from the documented record where it matters to the case.",
  "Mental illness and the insanity defence, discussed as a legal question.",
  "This case involves a child victim, so it is shown at Summary level only. The Case file's adult record is the record of the police response and the discipline proceedings. It describes no crime and shows no images.",
  "Recommended for adults (18 and over).",
];

// Shared evidence texts (each role uses a subset; `locked` is set per role file). Documents only.
export const EV = {
  // The 1992 sanity trial.
  "statute-test": { id: "statute-test", icon: "document", name: "Wisconsin's test, and who must prove it",
    desc: "Wisconsin Statutes s. 971.15: a person is not responsible if, at the time, 'as a result of mental disease or defect' he 'lacked substantial capacity either to appreciate the wrongfulness' of his conduct 'or conform' it to the law. It is an affirmative defence: the defendant 'must establish' it 'to a reasonable certainty by the greater weight of the credible evidence.' The burden was on the defence, not the State." },
  "statute-exclusion": { id: "statute-exclusion", icon: "document", name: "What does not count as a mental disease",
    desc: "Wisconsin Statutes s. 971.15(2): the terms 'mental disease or defect' do not include 'an abnormality manifested only by repeated criminal or otherwise antisocial conduct.' A disease must be shown by more than the crimes themselves (current text)." },
  "plea-record": { id: "plea-record", icon: "document", name: "The plea, 13 January 1992",
    desc: "The defendant changed his plea to guilty but insane. Guilt was not in issue; the trial decided only his mental responsibility. If found sane, a mandatory life sentence on each count. If found insane, commitment to a mental institution, not release (AP, 13 January 1992)." },
  "berlin-control": { id: "berlin-control", icon: "person", name: "Defence psychiatrist: the concession on control",
    desc: "The defence's first psychiatrist, an expert on sexual disorders, diagnosed a paraphilia and described the acts as not impulsive. Under questioning he acknowledged that the defendant could control himself when the situation called for it (AP, 4 February 1992)." },
  "berlin-urges": { id: "berlin-urges", icon: "person", name: "Defence psychiatrist: the struggle against the urges",
    desc: "The same defence psychiatrist testified that the defendant 'was fighting very hard not to give into these urges', described them as overpowering, called the condition 'a broken mind', and said it grew worse over time (AP, 4 February 1992)." },
  "wahlstrom-beliefs": { id: "wahlstrom-beliefs", icon: "person", name: "Defence psychiatrist: beliefs judged delusional",
    desc: "A second defence psychiatrist described 'various bizarre beliefs' that began part way through the series of killings, which he treated as signs of serious mental illness (AP, 6 February 1992). UPI reported that only one expert described him as psychotic; secondary accounts identify that expert as this witness (A&E)." },
  "avoid-detection": { id: "avoid-detection", icon: "person", name: "Steps to avoid being caught",
    desc: "Testimony at trial was that the defendant 'tried very hard to avoid getting caught' (AP, 6 February 1992). In May 1991 he told police officers that a boy was his adult partner, and they left (AP, 25 August 1991; Seattle Times, 2 August 1991). A State expert treated planning and concealment as signs of control (secondary)." },
  "freed-teen": { id: "freed-teen", icon: "person", name: "The encounter that did not go as planned",
    desc: "A defence psychologist testified that on one occasion an encounter the defendant had planned 'didn't work out the way Jeffrey envisioned' (AP, 5 February 1992). The defence offered it as part of the history of the disorder; the State read it as a man choosing when to act." },
  "fosdal-report": { id: "fosdal-report", icon: "document", name: "The State's psychiatrist: sick, but not insane",
    desc: "The State's psychiatrist agreed the defendant had a mental disorder, a paraphilia, but said it 'does not usually cause the degree of impairment' that makes a person unable to obey the law: 'It explains his behavior but didn't cause him to break the law.' He testified the defendant 'was able to refrain and had some control as to when he followed through' (AP, 10 February 1992)." },
  "expert-split": { id: "expert-split", icon: "person", name: "How the experts and the jury divided",
    desc: "As reported by UPI, the mental health experts split 4-3 on sanity. 'Only one expert described him as psychotic', and all agreed he knew what he was doing was wrong. The jury found him sane on each of the 15 counts by 10 votes to 2 (UPI, 15 February 1992; the vote count is as reported by UPI)." },
  // W45-A: three records added for the depth pass (each answers exactly one claim in its role).
  "court-experts": { id: "court-experts", icon: "person", name: "Experts appointed by the court",
    desc: "As reported by UPI: 'Two experts appointed by the court sided with the prosecution in saying [the defendant] was legally sane at the times the murders were committed' (UPI, 15 February 1992)." },
  "fosdal-cross": { id: "fosdal-cross", icon: "person", name: "The State's psychiatrist, questioned by the defence",
    desc: "AP reported that the State's psychiatrist 'took the stand for questioning by defense attorney [the defence lawyer]' and that the insanity trial 'entered its third week' (AP, 10 February 1992)." },
  "jury-time": { id: "jury-time", icon: "clock", name: "How long the jury took",
    desc: "As reported by UPI, the jury of seven men and five women 'deliberated nearly five hours before returning the verdict'. 'The verdict came following 12 days of testimony' (UPI, 15 February 1992)." },
  // The May 1991 encounter and what followed.
  "call-911": { id: "call-911", icon: "clock", name: "The 911 call, about 2 a.m., 27 May 1991",
    desc: "A young woman called 911 to report a young man in the street who needed help. The police dispatcher sent a squad for a 'man down'; a fire dispatcher sent an ambulance; a sheriff's deputy separately radioed a report of the same two men (Seattle Times, 2 August 1991)." },
  "radio-log": { id: "radio-log", icon: "document", name: "The officers' radio report",
    desc: "About fifteen minutes later an officer radioed that the boy, described by his race, 'was returned to his sober boyfriend', with laughter audible on the tape; another officer joked that his partner would 'get deloused at the station' (Seattle Times, 2 August 1991; UPI, 31 July 1991). The officers treated it as a domestic matter between gay men." },
  "callback": { id: "callback", icon: "clock", name: "The neighbour's call back",
    desc: "About ten minutes after that, a neighbour, the aunt of the 911 caller, phoned the police to ask what had happened and offered her daughter and niece as witnesses. An officer told her the man with him was an adult. He added: 'I can't do anything about somebody's sexual preference in life' (Seattle Times, 2 August 1991)." },
  "age-record": { id: "age-record", icon: "person", name: "Who the boy was",
    desc: "The boy was Konerak Sinthasomphone. The man told the officers the boy was his adult partner, and they accepted it (Seattle Times, 2 August 1991; Milwaukee Journal Sentinel, 2022)." },
  "records-check": { id: "records-check", icon: "document", name: "The records check that was not run",
    desc: "According to reports at the time, the officers did not run a records check on the man. He was on probation for a 1988 sexual assault (Seattle Times, 2 August 1991)." },
  "chief-finding": { id: "chief-finding", icon: "document", name: "The chief's finding, 1991",
    desc: "The police chief said the officers 'failed to conduct a basic, proper police investigation into the matter.' Three officers were suspended with pay and administrative charges were filed (Seattle Times, 2 August 1991). In September 1991 the chief fired the two officers who had returned the boy (Washington Post, 7 September 1991, via secondary sources)." },
  "commission-ruling": { id: "commission-ruling", icon: "document", name: "The Fire and Police Commission, November 1992",
    desc: "The Milwaukee Fire and Police Commission upheld the two firings. The officers had pleaded guilty to an administrative charge of failing to investigate. The chair: 'The extent of their disregard for basic police procedure constitutes gross negligence. Their conduct cannot and will not be excused as an error in judgment' (AP, 28 November 1992)." },
  "doj-review": { id: "doj-review", icon: "document", name: "The federal review, August 1991",
    desc: "The U.S. Justice Department said its investigation showed no civil rights violations by the officers. The state Attorney General's office was also investigating (AP, 25 August 1991)." },
  "reinstatement": { id: "reinstatement", icon: "document", name: "The reinstatement",
    desc: "On appeal, in 1994, a reserve judge called the firings 'disproportionate' to the officers' errors and said it was unfair to judge them in hindsight; a federal court later described his finding as 'merely negligent failure to properly investigate', set against the Commission's 'gross negligence'. The officers were reinstated with suspensions. Sources disagree on the date of reinstatement, and any back pay figure is secondary only (see sources)." },
  "community-response": { id: "community-response", icon: "person", name: "The city's response, August 1991",
    desc: "Most of the victims were young Black men (UPI, 15 February 1992). The neighbour who called back was a Black woman; community leaders said the women who called had been dismissed, and many believed a Black suspect would have been arrested. Gay residents spoke of anger and fear. The mayor acknowledged that racial insensitivity was a factor and set up a panel on police-community relations (Christian Science Monitor, 16 August 1991; AP, 25 August 1991)." },
};
export const ev = (id, extra = {}) => ({ ...EV[id], ...extra });

// Remembrance (owner decision): one collective card, names only, no images (art "bg"), no crime detail.
// Names and spellings from the Milwaukee Journal Sentinel (2022); the AP list of 1992 has "Jeremy Weinberger".
export const VICTIM_NAMES = ["Steven Hicks", "Steven Tuomi", "Jamie Doxtator", "Richard Guerrero", "Anthony Sears", "Ricky Beeks",
  "Eddie Smith", "Ernest Miller", "David Thomas", "Curtis Straughter", "Errol Lindsey", "Anthony Hughes", "Konerak Sinthasomphone",
  "Matt Turner", "Jeremiah Weinberger", "Oliver Lacy", "Joseph Bradehoft"];
export const MEMORIAL_CARD = { kind: "remembrance", name: "In memory of seventeen young men and boys", art: "bg",
  note: VICTIM_NAMES.join(", ") + ". They had families, work, plans and friends. This file begins with them." };
export const KONERAK_CARD = { kind: "remembrance", name: "Konerak Sinthasomphone", art: "bg",
  note: "This file is about the night he was in the care of the police." };
export const DEFENDANT_CARD = { kind: "suspect", name: "The defendant", art: "silhouette",
  note: "Pleaded guilty but insane to 15 counts of murder. The trial was only about his mental responsibility. No portrait is shown." };

// Shared "What really happened" text. Officials are named here only; private people are not named.
export const WHAT_HAPPENED = [
  "Between 1978 and 1991 Jeffrey Dahmer killed seventeen young men and boys, one in Ohio and sixteen in Wisconsin. Most of the victims were young Black men. The crimes were horrific; this file does not describe them.",
  "On 27 May 1991, police officers sent to a 911 call found Konerak Sinthasomphone in the street. Dahmer told them the boy was his adult partner; the officers accepted it, returned the boy to his apartment and left, and joked about it on the police radio. A neighbour who called back was told it was an adult. No records check was run, though he was on probation for a 1988 sexual assault.",
  "Dahmer was arrested in July 1991. The police chief suspended three officers and, in September 1991, fired two officers. The U.S. Justice Department found no civil rights violations. The mayor acknowledged that racial insensitivity was a factor and set up a panel on police-community relations. In November 1992 the Fire and Police Commission upheld the firings as 'gross negligence'. In 1994 a reserve judge called the firings disproportionate; the officers were later reinstated with suspensions (the date and any back pay are disputed or secondary).",
  "On 13 January 1992 Dahmer pleaded guilty but insane to 15 counts. Before the trial judge, the sanity trial asked only whether, because of mental disease, he lacked substantial capacity to appreciate the wrongfulness of his conduct or to conform it to the law. The defence called Dr Fred Berlin, Dr Judith Becker and Dr Carl Wahlstrom; the District Attorney called Dr Frederick Fosdal and Dr Park Dietz. As reported by UPI, the experts split 4-3; only one described him as psychotic; all agreed he knew his acts were wrong.",
  "On 15 February 1992 the jury found him sane on each count (10 votes to 2, as reported by UPI). He was sentenced to life imprisonment without the possibility of parole. Later in 1992 he pleaded guilty in Ohio. On 28 November 1994 he died after an attack by a fellow inmate at Columbia Correctional Institution.",
  NAMES_NOTE,
  "Remember them first: " + VICTIM_NAMES.join(", ") + ".",
];
export const HISTORY_SOURCES = [S_UPI_VERDICT, S_PLEA, S_BERLIN, S_WAHL, S_FOSDAL, S_AETV, S_STATUTE, S_SEATTLE, S_DESERET_OFFICER, S_CSM, S_COMMISSION, S_FIRED, S_PARINS, S_JS_VICTIMS, S_DEATH];
export const HISTORY_HEADLINE = "Sane on all 15 counts - 15 February 1992";
export const HISTORY_OUTCOME = "A Milwaukee jury found the defendant sane, and so criminally responsible, on each of the 15 counts (10 votes to 2, as reported by UPI). He was sentenced to life imprisonment without the possibility of parole.";

// Comic recap: generic art only (no victim images, no scene, the defendant only as a silhouette), Jeri's lines only.
export const HISTORY_COMIC = [
  { caption: "Milwaukee, 1991. Seventeen young men and boys had been killed, most of them young Black men. Their names come first.", art: "bg",
    bubble: { speaker: "Jeri", text: "Seventeen names. We read them before anything else." } },
  { caption: "May 1991: police officers returned a boy, Konerak Sinthasomphone, to the man who said he was his adult partner.", art: "establish" },
  { caption: "The officers were fired; the commission upheld it as gross negligence; a reserve judge found the firings too severe in 1994, and they were later reinstated.", art: "bg" },
  { caption: "January 1992: the defendant pleaded guilty but insane. The trial was only about his mind and the law's test.", art: "silhouette" },
  { caption: "As reported by UPI, the experts split 4-3. Only one called him psychotic. All agreed he knew his acts were wrong.", art: "bg" },
  { caption: "15 February 1992: sane on all 15 counts (10 votes to 2, as reported by UPI). Life imprisonment without parole followed.", art: "jeri",
    bubble: { speaker: "Jeri", text: "The verdict answers the legal question. The May night is a different question, and it is still asked." } },
];

export const HISTORY = (framing, realVerdict) => ({
  framing, realVerdict, headline: HISTORY_HEADLINE, outcome: HISTORY_OUTCOME,
  whatHappened: WHAT_HAPPENED.slice(), sources: HISTORY_SOURCES.slice(), comic: HISTORY_COMIC.map(p => ({ ...p })),
  // Shared evidence pool for the comic's "evidence:<id>" art (src/comic.js comicEvidence): each role holds only a
  // subset of EV, so without this some panels fell back to the background. Art only; not added to the court record.
  comicEvidence: Object.values(EV).map(e => ({ ...e })),
});

export const EPILOGUE = [
  "On 15 February 1992 the real jury found the defendant sane on each of the 15 counts (10 votes to 2, as reported by UPI), and he was sentenced to life imprisonment without the possibility of parole.",
  "The two officers who returned Konerak Sinthasomphone were fired in 1991; the Fire and Police Commission upheld the firings in 1992 as gross negligence; a reserve judge found the firings too severe in 1994, and they were later reinstated. The mayor set up a panel on police-community relations in 1991.",
  "Remember them: " + VICTIM_NAMES.join(", ") + ".",
];

export const CASS = (jokes) => ({ barks: 3, fetches: 2, fetchJokes: jokes || [
  "Cass brings back a binder of parking appeals from the wrong year. She sets it down quietly and goes back.",
  "Cass returns with an empty folder and a hopeful look. Wrong shelf. She tries again.",
] });
