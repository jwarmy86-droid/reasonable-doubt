// SHARED DATA (DRAFT) for the three role files of State of Florida v. Bundy, Miami, June-July 1979 (the Chi Omega trial):
//   cases/bundy-prosecutor.js   (id "bundy-1979-prosecution", roleLabel "Prosecutor")
//   cases/bundy-defence.js      (id "bundy-1979-review",      roleLabel "Defence review")
//   cases/bundy-investigator.js (id "bundy-1979-file",        roleLabel "Investigator")
// All three share roleGroup "bundy-1979" (read by the role chooser), the facts, the evidence texts and the art keys.
// Not a case file itself: cases/index.js registers only the three role files.
// Research: docs/CASES_RESEARCH_MODERN.md section 5 (Historian, 2026-11-13, researched / not verified), plus a reading of
// the 1984 opinion (455 So. 2d 330) on hallapproved.com by the content builder, same day.
// OWNER DECISIONS (2026-11-13): gameplay uses generic TITLES, never names, for every official and witness ("the trial
// judge", "the lead prosecutor", "the forensic dentist", "the defence counsel", "the police hypnotist", "the first
// officer", "the photo-array detective"); real names appear only in the What really happened text and sources. The
// mistaken claims the player catches are invented teaching devices, and each explain text says so (TEACHING_NOTE). Margaret Bowman and Lisa Levy get remembrance cards (kind "remembrance", art "bg", no images, no
// crime detail). The defendant appears only as a dark silhouette (art "silhouette"), never a portrait.
// SENSITIVITY (binding, owner + docs/CASES_RESEARCH_MODERN.md section 3): no gore; the case text gives no scene description beyond
// "two women were killed, two others were attacked and survived, and a woman was attacked nearby" (the Adult record, cases/bundy-adult.js, gives the court's own trial record behind the 18+ gate); survivors are never named; the
// eyewitness is a fictionalized "returning student"; officers and the hypnotist are invented generic people; the
// defendant is "the defendant" in gameplay (never a nickname, never quoted, his side summarized as "The defence
// argues..."); no celebrity or TV framing; the bite-mark exhibit is never shown or described (text card only); Cass
// stays sober. Points marked unverified (televised trial, the 1985 hypnosis rule, the exact sentencing date, who acted
// as counsel at trial, the trial defence lawyers' names) are kept OUT of case data.

export const ROLE_GROUP = "bundy-1979";

// Gameplay titles (owner decision: titles, not names). Real names: What really happened text and sources only.
export const NAMES = {
  judge: "The trial judge",
  prosecutor: "The lead prosecutor",
  dentist: "The forensic dentist",
  defence: "The defence counsel",
  hypnotist: "The police hypnotist",
  officer: "The first officer",
  photoOfficer: "The photo-array detective",
};
export const NAMES_NOTE = "Gameplay uses titles, not names. Real names appear only here and in the sources.";
export const TEACHING_NOTE = "Teaching note: the mistaken claim you caught is an invented device for this game, not something the real person said.";
export const CARD_TEACHING = " A mistaken claim here is an invented device for this game, not something the real person said.";
// Appends TEACHING_NOTE to every contradiction's explain text (owner decision).
// Also marks the role as a sober case (src/engine.js isSober: no slapstick Cass or MD lines).
export function withTeachingNotes(c) {
  if (!c.tone) c.tone = "sober";
  for (const w of c.witnesses) for (const s of w.statements) if (s.contradictedBy && !s.explain.includes(TEACHING_NOTE)) s.explain += " " + TEACHING_NOTE;
  return c;
}

