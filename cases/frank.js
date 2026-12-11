// CASE (DRAFT): State v. Leo M. Frank, Fulton County Superior Court, Atlanta, Georgia, 28 July - 25 August 1913,
// reviewed as the record stood before the Governor's clemency decision of 1915 (the day, 21 June, is from Famous Trials only: date to verify, so it is not used in player text).
// Role: Jeri and Cass REVIEW THE TRIAL RECORD for the clemency hearing (an investigator-style review, like the
// Governor's own review of the file). The courtroom is a reconstruction; witnesses restate the record.
// Historical facts used (sources below and docs/CASES_RESEARCH.md section 14): Mary Phagan came to the National
// Pencil Company on Saturday 26 April 1913 to collect her pay and was killed in the factory; the night watchman, Newt
// Lee, found her in the basement shortly before 3 a.m. on 27 April. Leo Frank, the factory superintendent, was
// convicted on 25 August 1913 and sentenced to death on 26 August. Appeals failed. Governor John M. Slaton commuted the
// sentence to life imprisonment in 1915 (date to verify; see below). On the night of 16 August 1915 armed men took Frank from the state
// prison farm at Milledgeville, and on the morning of 17 August he was lynched near Marietta. On 11 March 1986 the
// Georgia State Board of Pardons and Paroles granted a posthumous pardon WITHOUT deciding guilt or innocence, because
// the State had failed to protect him (and so his chance to keep appealing) and failed to bring his killers to justice.
// HONESTY NOTE: the game does NOT say who killed Mary Phagan. It does not say Leo Frank was innocent or guilty: no court
// or board ever decided that after 1913, and the 1986 pardon expressly did not. The win ending is what the Governor did:
// the record is marked by doubt, so the death sentence should not stand.
// OFFICIALS BY TITLE (owner policy, as in cases/sutcliffe-common.js): gameplay says "the Solicitor", "the trial judge",
// "the city detective", "the Governor", "the state's biologist". Real names appear only in "What really happened" and
// in sources. Invented wrong claims in officials' mouths carry TEACHING_NOTE.
// SENSITIVITY: Mary Phagan was a child. She is remembered as a person (one remembrance card, no image); her injuries
// are never described. No cause of death is stated anywhere (W31-B); gameplay text says only that she was killed. The
// lynching is stated once, plainly, with no depiction. Antisemitism in the press and the crowd is named as history,
// soberly; no slur is reproduced. The notes found near her used racist language: they are described, never quoted.
// Jim Conley, a Black sweeper questioned for weeks by police in segregated Atlanta, is treated as a witness whose
// statements are tested like anyone's: no caricature, no dialect spelling, and no claim that he was the killer. The
// defence's racist attacks on him at trial are named as history, not repeated. Cass stays quiet and sober.
// All dialogue is a DRAMATIZATION. Statements tagged `dramatization: true` condense or invent wording; short real
// quotations are marked with quotation marks and cited.
// Real-person content: stays "draft" until the Historian check and owner sign-off.
// ADULT PASS (version 2): cases/frank-adult.js (`adult`, `exhibits`; no diagrams). CHILD-VICTIM CASE: `childVictims: true` caps the case file at Summary.
import { adult, diagrams, exhibits } from "./frank-adult.js";

// Gameplay titles. Real names: What really happened and sources only.
export const NAMES = {
  solicitor: "The Solicitor",        // real person not named in this case (scripted with an invented error; standing rule)
  judge: "The trial judge",          // real person not named in this case (scripted with an invented error; standing rule)
  detective: "The city detective",   // composite of the Atlanta city detectives on the case; no one person is portrayed
  governor: "The Governor",          // real: the Governor of Georgia
  biologist: "the state's biologist", // real: Dr Roy Harris (named "Dr. Harris" in the Governor's order)
};
const TEACHING_NOTE = "Teaching note: the mistaken claim you caught is an invented device for this game, not something the real person said.";
const CARD_TEACHING = " A mistaken claim here is an invented device for this game, not something the real person said.";