export const S_OPINION = "Bundy v. State, 455 So. 2d 330 (Fla. 21 June 1984; rehearing denied 24 Sept 1984), Florida Supreme Court opinion affirming the convictions - https://www.hallapproved.com/fl/cases/supreme/1984/1719324 (mirrors: leagle.com, 455 So.2d 330; FSU College of Law docket 57,772, https://library.law.fsu.edu/Digital-Collections/flsupct/dockets/57772/op-57772.pdf)";
export const S_ENC = "Encyclopedia.com, 'Bundy trials: 1976 & 1979' (secondary; contains errors; used for the dentist's 'reasonable degree of dental certainty' and the defence's 'part art and part science', which the 1984 opinion does not quote)";
export const S_TIME = "Time magazine, 1979 coverage of the Miami trial and verdict (secondary)";
export const S_LOCAL10 = "Local10.com (WPLG Miami), 'Ted Bundy convicted of FSU murders in Miami trial 40 years ago', 2019 (secondary) - https://www.local10.com/news/local/miami/ted-bundy-convicted-of-fsu-murders-in-miami-trial-40-years-ago";
export const S_NAS = "National Research Council (National Academy of Sciences), Strengthening Forensic Science in the United States: A Path Forward (2009), on bite-mark comparison";
export const S_PCAST = "President's Council of Advisors on Science and Technology (PCAST), Forensic Science in Criminal Courts: Ensuring Scientific Validity of Feature-Comparison Methods (2016), bite-mark section; summary at forensicresources.org";
export const S_INTERCEPT = "The Intercept, 2016 reporting on bite-mark evidence after PCAST (secondary)";
export const S_NIST = "NIST, Bitemark Analysis: A NIST Scientific Foundation Review, NISTIR 8352 (2022 draft; final March 2023) - nist.gov";
export const S_KOMO = "KOMO News, 2019 (secondary; execution on 24 January 1989 at Florida State Prison)";
export const S_WIKI_FSU = "Florida State University Chi Omega murders, Wikipedia (secondary; the memorial for Margaret Bowman and Lisa Levy) - https://en.wikipedia.org/wiki/Florida_State_University_Chi_Omega_murders";
export const S_NBC = "NBC Miami, 'Tragic Murders on FSU Campus by Serial Killer Ted Bundy Remembered 40 Years Later', 2018 (the campus remembers) - https://www.nbcmiami.com/news/local/Tragic-Murders-on-FSU-Campus-by-Serial-Killer-Ted-Bundy-Remembered-40-Years-Later-469376543.html";
export const S_AP_MEMORIAL = "AP photo caption (Mark Foley), memorial service at Florida State University for Margaret Bowman and Lisa Levy, days after 15 January 1978 (the caption's date, 17 January, is not confirmed and not used; via Alamy stock listing; secondary)";
export const S_ADULT = "Adult record research: every quotation re-checked against the raw FSU slip opinion and briefs, No. 57,772";
export const S_RESEARCH = "Each claim above gives its source and page.";

export const SOURCES = [
  S_OPINION + ". Used for: the events of 15 January 1978 at the house and on Dunwoody Street; the returning student's sighting ('held a club in his right hand, had his left hand on the doorknob') and that 'One of the officers dispatched to the scene took a description of the intruder' from her; the hypnosis of 23 January 1978, 'only on audio-tape', and the holding that it 'did not add to or change her essential description', going to weight not admissibility, with a special concurrence (two justices) that did not join that holding; the photo array (asked 'to select the photograph of the person that resembled the suspect'; newspaper pictures 'did not render the identification procedure impermissibly suggestive'); odontology 'generally recognized by scientists in the relevant fields'; the hair 'could have come from him'; the bar witnesses (two of three women identified him there on the evening of 14 January); the two men who saw him outside his rooming house at about 5 a.m.; joinder ('within a few blocks of each other and within the space of a couple of hours'); the refusal to close pretrial hearings ('well within his discretion'), venue and the ineffective-assistance motion; two death sentences;",
  S_ENC, S_TIME, S_LOCAL10, S_NAS, S_PCAST, S_INTERCEPT, S_NIST, S_KOMO, S_WIKI_FSU, S_NBC, S_AP_MEMORIAL, S_RESEARCH, S_ADULT,
];

// Short, plain topics shown under the title on the menu (derived from the warnings below; never more detail than they give).
export const CONTENT_TOPICS = ["Murder of women", "Bite-mark evidence", "The death penalty"];
export const CONTENT_WARNINGS = [
  "The murder of two young women and attacks on three more, named in plain words only. The case text shows no scene and no images.",
  "Adult record (18+): the court's own wording of the trial record: where the trial was held, the eyewitness identification and the hypnosis, the bite-mark comparison evidence and the argument over it, the gap between the two attacks, and the sentence. It describes no scene and no injury, says nothing about where on a body any mark was, and has no diagram. Only the opinion's words are used, and the passage says where the sources disagree.",
  "The death penalty and a real execution are mentioned factually, without detail.",
  "Recommended for players 18 and over.",
];

// Shared evidence texts (each role uses a subset; `locked` is set per role file).
export const EV = {
  "first-description": { id: "first-description", icon: "person", name: "The returning student's first description",
    desc: "A student came home to the house at about 3 a.m. on 15 January 1978 and saw a man at the front door: he 'held a club in his right hand, had his left hand on the doorknob.' She saw his right profile for several seconds. She woke her roommate and told her what she had seen, and 'One of the officers dispatched to the scene took a description of the intruder' from her that night, a week before any hypnosis. The courts found that her description 'remained substantially consistent' from those first statements on (455 So. 2d 330)." },
  "hypnosis-session": { id: "hypnosis-session", icon: "object", name: "The hypnosis session, 23 January 1978",
    desc: "About a week after the attacks, a police hypnotist hypnotized the returning student. The session was recorded 'only on audio-tape'; there is no video. The trial court found it 'did not materially change' her description, and the Florida Supreme Court majority held it 'did not add to or change her essential description', so it went to the weight of her evidence, not its admissibility. Two justices concurred specially and did not join that rule (455 So. 2d 330)." },
  "photo-array": { id: "photo-array", icon: "person", name: "The photo array, April 1978",
    desc: "About three months after the attacks, an officer showed the returning student a set of photographs and asked her 'to select the photograph of the person that resembled the suspect.' She picked the defendant's photograph. The courts held the identification properly admitted (455 So. 2d 330)." },
  "newspaper-photos": { id: "newspaper-photos", icon: "document", name: "Newspaper pictures seen before the array",
    desc: "Before the April 1978 photo array, the returning student had already seen the defendant's pictures in the newspaper. The defence argued this tainted her pick. The Florida Supreme Court held that it 'did not render the identification procedure impermissibly suggestive' and left its weight to the jury (455 So. 2d 330)." },
  "bite-mark-card": { id: "bite-mark-card", icon: "document", name: "Bite-mark testimony (text record only)",
    desc: "Text record only; the exhibit is not shown. The State's chief forensic dentist, and a second dentist, gave the opinion that a bite mark on one of the women matched the defendant's teeth; the chief expert put it 'to a reasonable degree of dental certainty', and the defence called the method 'part art and part science' (secondary sources). The trial court found odontology 'generally recognized by scientists in the relevant fields', and the Florida Supreme Court upheld the evidence (455 So. 2d 330)." },
  "bitemark-today": { id: "bitemark-today", icon: "document", name: "Bite-mark science, judged today",
    desc: "Later scientific reviews: the National Academy of Sciences report (2009) raised serious doubts about bite-mark comparison; PCAST (2016) found that it lacks foundational validity; a NIST scientific foundation review (2022 draft; final 2023) found limited data to support its key premises. None of this existed in 1979." },
  "hair-evidence": { id: "hair-evidence", icon: "object", name: "The hair comparison",
    desc: "A hair examiner testified that hairs found on a pair of pantyhose in the Dunwoody Street apartment 'had the same characteristics as' the defendant's 'and could have come from him.' Hair comparison of that era could show a hair was consistent with a person, not that it came from him alone (455 So. 2d 330)." },
  "nearby-witnesses": { id: "nearby-witnesses", icon: "person", name: "Witnesses who placed the defendant nearby",
    desc: "Three women testified they were in a bar near the campus on the evening of Saturday 14 January; two identified the defendant as having been there. At about 5 a.m. on 15 January, two men who knew him saw him outside his rooming house, looking toward the campus; he did not answer their greeting. With the eyewitness and the hair, this was evidence independent of the bite mark (455 So. 2d 330)." },
  "joinder-ruling": { id: "joinder-ruling", icon: "document", name: "The Dunwoody Street counts",
    desc: "Later that night a woman was attacked in a duplex apartment on Dunwoody Street nearby; she survived. Those counts were tried together with the counts from the house. The Florida Supreme Court held the joinder proper: the crimes happened 'within a few blocks of each other and within the space of a couple of hours' (455 So. 2d 330)." },
  // W41-A depth pass: exhibits quoted verbatim from the 1984 slip opinion (role swaps in [brackets]); sources in docs/DEPTH_PASS_BUNDY.md.
  "tape-to-jury": { id: "tape-to-jury", icon: "document", name: "The hypnosis tape played to the jury",
    desc: "At a pretrial hearing the defence's expert on hypnosis 'pointed out numerous instances of suggestiveness on the part of the hypnotist.' But 'At the trial proper the defense declined to use its expert, choosing instead to simply play the tape of the hypnosis session for the jury. Thus the circumstances of the hypnosis and the procedure used were fully disclosed to the jury and the defense had every opportunity to attack the credibility of [the returning student] based on the fact that she had been hypnotized' (455 So. 2d 330)." },
  "bitemark-method": { id: "bitemark-method", icon: "document", name: "How the comparison was made",
    desc: "Text record only; nothing is shown. The court records that 'Pursuant to a judge's warrant, law enforcement authorities arranged for the dental expert to take wax impressions and photographs of [the defendant's] teeth. From the wax impressions, actual models of the two rows of teeth were cast.' The expert 'described his technique and his analysis in detail. His materials were exhibited to the jury.' The Florida Supreme Court added that 'the jury is able to see the comparison for itself by looking directly at the physical evidence in the form of photographs and models' (455 So. 2d 330)." },
  "hypnosis-details": { id: "hypnosis-details", icon: "document", name: "The hair and eyebrows under hypnosis",
    desc: "The court records: 'During the hypnosis session, [the returning student] said she had seen brown hair hanging out of the back of the man's ski cap.' And: 'At trial she testified that after the hypnosis session she did not remember seeing the brown hair or eyebrows on the night of the crimes' (455 So. 2d 330)." },
  "hypnosis-prodding": { id: "hypnosis-prodding", icon: "document", name: "The defence expert on the hypnosis session",
    desc: "At a pretrial hearing the defence's hypnosis expert 'pointed out numerous instances of suggestiveness on the part of the hypnotist.' The court records that under hypnosis '[the returning student], after some prodding by the hypnotist, said that she could remember seeing hair hanging out of the back of the cap and that the hair was brown.' The hypnotist then 'told [her] that she would retain her newly discovered memories of these details. This was identified by the defense expert as an improper and dangerous suggestion' (455 So. 2d 330)." },
  "array-details": { id: "array-details", icon: "document", name: "What she was told before the array",
    desc: "The court records that in April 1978 an investigator went to another state 'to conduct a photographic identification array procedure' with her. 'At this time, [the defendant] was in custody. The detective had cautioned [her] to avoid looking at news media photographs as well as news reports to the effect that [the defendant] was a principal suspect.' The court speaks of 'the array of ten photographs' (455 So. 2d 330)." },
  "appeal-rulings": { id: "appeal-rulings", name: "The 1984 appeal: points decided",
    desc: "On 21 June 1984 the Florida Supreme Court affirmed the convictions and both death sentences. It rejected each contested point: the hypnosis, the photo array, the bite-mark evidence, joinder of the Dunwoody counts, the refusal to close pretrial hearings, the venue (moved to Miami at the defence's own request), and the denial of the ineffective-assistance motion without a hearing (455 So. 2d 330)." },
};
export const ev = (id, extra = {}) => ({ ...EV[id], ...extra });