const S_SLATON = "The Governor of Georgia, clemency decision in the case of Leo M. Frank, dated 1915 (day not verified) (text as reproduced by Famous Trials, Douglas O. Linder): Monteen Stover 'came into Frank's office at 12.04 and remained until 12.10' and 'must have arrived before Mary Phagan'; the elevator shaft; Conley's crocus sack and bed-tick; 'Dr. Harris compared Mary Phagan's hair with that on the lathe under a microscope'; Lemmie Quinn at 'about 12.20'; 'This case has been marked by doubt'; the sentence 'commuted from the death penalty to imprisonment for life' - https://famous-trials.com/leo-frank/35-clemencydecision";
const S_NOTES = "Famous Trials (Douglas O. Linder), the notes found in the basement (their wording is not reproduced here), with excerpts of the Governor's order and the Kansas City Star, 17 January 1915: the two notes found in the basement; the order-blank carbon with the name 'Becker'; testimony that such paper was common in the basement; Conley at first denied he could write (the Star: for eighteen days); he admitted writing the notes and said Frank dictated them - https://www.famous-trials.com/leo-frank/36-notes";
const S_ACCOUNT = "Famous Trials (Douglas O. Linder), 'The Trial of Leo Frank: An Account': the $1.20 pay; Frank's statement to the jury on 18 August 1913; Conley cross-examined for three days and sixteen hours; crowds and the verdict; Frank kept out of the courtroom for the verdict; the trial judge: 'I am not certain of this man's guilt'; Tom Watson; the lynching - https://famous-trials.com/leo-frank/27-home";
const S_CHRON = "Famous Trials, 'The Leo Frank Trial: A Chronology': Newt Lee arrested 27 April; Conley arrested 1 May; Conley admits writing the notes, saying Frank directed him (late May); trial 28 July; verdict 25 August (Frank and his lawyers absent for fear of mob violence); sentence 26 August; Conley sentenced to a year on the chain gang, 24 February 1914; Frank taken and hanged near Marietta 16-17 August 1915; Alonzo Mann's affidavit 4 March 1982; ADL application 4 January 1983; posthumous pardon 11 March 1986 - https://famous-trials.com/leo-frank/28-chronology";
const S_CONLEY = "Famous Trials, trial testimony excerpts of Jim Conley (from Steve Oney, And the Dead Shall Rise, 2003): 'Mr. Frank dictated the notes to me'; cross-examination: 'You lied, didn't you?' 'Yes, sir.'; 'I told some stories, I'll admit.' - https://famous-trials.com/leo-frank/14-excerpts/44-conleytestimony";
const S_EPPS = "Famous Trials, trial testimony excerpts of George Epps: he and Mary Phagan rode the streetcar from 11:50 and got off near the factory at 12:07; she planned to watch the Confederate Day parade with him at 3:00 - https://famous-trials.com/leo-frank/14-excerpts/41-eppstestimony";
const S_LEE = "Famous Trials, trial testimony excerpts of Newt Lee (night watchman): Frank told him on Saturday afternoon to go out and come back later - https://famous-trials.com/leo-frank/14-excerpts/42-leetestimony";
const S_GE = "New Georgia Encyclopedia, 'Leo Frank Case' (secondary): Mary Phagan; Newt Lee; Conley arrested 1 May and 'at least four contradictory affidavits'; held in seclusion for six weeks before trial at the Solicitor General's order; two Justices dissenting: 'Mob law does not become due process of law by securing the assent of a terrorized jury'; the Governor reviewed more than 10,000 pages and visited the factory; antisemitism 'inflamed by Tom Watson'; Alonzo Mann (1982); the 1986 pardon 'Without attempting to address the question of guilt or innocence', 'in recognition of the State's failure to protect the person of Leo M. Frank' and 'as an effort to heal old wounds' - https://www.georgiaencyclopedia.org/articles/history-archaeology/leo-frank-case/";
const S_WIKI = "Leo Frank, Wikipedia (secondary): Stover 12:05-12:10; Quinn 12:20; Lee found her shortly before 3 a.m. on 27 April; Conley's statements (drinking and dice; 24 May, notes dictated on the Friday; then the Saturday and the wardrobe; 29 May, the elevator and $200); the undisturbed waste in the elevator shaft; the hair on the lathe; verdict 25 August 1913 and sentence 26 August; Georgia Supreme Court 17 February 1914; Frank v. Mangum, April 1915; commutation 1915; lynched near Marietta on 17 August 1915; Tom Watson's Jeffersonian; the 1983 refusal ('impossible to decide conclusively the guilt or innocence'); the 1986 pardon (failure to protect him and preserve his right to appeal; failure to bring his killers to justice) - https://en.wikipedia.org/wiki/Leo_Frank";
const S_PHAGAN = "Mary Phagan, Wikipedia (secondary): born 1 June 1899 into a Georgia family of tenant farmers; Marietta, East Point, then Atlanta in 1912; left school at ten to work in a textile mill; from spring 1912 at the National Pencil Company, fitting erasers into metal pencil tips - https://en.wikipedia.org/wiki/Mary_Phagan";
const S_GRAVE = "Famous Trials, 'Mary Phagan's Grave': buried in Citizens' Cemetery, Marietta, Georgia - https://famous-trials.com/leo-frank/37-grave";
const S_ADL = "Anti-Defamation League, 'Seeking Justice: The Pardon of Leo Frank' (pardon dated 11 March 1986; it 'did not exonerate Frank and prove his innocence'; granted for the failure to protect him and bring his murderers to justice) - https://www.adl.org/resources/article/seeking-justice-pardon-leo-frank";
const S_CSM = "Christian Science Monitor, 13 March 1986 (the posthumous pardon, sought after the board's 1983 ruling that new evidence did not prove innocence) - https://www.csmonitor.com/1986/0313/eleo.html";
const S_LII = "Frank v. Mangum, 237 U.S. 309 (argued 25-26 February 1915, decided 19 April 1915; two Justices dissenting) - https://www.law.cornell.edu/supremecourt/text/237/309";
const S_RESEARCH_ADULT = "Adult record sources: Brief of the Evidence, Leo M. Frank v. State of Georgia (archive.org brief-of-the-evidence-leo-m-frank-v-state-of-georgia-1913); Frank v. State, 141 Ga. 243 (static.case.law, Georgia Reports vol. 141, page 243 (opinion text)); Wikipedia, Leo Frank (secondary)";
const S_RESEARCH = "Per-statement sources: secondary and transcribed accounts, not yet checked line by line against the trial brief of evidence";