// Remembrance cards (owner decision): written as people, no images (art "bg"), no crime detail.
// Only facts found in the sources read are used; their studies and home towns are NOT verified yet and are left out.
export const REMEMBRANCE_CARDS = [
  { kind: "remembrance", name: "Margaret Bowman", art: "bg",
    note: "21. A student at Florida State University and a member of its Chi Omega chapter. Classmates and friends gathered at a memorial service on campus days later. This file begins with her." },
  { kind: "remembrance", name: "Lisa Levy", art: "bg",
    note: "20. A student at Florida State University and a member of its Chi Omega chapter. Classmates and friends gathered at a memorial service on campus days later. This file begins with her." },
];
export const DEFENDANT_CARD = { kind: "suspect", name: "The defendant", art: "silhouette",
  note: "Charged with the crimes at the house and on Dunwoody Street. No portrait is shown." };

// Shared "What really happened" text. Victims are named here, respectfully; survivors are not named.
export const WHAT_HAPPENED = [
  "In the early hours of 15 January 1978, at the Chi Omega sorority house at Florida State University in Tallahassee, two women were killed and two others were attacked and survived. Margaret Bowman and Lisa Levy, both students, lost their lives. Later that night a woman was attacked in a duplex apartment on Dunwoody Street nearby; she survived.",
  "At the defence's request the trial was moved from Leon County (Tallahassee) to Dade County (Miami), where the trial judge presided; the State's case included two forensic dentists. In late July 1979 (sources print different days) the jury found the defendant, Theodore Bundy, guilty of two counts of first-degree murder, three counts of attempted first-degree murder and two counts of burglary. The judge imposed two death sentences at the end of July 1979.",
  "On 21 June 1984 the Florida Supreme Court affirmed the convictions and sentences (Bundy v. State, 455 So. 2d 330). It held that the hypnosis session did not change the eyewitness's essential description, that the photo array was not impermissibly suggestive, that the bite-mark evidence was properly admitted, that the Dunwoody Street counts were properly tried together, and it rejected the challenge to the refusal to close pretrial hearings, and the challenges to the venue and his counsel. Two justices concurred specially on the hypnosis rule.",
  "Bite-mark science today: the forensic dentist's comparison was a key part of the State's case. Later reviews have judged the method far more harshly than the 1979 court did: the National Academy of Sciences (2009) raised serious doubts, PCAST (2016) found it lacks foundational validity, and a NIST review (2022 draft; final 2023) found limited supporting data. The conviction did not rest on the bite mark alone: it also rested on the eyewitness, the hair comparison and the witnesses who placed him nearby, and it was affirmed on appeal.",
  "In a separate trial in Orlando in 1980 he was convicted of another murder. He was executed at Florida State Prison on 24 January 1989.",
  NAMES_NOTE,
  "Margaret Bowman and Lisa Levy are the reasons this file exists. Remember their names before anything else in it.",
];
export const HISTORY_SOURCES = [S_OPINION, S_ENC, S_TIME, S_LOCAL10, S_NAS, S_PCAST, S_NIST, S_KOMO, S_WIKI_FSU, S_NBC];
export const HISTORY_HEADLINE = "Guilty on all counts - late July 1979; affirmed 21 June 1984";
export const HISTORY_OUTCOME = "A Miami jury found the defendant guilty of two first-degree murders, three attempted first-degree murders and two burglaries. He was sentenced to death. The Florida Supreme Court affirmed in 1984.";

// Comic recap (no real-person bubbles; Jeri only; no gore; no victim images; the defendant only as a silhouette).
export const HISTORY_COMIC = [
  { caption: "Tallahassee, 15 January 1978. At a sorority house at Florida State University, two women were killed and two others were attacked and survived. A woman was attacked nearby later that night.", art: "bg",
    bubble: { speaker: "Jeri", text: "Margaret Bowman. Lisa Levy. Their names first." } },
  { caption: "A student coming home at about three in the morning saw a man at the front door, holding a club. She described him to an officer that night.", art: "evidence:first-description" },
  { caption: "About a week later a police hypnotist hypnotized her. Only an audio recording was made.", art: "evidence:hypnosis-session" },
  { caption: "In April 1978 she picked the defendant's photograph from an array. She had already seen his pictures in the newspaper.", art: "silhouette" },
  { caption: "At trial in Miami, forensic dentists gave their opinion on a bite mark. Hair 'could have come from' the defendant. Other witnesses placed him nearby.", art: "evidence:nearby-witnesses" },
  { caption: "Late July 1979: guilty on all counts. Two death sentences followed. In 1984 the Florida Supreme Court affirmed on every contested point.", art: "evidence:appeal-rulings" },
  { caption: "Today, scientific reviews (2009, 2016, 2022-23) doubt bite-mark comparison. The conviction also rested on the eyewitness, the hair and the witnesses who placed him nearby.", art: "evidence:bitemark-today",
    bubble: { speaker: "Jeri", text: "A strong case can still lean on weak science. Both things go in the file." } },
  { caption: "He was executed on 24 January 1989, after a second conviction in Orlando.", art: "jeri" },
];

export const HISTORY = (framing, realVerdict) => ({
  framing, realVerdict, headline: HISTORY_HEADLINE, outcome: HISTORY_OUTCOME,
  whatHappened: WHAT_HAPPENED.slice(), sources: HISTORY_SOURCES.slice(), comic: HISTORY_COMIC.map(p => ({ ...p })),
  // Shared evidence pool for the comic's "evidence:<id>" art (src/comic.js comicEvidence): each role holds only a
  // subset of EV, so without this some panels fell back to the background. Art only; not added to the court record.
  comicEvidence: Object.values(EV).map(e => ({ ...e })),
});

export const EPILOGUE = [
  "In late July 1979 the real jury found the defendant guilty on all counts, and two death sentences followed. On 21 June 1984 the Florida Supreme Court affirmed, rejecting the challenges to the hypnosis, the photo array, the bite-mark evidence and the joinder of the Dunwoody Street counts.",
  "Bite-mark comparison has since been judged harshly by the National Academy of Sciences (2009), PCAST (2016) and NIST (2022 draft; final 2023). The conviction also rested on the eyewitness, the hair and the witnesses who placed him nearby.",
  "Margaret Bowman and Lisa Levy are remembered at Florida State University. Two other women who were attacked that night, and the woman attacked on Dunwoody Street, survived.",
];

export const CASS = (jokes) => ({ barks: 3, fetches: 2, fetchJokes: jokes || [
  "Cass comes back with a box of the wrong year's court calendars. Not that one. She goes back quietly.",
  "Cass brings a folder from another shelf and sets it down gently. Wrong file. She tries again.",
] });