export default {
  id: "frank-1913",
  tone: "sober", // src/engine.js isSober: no slapstick Cass or MD lines
  status: "signed-off", // signed off by the owner 2026-11-16 ("sign off on all drafts waiting for me"); open items recorded in docs/OWNER_SIGNOFF_SHEET.md
  track: "historical",
  dramatization: true,
  minAge: 18,
  childVictims: true,   // Summary level only everywhere (src/detail.js effectiveLevel; docs/CONTENT_POLICY.md Special cases)
  contentTopics: ["Child victim", "Antisemitism and racism", "Lynching"],
  contentWarnings: [
    "The killing of a girl, Mary Phagan. Because the victim was a child, this case is shown at Summary level only. The Case file's adult record keeps to the trial's contested evidence. No image is shown.",
    "Antisemitism: parts of the press and the crowd in 1913-1915 attacked the accused as a Jew. This is described as history; no slurs are reproduced.",
    "Racism: the case unfolded in segregated Atlanta. Two Black workers were arrested and questioned, and notes found at the scene used racist language (described, never quoted).",
    "A lynching: the accused was taken from prison and lynched in 1915. This is stated once, factually, with no detail or imagery.",
    "Recommended for players 18 and over. Whether Leo Frank was guilty remains contested; the game never says who killed Mary Phagan.",
  ],
  title: "The Pencil Factory Record",
  subtitle: "State v. Leo Frank (1913): the clemency review",
  role: "You review the 1913 trial record for the Governor's clemency hearing, testing whether it can carry a sentence of death.",
  maxPenalties: 5,
  intro: [
    "Atlanta, June 1915, reopened from the archive. Leo Frank, superintendent of the National Pencil Company, was convicted in August 1913 of the murder of Mary Phagan, who worked at his factory. He is to be hanged. Every appeal has failed.",
    "The Governor must decide whether to commute the sentence, and has asked for the whole record. The state's main witness is Jim Conley, the factory sweeper, who gave the police several different accounts before the trial.",
    "Your task is not to name a killer. It is to test the record the jury heard, and to say honestly whether it is sure enough for a sentence of death.",
  ],
  // Comic intro (renderer: src/comic.js). No real person speaks invented words in a bubble; Jeri and Cass are the
  // game's own characters. The cards never state the contradictions.
  introComic: {
    comic: [
      { caption: "ARCHIVED CASE FILE. Atlanta, Georgia, 1913. A trial record, two notes and a time clock. What follows is a reconstruction.", art: "establish", layout: "wide", fx: "archive",
        bubble: { speaker: "Jeri", text: "Before anything else in this file: a girl. Her name was Mary Phagan." } },
      { caption: "Mary Phagan worked at the National Pencil Company, fitting erasers into pencil tips. On Saturday 26 April 1913 she rode the streetcar in to collect her pay. She meant to watch a parade that afternoon.", art: "bg", fx: "archive" },
      { caption: "She never came home. Shortly before 3 a.m. the night watchman, Newt Lee, found her in the factory basement and called the police. Two notes lay nearby, written as if by her, blaming a Black worker. Lee was arrested first.", art: "bg", layout: "tall" },
      { caption: "Leo Frank, the factory superintendent, had paid her that noon. He was arrested on 29 April. On 1 May police arrested Jim Conley, a sweeper. Over the next weeks, under long questioning, Conley gave several different accounts.", art: "witness:conley", fx: "zoom" },
      { caption: "The trial ran from 28 July to 25 August 1913, with crowds outside. Frank was Jewish, a factory manager from the North, and parts of the press and the crowd turned against him for it.", art: "witness:judge", fx: "pan",
        bubble: { speaker: "Cass", text: "Cass keeps her head down and listens." } },
      { caption: "The jury found him guilty. He was sentenced to death. In 1915, after every appeal had failed, the Governor asked for the record.", art: "witness:solicitor" },
      { caption: "In the reconstruction, Jeri reviews that record for the clemency hearing, with Cass at her feet.", art: "jeri", layout: "wide",
        bubble: { speaker: "Jeri", text: "Not to name a killer. To ask whether this record is sure enough to hang a man." } },
    ],
    cards: [
      { kind: "remembrance", name: "Mary Phagan", art: "bg",
        note: "Born on 1 June 1899 into a Georgia family of tenant farmers, she grew up around Marietta and Atlanta and left school at ten to work. From the spring of 1912 she worked at the National Pencil Company. On 26 April 1913 she came in for her week's pay and planned to see a parade with a friend that afternoon. She is buried in Marietta, and she is remembered there. This file begins with her." },
      { kind: "accused", name: "Leo Frank", art: "bg", note: "Superintendent of the National Pencil Company. Convicted in 1913 and sentenced to death; the case turned on one witness's account." },
      { kind: "witness", name: "Jim Conley", art: "witness:conley", note: "The factory sweeper. The state's main witness; he gave the police several different accounts before trial." },
      { kind: "witness", name: NAMES.solicitor, art: "witness:solicitor", note: "Prosecuted the case for the state." + CARD_TEACHING },
      { kind: "witness", name: NAMES.detective, art: "witness:detective", note: "One of the Atlanta city detectives who questioned the witnesses." + CARD_TEACHING },
      { kind: "witness", name: NAMES.judge, art: "witness:judge", note: "Presided at the trial and passed sentence." + CARD_TEACHING },
      { kind: "evidence", name: "The office clock", art: "evidence:stover-clock", note: "Who was in the office, and when, that Saturday noon." },
      { kind: "evidence", name: "The two notes", art: "evidence:notes-paper", note: "Found near Mary Phagan. Who wrote them, and on what paper?" },
      { kind: "evidence", name: "Conley's statements", art: "evidence:conley-statements", note: "What the state's main witness told the police, in order." },
    ],
    sources: [S_PHAGAN, S_EPPS, S_WIKI, S_GE, S_CHRON, S_GRAVE],
    mission: "Jeri and Cass review the 1913 trial record for the Governor's clemency hearing. Press each witness and present the record that does not fit: the task is not to name a killer, but to judge whether the record can carry a sentence of death.",
  },
  tutorialHints: [
    "Press each statement to hear more, then present the record that clashes with it. Start with the Solicitor's account of the timeline.",
    "Cass's Alert Bark tells you if the current statement hides a contradiction. You only get three. A wrong present costs a penalty; five and the review fails.",
    "Two records start out missing; Cass's Fetch can find them, and she has two tries. They are points from the Governor's own review of the record.",
  ],
  adult, diagrams, exhibits,   // adult pass (cases/frank-adult.js)
  sources: [S_RESEARCH_ADULT, S_SLATON, S_NOTES, S_ACCOUNT, S_CHRON, S_CONLEY, S_EPPS, S_LEE, S_GE, S_WIKI, S_LII, S_PHAGAN, S_GRAVE, S_ADL, S_CSM, S_RESEARCH],
  notes: [
    "Contradictions: so2 'Stover proves Frank was away while Mary was there' vs stover-clock (the Governor: Stover 12.04/12.05 to 12.10, 'must have arrived before Mary Phagan'; Epps: off the streetcar at 12:07); so3 'the lathe hair was hers' vs lathe-hair (the Governor: Dr. Harris 'under the impression it was not Mary Phagan's hair', not certain; LOCKED); c2 'I told it the same from the start' vs conley-statements (Wikipedia, Georgia Encyclopedia; trial cross 'You lied, didn't you?' 'Yes, sir.'); c3 'we took her down on the elevator' vs elevator-shaft (the Governor; LOCKED); d1 'Conley hid nothing' vs could-not-write (Famous Trials notes page: denied he could write, eighteen days per the Kansas City Star); d2 'the notes were written in Frank's office on his paper' vs notes-paper (Famous Trials notes page; the Governor); j2 'no doubt' vs judge-doubt (Famous Trials account); j3 'a calm trial' vs absent-at-verdict (Famous Trials account and chronology; Georgia Encyclopedia for the dissent).",
    "UNVERIFIED (kept vague in the text): the exact wording of the Conley affidavits (not read; summaries only), the exact count (sources say 'at least four' and 'one statement and three affidavits'), the date of the first statement, the date of Conley's admission about the notes (24 or 26 May). VERIFIED: Dr Harris's hair finding was NOT heard by the jury (the Governor's order: 'not brought out at the trial'). Frank v. Mangum decided 19 April 1915 (237 U.S. 309, LII); the Famous Trials chronology's 9 April is an error. The 1986 pardon: the quoted clauses are verified against secondary sources; the signed document itself was not seen.",
    "FAIRNESS: Conley is never called the killer. Historians' views (many conclude Frank was wrongly convicted; some point to Conley) appear only in What really happened, labelled as historians' views, with the fact that no court tried Conley for the murder.",
  ],
  cass: {
    barks: 3,
    fetches: 2,
    fetchJokes: [
      "Cass brings back a box of pencil-order blanks from the wrong year and sets it down gently. Not that one. She tries again.",
      "Cass returns with a folded parade programme, looks at Jeri, and quietly goes back to the shelves.",
    ],
  },
  evidence: [
    { id: "stover-clock", name: "Monteen Stover and the office clock",
      desc: "Monteen Stover, a young factory worker, came to Frank's office for her pay and waited there from about 12:05 to 12:10; she did not see Frank. The Governor's review: she 'came into Frank's office at 12.04 and remained until 12.10', and 'looked at the clock'. George Epps, who rode the streetcar with Mary Phagan, said they got off near the factory at 12:07. The Governor concluded that Stover 'must have arrived before Mary Phagan'." },
    { id: "lathe-hair", name: "The state's biologist and the lathe hair", locked: true,
      desc: "The prosecution called witnesses who said hair and stains were found on a lathe in the metal room, near Frank's office, to place the crime on that floor. The Governor's review records that the state's own biologist 'compared Mary Phagan's hair with that on the lathe under a microscope' and 'was under the impression it was not Mary Phagan's hair', though he 'could not be certain of it'. The Governor noted this 'was not brought out at the trial'; it surfaced later, on a motion for a new trial." },
    { id: "conley-statements", name: "Conley's statements, in order",
      desc: "Jim Conley was arrested on 1 May 1913 and questioned many times. First he said he spent that Saturday drinking and shooting dice. In late May (24 May in one account, 26 May in another) he admitted writing the notes and said Frank dictated them on the Friday. Next he said it was the Saturday, and that he hid in a wardrobe. On 29 May he said he helped Frank move her to the basement by the elevator. At trial he told the money story differently again. Cross-examined: 'You lied, didn't you?' 'Yes, sir.' 'I told some stories, I'll admit.'" },
    { id: "elevator-shaft", name: "The elevator shaft", locked: true,
      desc: "At the bottom of the elevator shaft detectives found a deposit left by a person, undisturbed. Conley said he had left it there himself, earlier that day. When the elevator was next run, on the Monday, it crushed it. The Governor's review: this 'demonstrat[ed] that the elevator had not been used since Conley had been there'." },
    { id: "could-not-write", name: "'I can't write'",
      desc: "After his arrest Conley told detectives he could not write. Detectives learned in mid-May that he could; the Kansas City Star (January 1915) put his denial at eighteen days. Only then did he admit the spelling in the notes was his. Letters he later wrote in jail to a woman prisoner, which the Governor said 'tended strongly to show that Conley was the real author of the murder notes', were not before the jury." },
    { id: "notes-paper", name: "The paper of the notes",
      desc: "One note was written on the carbon sheet of an old order blank. Under a magnifying glass it bore the name 'Becker', a former employee who had left in 1912 and had sent old duplicate orders down to the basement to be burned. Officers and a factory witness said such paper and pencils were common in the basement, and a scratch pad lay near the notes. The defence argued the notes were written in the basement, not upstairs." },
    { id: "judge-doubt", name: "The trial judge on the new-trial motion",
      desc: "On 31 October 1913, refusing a new trial, the trial judge said in open court: 'I am not certain of this man's guilt.' He added that he did not have to be convinced: the jury was. In a later letter quoted in the Governor's order he wrote, 'I am still uncertain of Frank's guilt', and said he would ask for the sentence to be commuted to life." },
    { id: "absent-at-verdict", name: "Verdict day",
      desc: "On 25 August 1913, at the trial judge's request, Frank and his lead lawyers were not in the courtroom when the verdict was read, for fear of violence if he were acquitted. Crowds outside cheered the verdict. When the United States Supreme Court rejected his appeal on 19 April 1915, two justices dissented: 'Mob law does not become due process of law by securing the assent of a terrorized jury.'" },
  ],
  witnesses: [
    {
      id: "solicitor",
      name: NAMES.solicitor,
      role: "Prosecuted for the state (title only; see What really happened)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "so1", dramatization: true,
          source: "Frank's statement to the jury and George Epps's evidence, as summarised by Famous Trials (account; Epps excerpts): Mary Phagan came for her $1.20 pay a little after noon and was paid in Frank's office; wording condensed",
          text: "Mary Phagan came in a little after noon for her pay, one dollar and twenty cents. The superintendent paid her himself, in his office. He admits it.",
          press: ["He paid her in his office, he says, and she left. That is his account.", "She came in on the streetcar. Her friend saw her off it near the factory."] },
        { id: "so2", dramatization: true,
          source: "Wikipedia (the prosecution said Frank was in the metal room while Stover waited); Governor's clemency decision, 1915 (Stover 12.04-12.10; 'must have arrived before Mary Phagan'); Epps (12:07); wording condensed",
          text: "Monteen Stover found his office empty from five past twelve to ten past. Where was he? Back in the metal room, with Mary Phagan. Her own clock convicts him.",
          press: ["She waited five minutes and saw nobody.", "An innocent man does not leave his office empty at that moment."],
          contradictedBy: "stover-clock", wrong: "When did Mary Phagan step off the streetcar, and when did Stover arrive?",
          explain: "Stover was in the office from about 12:04 or 12:05, by the clock, until 12:10. Mary Phagan got off the streetcar near the factory at 12:07 by her companion's account, so on the state's own witnesses Stover was there first. The Governor drew exactly that conclusion. An empty office before Mary arrived does not place Frank with her. It does not clear him either; it removes a pillar the prosecution leaned on." },
        { id: "so3", dramatization: true,
          source: "Wikipedia (prosecution witnesses on hair and stains on the lathe); Governor's clemency decision, 1915 (Dr. Harris and the lathe hair); the certainty is dramatized",
          text: "Her hair was found on the lathe in the metal room, steps from his office. That settles where it happened, and who was up there.",
          press: ["Our witnesses say they saw it on the lathe after the murder.", "The metal room is on his floor."],
          contradictedBy: "lathe-hair", wrong: "Did anyone compare that hair with hers? Cass may be able to find the record with Fetch.",
          explain: "The state's own biologist compared the lathe hair with Mary Phagan's under a microscope and was 'under the impression it was not' hers, though not certain. The Governor relied on that. The jury never heard it: the Governor noted it 'was not brought out at the trial'. A point offered to the jury as fixing the place of the crime was doubted by the state's own expert. " + TEACHING_NOTE },
      ],
    },
    {
      id: "conley",
      name: "Jim Conley",
      role: "Factory sweeper; the state's main witness",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "c1", dramatization: true,
          source: S_CONLEY + " ; " + S_NOTES + " (he admitted writing the notes and said Frank dictated them); condensed",
          text: "I wrote those notes. Mr Frank dictated the notes to me, and I wrote what he told me to write.",
          press: ["He told me what to put down, word by word.", "I did what I was told. I was afraid not to."] },
        { id: "c2", dramatization: true,
          source: "Wikipedia and the Georgia Encyclopedia ('at least four contradictory affidavits'); trial cross-examination excerpts (Famous Trials): 'You lied, didn't you?' 'Yes, sir.' The claim is dramatized",
          text: "What I am telling this jury is what I told the detectives from the very first day. I have not changed it.",
          press: ["They asked me the same things over and over.", "I told it the way it was."],
          contradictedBy: "conley-statements", wrong: "What did he tell the police in May, in order?",
          explain: "Conley's account changed again and again: first a day of drinking and dice; then notes dictated on the Friday; then the Saturday; then, he said, moving her down by the elevator; then a different money story at trial. On cross-examination he admitted, 'I told some stories.' Be fair: he was a Black man held and questioned for weeks by police in segregated Atlanta, and frightened people in custody do change their stories. That does not show who killed Mary Phagan. It shows his account could not safely stand alone as proof for a sentence of death. " + TEACHING_NOTE },
        { id: "c3", dramatization: true,
          source: "Wikipedia (Conley's 29 May affidavit: he said he and Frank moved her to the basement by the elevator); Governor's clemency decision, 1915 (the shaft); condensed",
          text: "We took her down to the basement on the elevator, Mr Frank and me. Then I came back up.",
          press: ["Mr Frank ran the elevator.", "That is how she got down there."],
          contradictedBy: "elevator-shaft", wrong: "What was found at the bottom of the elevator shaft? Cass may be able to find it with Fetch.",
          explain: "The deposit Conley said he left in the shaft earlier that day was found undisturbed, and the elevator crushed it the next time it ran, on the Monday. The Governor concluded the elevator had not been used since Conley was there. This is Conley's own account, and the physical record does not fit it. It is a serious doubt about the route the state put to the jury; it is not proof of what did happen." },
      ],
    },
    {
      id: "detective",
      name: NAMES.detective,
      role: "Atlanta city detective (title only; a composite)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "d1", dramatization: true,
          source: S_NOTES + " ; the claim is dramatized",
          text: "Conley was straight with us from his first day in the cell. Once he started talking, he held nothing back.",
          press: ["He answered every question.", "We had no reason to doubt him."],
          contradictedBy: "could-not-write", wrong: "What did Conley first tell detectives about whether he could write?",
          explain: "Conley first told detectives he could not write, and kept that up for about eighteen days until they learned otherwise. Only then did he admit the spelling of the notes was his. The point is not that he was a liar by nature. A frightened man in custody hid the one fact that tied him to the notes, so his statements had to be tested, not simply believed. " + TEACHING_NOTE },
        { id: "d2", dramatization: true,
          source: S_NOTES + " (Becker's name on the carbon; paper common in the basement; scratch pad near the notes); the claim is dramatized",
          text: "Those notes were written upstairs in Frank's office, on paper from his own desk. They ended up in the basement.",
          press: ["Office paper, office pencil.", "Conley says he wrote them up there."],
          contradictedBy: "notes-paper", wrong: "Where did that order-blank paper come from, and where was such paper kept?",
          explain: "One note was on an old order-blank carbon bearing the name of a man who left in 1912 and sent old duplicates down to the basement to be burned. Witnesses said such paper and pencils lay about the basement, and a scratch pad lay near the notes. The paper fits the basement at least as well as the office. " + TEACHING_NOTE },
      ],
    },
    {
      id: "judge",
      name: NAMES.judge,
      role: "Presided at the trial (title only; see What really happened)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "j1", dramatization: true,
          source: "Famous Trials chronology and Wikipedia (sentenced to death on 26 August 1913); wording invented",
          text: "The jury has returned its verdict, and the court has passed sentence. The law has run its course.",
          press: ["The appeals were heard and refused.", "It is not for the court to second-guess a jury."] },
        { id: "j2", dramatization: true,
          source: "Famous Trials account (31 October 1913, refusing a new trial: 'I am not certain of this man's guilt'); the claim is dramatized",
          text: "For my part, I have no doubt about this verdict. None at all.",
          press: ["I have thought about this case a great deal.", "The jury was convinced."],
          contradictedBy: "judge-doubt", wrong: "What did the judge say in open court when he refused a new trial?",
          explain: "Refusing a new trial, the real judge said: 'I am not certain of this man's guilt', and later wrote that he was 'still uncertain' and would ask for the sentence to be commuted. Under the law then, the jury's conviction was enough for the judge to let the verdict stand. But it is a strong sign for the clemency review: the man who heard every witness had doubts. " + TEACHING_NOTE },
        { id: "j3", dramatization: true,
          source: "Famous Trials account and chronology (Frank and his lawyers absent from the verdict for fear of mob violence; cheering crowds); Georgia Encyclopedia (the dissent by two Justices); the claim is dramatized",
          text: "This was a calm trial, free of any pressure from outside the courtroom.",
          press: ["The jury heard the evidence and nothing else.", "Order was kept."],
          contradictedBy: "absent-at-verdict", wrong: "Where were Frank and his lawyers when the verdict was read, and why?",
          explain: "On 25 August 1913, at the trial judge's request, Frank and his lead lawyers were not in the courtroom when the verdict was read, for fear of violence if he were acquitted. Crowds outside cheered the verdict. Two Supreme Court justices later wrote that 'Mob law does not become due process of law by securing the assent of a terrorized jury.' The Governor noted that apart from demonstrations outside there was 'no disorder' in court, but the pressure was real. A trial held under that pressure is a reason for great care before a sentence of death is carried out. " + TEACHING_NOTE },
      ],
    },
  ],
  verdictOptions: [
    { id: "commute", label: "The record is marked by doubt: the death sentence should not stand", result: "win",
      text: "You lay the record before the Governor. The timeline the state relied on puts Stover in the office before Mary arrived; the state's biologist doubted the lathe hair; the elevator shaft does not fit the main witness's account; that witness changed his story many times and admitted it; and the trial judge himself said he was not certain. You do not claim to know who killed Mary Phagan. You say the record is not sure enough to hang a man. In 1915 the real Governor commuted the sentence to life imprisonment, writing: 'This case has been marked by doubt.'" },
    { id: "innocent", label: "The record proves him innocent: set him free", result: "partial",
      text: "You found real doubts, and you are right that the main witness's account cannot carry the case. But doubt is not proof of innocence, and the record you reviewed does not prove who killed Mary Phagan. The real Governor commuted the sentence to life rather than claim more than the record showed. No court or board has ever declared Leo Frank innocent; the 1986 pardon was granted without deciding guilt or innocence." },
    { id: "let-stand", label: "The jury has spoken: let the sentence stand", result: "lose",
      text: "You defer to the verdict and set the doubts aside: the timeline, the hair, the elevator shaft, the changing statements and the judge's own uncertainty. The real Governor did not. He commuted the sentence in 1915. Two months later a mob took Leo Frank from prison and lynched him." },
  ],
  epilogue: [
    "In 1915 the Governor commuted Leo Frank's sentence to life imprisonment, writing: 'This case has been marked by doubt.' There was public fury, and the Governor left Georgia when his term ended.",
    "On the night of 16 August 1915 armed men took Leo Frank from the state prison farm at Milledgeville, and on the morning of 17 August he was lynched near Marietta. No one was ever brought to trial for it.",
    "In 1986 Georgia granted him a posthumous pardon. It did not decide whether he was guilty or innocent; it recognised that the State had failed to protect him, and so his chance to keep appealing, and had failed to bring his killers to justice. Mary Phagan is remembered by name.",
  ],
  // "What really happened" screen. Real names appear here.
  history: {
    framing: "Archived case: Atlanta, 1913-1915. You and Cass review the trial record as it stood before the Governor; what follows is a reconstruction.",
    realVerdict: "commute",
    headline: "Death sentence commuted to life - 1915",
    outcome: "Leo Frank was convicted of the murder of Mary Phagan on 25 August 1913 and sentenced to death. After his appeals failed, the Governor of Georgia commuted the sentence to life imprisonment in 1915. Two months later he was lynched. In 1986 Georgia pardoned him, without deciding guilt or innocence.",
    whatHappened: [
      "Mary Phagan worked at the National Pencil Company in Atlanta. On Saturday 26 April 1913 she came in for her pay and was killed in the factory. Shortly before 3 a.m. on 27 April the night watchman, Newt Lee, found her in the basement and called the police. Two notes near her were written as if by her and blamed a Black worker; Lee, who is Black, was arrested first. Leo Frank, the superintendent, who had paid her that noon, was arrested on 29 April.",
      "Jim Conley, a Black sweeper at the factory, was arrested on 1 May. Over the following weeks, under repeated questioning, he gave a series of statements and affidavits that contradicted one another (the Georgia Encyclopedia counts at least four): first denying any part, then saying he wrote the notes at Frank's dictation on the Friday, then on the Saturday, then that he helped Frank take her down by the elevator. The Solicitor General had him held in seclusion for six weeks before the trial, and he became the state's main witness.",
      "The trial ran in Fulton County Superior Court from 28 July to 25 August 1913. Defence counsel cross-examined Conley for three days; he admitted earlier lies but held to the core of his story. In closing, the defence also attacked him in racist terms; this game does not repeat them. Frank made a statement to the jury denying everything. With crowds outside, Frank and his lead lawyers were, at the judge's request, absent when the verdict was read. He was convicted on 25 August and sentenced to death on 26 August. Refusing a new trial, the trial judge said, 'I am not certain of this man's guilt.'",
      "Frank was Jewish, a factory manager raised in the North. Parts of the press and the crowd turned the case into an attack on him as a Jew, and the publisher Tom Watson's Jeffersonian attacked him in antisemitic terms and later openly urged lynch law. The case alarmed Jewish Americans across the country, and the founding of the Anti-Defamation League in October 1913 was announced with reference to it.",
      "Appeals failed in the Supreme Court of Georgia and, on 19 April 1915, in the United States Supreme Court (Frank v. Mangum). Two Justices dissented: 'Mob law does not become due process of law by securing the assent of a terrorized jury.'",
      "The Governor of Georgia reviewed more than 10,000 pages of the record and visited the factory. In 1915 he commuted the sentence to life imprisonment. His decision set out the Stover timing, the elevator shaft, the lathe hair and Conley's changing accounts, and said: 'This case has been marked by doubt.' Crowds protested, and the Governor left the state when his term ended.",
      "On the night of 16 August 1915 a group of armed men took Leo Frank from the state prison farm at Milledgeville. On the morning of 17 August he was lynched near Marietta, Mary Phagan's hometown. No one was ever brought to trial for it.",
      "In February 1914 Jim Conley was sentenced to a year on the chain gang as an accessory after the fact, for his own admitted part after the crime. He was never tried for her murder. In 1982 Alonzo Mann, who had been Frank's office boy, stated in a sworn affidavit that on that day he had seen Conley alone with her near the basement, and that Conley had threatened him if he spoke. This is Mann's own account, given almost seventy years later and never tested in court. Many historians have since concluded that Frank was wrongly convicted, and some point to Conley. No court ever decided that, and this game does not.",
      "In 1983 the Georgia State Board of Pardons and Paroles refused a pardon, saying it was 'impossible to decide conclusively the guilt or innocence of Leo M. Frank.' On 11 March 1986 it granted a posthumous pardon. The board acted 'without attempting to address the question of guilt or innocence', 'in recognition of the State's failure to protect the person of Leo M. Frank' 'and thereby preserve his opportunity for continued legal appeal of his conviction', 'and in recognition of the State's failure to bring his killers to justice', and 'as an effort to heal old wounds'. The pardon did not declare him innocent.",
      "Gameplay uses titles, not names, for the officials. The state's biologist was Dr Roy Harris. The Solicitor and the trial judge are not named in this case, because the game puts invented mistakes in their mouths; the city detective is a composite.",
      "Mary Phagan is buried in Marietta, Georgia, and she is the reason this file exists. Remember her first.",
    ],
    sources: [S_SLATON, S_ACCOUNT, S_CHRON, S_CONLEY, S_GE, S_WIKI, S_LII, S_PHAGAN, S_GRAVE, S_ADL, S_CSM],
    // Comic recap. One real-person bubble: the Governor's recorded words (S_SLATON). No lynching imagery.
    comic: [
      { caption: "Atlanta, 26 April 1913. Mary Phagan goes to the pencil factory for her week's pay.", art: "bg",
        bubble: { speaker: "Jeri", text: "Mary first. She is the reason this file exists." } },
      { caption: "Her employer, superintendent Leo Frank, is arrested and tried. The state's main witness, Jim Conley, has given the police several different accounts.", art: "witness:conley" },
      { caption: "August 1913. Crowds outside the courthouse. At the judge's request Frank is absent for the verdict: guilty. He is sentenced to death.", art: "witness:judge" },
      { caption: "Parts of the press and the crowd attack him as a Jew. Appeals fail, with two Supreme Court justices dissenting.", art: "bg" },
      { caption: "1915. The Governor of Georgia reviews the record: the clock, the elevator shaft, the hair, the changing statements.", art: "evidence:elevator-shaft",
        bubble: { speaker: "The Governor of Georgia", text: "This case has been marked by doubt." } },
      { caption: "He commutes the sentence to life. On 17 August 1915 a mob lynches Leo Frank near Marietta. No one is tried for it.", art: "bg" },
      { caption: "1986. Georgia pardons him, without deciding guilt or innocence, because the State failed to protect him and to bring his killers to justice.", art: "jeri",
        bubble: { speaker: "Jeri", text: "A doubt the law never resolved. And a girl who is remembered first." } },
    ],
  },
};
