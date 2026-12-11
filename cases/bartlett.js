// CASE (DRAFT): R v Adelaide Bartlett (the Pimlico case), Central Criminal Court (Old Bailey), London, 12-17 April 1886.
// Role: Jeri is a JUNIOR ON THE DEFENCE TEAM. The question is the one the jury asked itself: can the Crown show how
// liquid chloroform came to be in a man's stomach, and by whom it was given? The courtroom is a reconstruction;
// witnesses restate the record.
// Fact source: docs/CASES_RESEARCH.md section 20 ONLY (rows of 20.1 cited as "row N"). Primary source B1: Edward Beal
// (ed.), The Trial of Adelaide Bartlett for Murder (1886), read in full OCR on archive.org; page numbers as printed,
// plus or minus one. B2 (the 1927 Notable British Trials edition) was located but NOT read.
// HISTORY: Adelaide Bartlett was ACQUITTED on 17 April 1886. The win verdict matches history: the Crown could not show
// how or by whom the chloroform was given. She is never shown or implied to be guilty: no method framing, no epilogue
// speculation, and no later medical anecdote. The minister was acquitted on the first day on the judge's
// direction, after the Crown offered no evidence against him; he too is never implied to be guilty. "Blame the minister" is
// deliberately NOT a verdict option.
// COUNSEL BY TITLE (standing names rule, docs/BOARD_LESSONS.md): "Counsel for the Crown" is scripted with invented
// overstatements, so no real Crown counsel is named anywhere in the case (enforced by test/bartlett-names.test.js).
// Named people (Dr Stevenson, the minister, Dr Leach, Dr Green, Dr Murray, the judge) say only what the record
// has them say; their statements are condensed from B1 and cited with pages. Leading defence counsel is named only in
// What really happened and the source title, and is given no invented words.
// SENSITIVITY: the marriage is reduced to "a private arrangement between husband and wife" / "a private disagreement";
// nothing more of it appears anywhere. Edwin Bartlett is remembered as a person; the courtroom play never depicts his death or the medical examination (the adult record states findings
// only as the witnesses gave them). Private witnesses (the landlord's household, the chemists) appear by role only. Her parentage is
// not mentioned.
// Real-person content: stays "draft" until the Historian check and owner sign-off.
// ADULT PASS (version 2): the Case file also carries an adult record (cases/bartlett-adult.js: the room, the body and the findings,
// the doctors' disputes, three redacted exhibit cards, one schematic plan). Rows rated A or B in docs/ADULT_RESEARCH_webster_bartlett.md
// only. 18+, behind the adult gate. The acquittal is stated plainly and no method or guilt is ever implied.
import { adult, diagrams, exhibits } from "./bartlett-adult.js";

// Gameplay titles. Real names: only for people whose words come from the record.
export const NAMES = {
  crown: "Counsel for the Crown",   // real people not named in this case (scripted with invented errors; standing rule)
};
const TEACHING_NOTE = "Teaching note: the mistaken claim you caught is an invented device for this game, not something the real person said.";
const CARD_TEACHING = " A mistaken claim here is an invented device for this game, not something the real person said.";

const B1 = "Edward Beal (ed.), The Trial of Adelaide Bartlett for Murder, held at the Central Criminal Court from Monday, April 12, to Saturday, April 17, 1886, preface by the defence counsel (London: Stevens and Haynes, 1886), archive.org item trialadelaideba00bealgoog - https://archive.org/details/trialadelaideba00bealgoog (printed pages, plus or minus one)";
const S_OPENING = "B1, the first day: the Crown offers no evidence against the minister and the jury acquits him on the judge's direction (pp. 1-2); the opening for the Crown: Edwin Bartlett, 40, a grocer in partnership, and his wife, at Claverton Street, Pimlico (p. 3 and following)";
const S_STEVENSON = "B1, evidence of Dr Thomas Stevenson, Home Office analyst (pp. 204-209, direct; pp. 220-221, cross-examination)";
const S_DYSON = "B1, evidence of the minister (pp. 67-74, the request and the purchases; p. 84, the empty bottles; p. 87, the train window)";
const S_LEACH = "B1, evidence of Dr Alfred Leach, the attending doctor (p. 138, the mouth; pp. 153-154, Mrs Bartlett's statement to him as he reported it)";
const S_MEDICAL = "B1, deposition of Dr Green, read at trial (pp. 129-131); evidence of Dr Montague Murray (p. 195; defence counsel, opening his cross-examination: 'This is new matter')";
const S_VERDICT = "B1, the jury's retirement, its two questions, the verdict and the judge's rebuke of the cheering (p. 312)";

export default {
  id: "bartlett-1886",
  tone: "sober", // src/engine.js isSober: no slapstick Cass or MD lines
  status: "signed-off", // signed off by the owner 2026-11-16 ("sign off on all drafts waiting for me"); open items recorded in docs/OWNER_SIGNOFF_SHEET.md
  track: "historical",
  dramatization: true,
  minAge: 18,
  contentTopics: ["Death by poisoning", "Autopsy findings"],
  background: "courtroom", // no Victorian court background on main yet
  contentWarnings: [
    { summary: "A death: Edwin Bartlett was found dead in his lodgings in January 1886. Liquid chloroform was found in his stomach.",
      record: "A death: Edwin Bartlett was found dead in his lodgings in January 1886. The Case file's adult record gives the room, the body as the witnesses described it and the doctors' findings, in plain clinical words from the 1886 trial report.",
      full: "A death: Edwin Bartlett was found dead in his lodgings in January 1886. The Case file's adult record gives the room, the body as the witnesses described it, the notes of the examination after death, the stomach findings and what the doctors disputed, in plain clinical words from the 1886 trial report, with a schematic plan and redacted exhibit cards. There are no wounds in this case." },
    "A real woman was tried for murder and ACQUITTED. A real man was charged with her and acquitted on the first day. Neither is shown or implied to be guilty, and the record never settles how the chloroform came to be there.",
    "Autopsy findings, stated as the doctors gave them, with their disagreements.",
    "A private arrangement in the marriage was discussed at the trial. It is mentioned only in those words and never described.",
    "For players 18 and over.",
  ],
  title: "The Bottle on the Mantelpiece",
  subtitle: "R v Adelaide Bartlett (1886): the defence",
  role: "You are a junior on the defence team, testing whether the Crown can show how, and by whom, the chloroform was given.",
  maxPenalties: 5,
  intro: [
    "London, April 1886, reopened from the archive. Adelaide Bartlett is on trial at the Old Bailey for the murder of her husband, Edwin, who died in the night of 31 December 1885 at their lodgings in Pimlico.",
    "Liquid chloroform was found in his stomach. No one saw how it came to be there. On the first day the Crown offered no evidence against the man charged with her, the minister, and the jury acquitted him; he is now a witness for the Crown.",
    "You are a junior for the defence. Your task is not to say what happened in that room. It is to test whether the Crown can show how the chloroform was given, and by whom.",
  ],
  // Comic intro (renderer: src/comic.js). No real person speaks invented words in a bubble; Jeri and Cass are the
  // game's own characters. The cards never state the contradictions.
  introComic: {
    comic: [
      { caption: "ARCHIVED CASE FILE. London, 1886. A trial report, a medicine bottle and a question no one could answer. What follows is a reconstruction.", art: "establish", layout: "wide", fx: "archive",
        bubble: { speaker: "Jeri", text: "Before the evidence: a man of this city. His name was Edwin Bartlett." } },
      { caption: "Edwin Bartlett was a London grocer, in partnership with a Mr Baxter. He lived with his wife, Adelaide, in lodgings in Claverton Street, Pimlico.", art: "bg", fx: "archive" },
      { caption: "He died in the night of 31 December 1885. Liquid chloroform was found in his stomach. Adelaide Bartlett and a minister, were charged with murder.", art: "bg", layout: "tall" },
      { caption: "On the first day the Crown offered no evidence against the minister. On the judge's direction the jury found him not guilty, and he became a witness for the Crown.", art: "witness:dyson", fx: "pan" },
      { caption: "The Crown's case rests on its expert, the Home Office analyst Dr Thomas Stevenson: the chloroform was swallowed, in a large dose.", art: "witness:stevenson" },
      { caption: "The accused: Adelaide Bartlett. She does not give evidence; her account reaches the court only through others.", art: "silhouette",
        bubble: { speaker: "Cass", text: "Cass lies down quietly under the defence table." } },
      { caption: "In the reconstruction, Jeri is a junior for the defence, with Cass at her feet.", art: "jeri", layout: "wide",
        bubble: { speaker: "Jeri", text: "Not what happened in that room. Whether the Crown can prove how." } },
    ],
    cards: [
      { kind: "remembrance", name: "Edwin Bartlett, 40", art: "bg",
        note: "A London grocer who built up a business in partnership with a Mr Baxter. He lived with his wife, Adelaide, in rooms in Claverton Street, Pimlico. This file begins with him." },
      { kind: "accused", name: "Adelaide Bartlett", art: "silhouette", note: "His wife. Charged with his murder. She did not give evidence herself." },
      { kind: "witness", name: "The minister", art: "witness:dyson", note: "A minister. Charged with her, acquitted on the first day, then called by the Crown." },
      { kind: "witness", name: "Dr Thomas Stevenson", art: "witness:stevenson", note: "The Home Office analyst. The Crown's expert on chloroform." },
      { kind: "witness", name: NAMES.crown, art: "witness:crown", note: "Prosecuted for the Crown (title only)." + CARD_TEACHING },
      { kind: "evidence", name: "The doctor's note on the mouth", art: "evidence:leach-mouth", note: "What the attending doctor noticed at the mouth." },
      { kind: "evidence", name: "The chemists' registers", art: "evidence:poison-register", note: "Who bought the chloroform, where, and with what reason given?" },
      { kind: "evidence", name: "The analyst on cross-examination", art: "evidence:stevenson-cross", note: "What the Crown's expert said when the defence asked him how." },
    ],
    sources: [B1, S_OPENING, S_STEVENSON],
    mission: "Jeri and Cass sit with the defence. Press each speaker and present the record that does not fit: the task is not to say what happened, but to test whether the Crown can show how, and by whom, the chloroform was given.",
  },
  tutorialHints: [
    "Press each statement to hear more, then present the record that clashes with it. Start with the Crown's opening.",
    "Cass's Alert Bark tells you if the current statement hides a contradiction. You only get three. A wrong present costs a penalty; five and the defence collapses.",
    "Two records start out missing; Cass's Fetch can find them, and she has two tries: Dr Green's deposition and the chemists' registers.",
  ],
  sources: [B1, S_OPENING, S_STEVENSON, S_DYSON, S_LEACH, S_MEDICAL, S_VERDICT],
  adult, diagrams, exhibits,   // adult pass (cases/bartlett-adult.js)
  notes: [
    "Contradictions (row numbers: docs/CASES_RESEARCH.md 20.1; contradiction numbers: 20.2): cr2 'the smell at the mouth' vs leach-mouth (row 14; contradiction 1); cr3 'the throat shows its passage' vs green-note (rows 20-21; contradiction 1; LOCKED); cr4 'the books know such cases' vs stevenson-precedent (row 25; contradiction 3); cr5 'the secret purchase points only to her' vs poison-register (rows 1-2, 7-9; contradiction 6; LOCKED; the register page is an INVENTED PROP based on the minister's own evidence); st3 'no great difficulty' vs stevenson-cross (rows 24, 26-27; contradiction 2); dy1 'to give him sleep' vs leach-account (rows 3-4, 16-17; contradiction 4, framed as: both reported reasons describe a handkerchief, i.e. breathing, not swallowing).",
    "UNVERIFIED (kept labelled or vague in the text): that the accused could not give evidence on oath in 1886 is background from the dossier, NOT from B1 (dossier 20, limit c); OCR page numbers are plus or minus one; the 1927 Notable British Trials edition (B2) was not read; what became of Mrs Bartlett and the minister after the trial is not in the sources read and is not stated; Dr Green's first name is not given. The chemists' register page and the toxicology book in the scene are invented props, labelled as such.",
    "FAIRNESS: neither Adelaide Bartlett nor the minister is implied guilty; the foreman's words about suspicion are quoted only as part of the exact verdict wording, followed by the verdict. The marriage appears only as 'a private arrangement between husband and wife'. No later anecdote about how anything was done is used.",
  ],
  cass: {
    barks: 3,
    fetches: 2,
    fetchJokes: [
      "Cass brings back a Putney shop's ordinary day-book, full of soap and candles, and sets it down gently. Not that one. She goes back to the shelves.",
      "Cass returns with the analyst's chapter on inhalation, looks at Jeri, and quietly tries again.",
    ],
  },
  evidence: [
    { id: "leach-mouth", name: "Dr Leach: the mouth", icon: "person",
      desc: "Dr Alfred Leach, the attending doctor. In evidence he said: 'The mouth had no odour whatever.' (B1 p. 138.)" },
    { id: "green-note", name: "Dr Green's deposition", icon: "document", locked: true,
      desc: "Dr Green's deposition, read at the trial, on the medical examination: 'I noticed the pharynx was quite natural, and the upper part of the oesophagus.' (B1 pp. 130-131.) At the trial Dr Montague Murray, for the Crown, said 'the lower part of the gullet was just in the same condition as the adjoining part of the stomach', and agreed that the irritant had been taken through the gullet; cross-examining, defence counsel called this 'new matter'. (B1 pp. 194-195.)" },
    { id: "stevenson-precedent", name: "The analyst on precedent", icon: "document",
      desc: "Cross-examined, Dr Thomas Stevenson, the Home Office analyst, was asked whether, so far as he could judge, there had ever been such a case (murder by liquid chloroform). He answered: 'I know of none.' (B1 p. 209.)" },
    { id: "stevenson-cross", name: "The analyst on cross-examination", icon: "document",
      desc: "Cross-examined on pouring liquid chloroform down the throat of a sleeping man, Dr Stevenson called it a 'delicate' operation: 'I should be afraid of pouring it down the windpipe'. It was 'an operation which would often fail, and might often succeed'. He also said liquid chloroform is 'sweet and burning'. (B1 pp. 206, 220-221.)" },
    { id: "poison-register", name: "The chemists' registers (reconstruction)", icon: "document", locked: true,
      desc: "A reconstructed register page (an invented prop, based on the minister's own sworn evidence). He bought chloroform at three shops; to the chemists he gave the reason 'For taking out grease stains.' 'There were four bottles altogether', which he poured into one medicine bottle, and he said: 'I had thrown them away on Wandsworth Common on the way to Tooting.' On the first day the Crown said there was 'no case to be submitted to the Jury upon which we could properly ask them to convict [the minister]', and the jury found him 'Not Guilty'. (B1 pp. 1-2, 72-74, 84.)" },
    { id: "leach-account", name: "Dr Leach: what she told him", icon: "document",
      desc: "Dr Leach reported Mrs Bartlett's statement to him. She said she had meant to use the chloroform on a handkerchief, to settle a private disagreement between husband and wife (the game's wording; B1 p. 153). He told her the plan would have failed: 'he would have resisted, a struggle would have ensued'. She said that on 31 December 'I brought the chloroform to him and gave it to him', and he put it on the mantelpiece; then 'she fell asleep, sitting in the chair where she always slept'. All of this is her account as the doctor reported it. (B1 pp. 153-154.)" },
  ],
  witnesses: [
    {
      id: "crown",
      name: NAMES.crown,
      role: "Prosecuted for the Crown (title only; see What really happened)",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "cr1", dramatization: true,
          source: S_OPENING + " ; " + S_STEVENSON + " (liquid chloroform in the stomach, pp. 204-205); wording invented",
          text: "Edwin Bartlett died in the night of 31 December 1885, in his own lodgings in Pimlico. Liquid chloroform was found in his stomach. Those are the facts.",
          press: ["The Home Office analyst will tell you how much.", "The only question is how it came to be there, and the Crown will answer it."] },
        { id: "cr2", dramatization: true,
          source: S_LEACH + " (p. 138); the overstatement is invented",
          text: "When the doctor came, the smell of chloroform at the mouth told him at once what had happened.",
          press: ["A strong drug leaves a strong smell.", "The doctor knew it the moment he came in."],
          contradictedBy: "leach-mouth", wrong: "What did the attending doctor actually say about the mouth?",
          explain: "The attending doctor said the opposite: 'The mouth had no odour whatever.' The Crown's case was that a large dose was swallowed, yet the first doctor in the room noticed nothing at the mouth. That is the start of the defence's question: if it was given by mouth, why was there no sign of it there? " + TEACHING_NOTE },
        { id: "cr3", dramatization: true,
          source: S_MEDICAL + " ; " + S_STEVENSON + " ('sweet and burning', p. 206); the overstatement is invented",
          text: "A burning liquid, swallowed in a large dose. The throat bears the marks of its passage plainly, from the mouth all the way down.",
          press: ["Our medical witnesses examined it.", "No one swallows a burning liquid without a trace."],
          contradictedBy: "green-note", wrong: "What did Dr Green's deposition say about the throat? Cass may be able to find it with Fetch.",
          explain: "Dr Green's deposition says the pharynx and the upper gullet were 'quite natural'. A Crown doctor, Dr Murray, said the lower gullet looked like the stomach, and the defence objected that this was new matter at trial. But the mouth had no smell and the upper throat was natural, though the analyst himself called liquid chloroform 'sweet and burning'. The record does not show the passage the Crown describes. " + TEACHING_NOTE },
        { id: "cr4", dramatization: true,
          source: S_STEVENSON + " (p. 209: 'I know of none.'); the overstatement is invented",
          text: "Pouring liquid chloroform into a sleeping man is a method the medical books know well. There are cases enough.",
          press: ["Any experienced man will tell you so.", "The method is no mystery."],
          contradictedBy: "stevenson-precedent", wrong: "What did the Crown's own analyst say when asked for a recorded case?",
          explain: "The Crown's own expert, asked for any recorded case of murder by liquid chloroform, said: 'I know of none.' The Crown's theory needed a method with no known precedent. That does not prove it could not happen; it means the jury could not lean on experience to fill the gap in the evidence. " + TEACHING_NOTE },
        { id: "cr5", dramatization: true,
          source: S_DYSON + " ; " + S_OPENING + " (pp. 1-2); the overstatement is invented",
          text: "And the chloroform was bought in secret, under a false pretext, and the bottles thrown away. That secrecy points one way only: to the prisoner.",
          press: ["Innocent people do not buy poison with a lie.", "The minister will tell you all about the bottles."],
          contradictedBy: "poison-register", wrong: "Who bought the chloroform, and what reason was given? Cass may be able to find the register with Fetch.",
          explain: "By his own evidence it was the minister who bought the chloroform, gave the chemists the reason 'grease stains', and threw the empty bottles away. That is his own admitted conduct, and nothing more. The Crown offered no evidence against him and the jury acquitted him on the first day; it was not the defence's case that he did anything to Edwin Bartlett, and this game does not suggest it. The purchase shows a bottle came into the house. It does not show how, or by whom, any of it was given. Secrecy in the buying proves nothing against either of them. " + TEACHING_NOTE },
      ],
    },
    {
      id: "stevenson",
      name: "Dr Thomas Stevenson",
      role: "Home Office analyst; witness for the Crown",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "st1", dramatization: true,
          source: S_STEVENSON + " (pp. 204-206); condensed",
          text: "Liquid chloroform was found in the stomach. He must have swallowed a large dose.",
          press: ["'he must have swallowed a large dose' (p. 205).", "Liquid chloroform is 'sweet and burning' (p. 206)."] },
        { id: "st2", dramatization: true,
          source: S_STEVENSON + " (p. 208); condensed",
          text: "Could a person be made insensible by breathing it while asleep? Yes, if the person is soundly asleep.",
          press: ["'Yes, if the person is soundly asleep.' (p. 208)", "That is inhalation, by breathing (p. 208)."] },
        { id: "st3", dramatization: true,
          source: S_STEVENSON + " (pp. 206-207: 'Yes ; no great difficulty. I said insuperable.'; cross-examination, pp. 220-221); condensed",
          text: "Pouring it down the throat of a man in sleep? 'Yes ; no great difficulty. I said insuperable.'",
          press: ["'Yes ; no great difficulty.' (pp. 206-207)", "'I said insuperable.' (p. 207)"],
          contradictedBy: "stevenson-cross", wrong: "What did he say about the same operation when the defence cross-examined him?",
          explain: "This is not a lie: it is the same expert's fuller answer. In chief he first said 'not any insuperable difficulty' and moved to 'no great difficulty'. Cross-examined, he called it 'delicate', said he 'should be afraid of pouring it down the windpipe', and that it would 'often fail, and might often succeed'. A method that would often fail, with a burning liquid and a risk of the windpipe, is not a method the Crown has shown was used. Taking 'no great difficulty' at face value is how the defence loses." },
      ],
    },
    {
      id: "dyson",
      name: "The minister",
      role: "Minister; acquitted on the first day; witness for the Crown",
      dramatization: true,
      likesDogs: false,
      statements: [
        { id: "dy1", dramatization: true,
          source: S_DYSON + " (p. 70); " + S_LEACH + " (p. 153); condensed",
          text: "She asked me to get some chloroform. She said she wanted it to soothe her husband, to give him sleep, and that she sprinkled it on a handkerchief.",
          press: ["'she wanted it to soothe her husband, to give him sleep' (p. 70)", "She said the doctor 'would not entrust her with it' (p. 70)."],
          contradictedBy: "leach-account", wrong: "What reason did she give the attending doctor for having the chloroform?",
          explain: "To the minister the reason was sleep; to Dr Leach, a private disagreement between husband and wife. The two reports differ, and that matters. But both reach the court second-hand, and she did not give evidence herself. And look at what both reports share: a handkerchief. Both describe breathing it in, not swallowing it. Neither account explains liquid chloroform in the stomach, which was the whole question. the minister is reporting what he says he was told; nothing here shows he is lying." },
        { id: "dy2", dramatization: true,
          source: S_DYSON + " (pp. 72-74, 84); condensed",
          text: "I bought it at three shops. To the chemists I gave the reason 'For taking out grease stains.' There were four bottles altogether, and I poured them into one medicine bottle.",
          press: ["'For taking out grease stains.' (p. 73)", "'I had thrown them away on Wandsworth Common on the way to Tooting.' (p. 84)"] },
        { id: "dy3", dramatization: true,
          source: S_DYSON + " (p. 87); condensed",
          text: "Afterwards I asked her what had become of it. She told me she had thrown the bottle 'Out of the carriage window as she was coming from London.'",
          press: ["'Out of the carriage window as she was coming from London.' (p. 87)", "That was her account to me of 6 January (p. 87)."] },
      ],
    },
  ],
  verdictOptions: [
    { id: "not-guilty", label: "The Crown cannot show how or by whom the chloroform was given: not guilty", result: "win",
      text: "You and your leader put it to the jury: the mouth had no smell; the upper throat was natural; the Crown's own expert called the method 'delicate', said it would often fail, and knew of no case. Suspicion is not proof. On 17 April 1886 the real jury returned. The foreman said: 'although we think grave suspicion is attached to the prisoner, we do not think there is sufficient evidence to show how or by whom the chloroform was administered.' The verdict: Not Guilty." },
    { id: "no-difficulty", label: "The expert said 'no great difficulty': the Crown has proved its case", result: "lose",
      text: "You let the analyst's first answer stand. On cross-examination the same expert called the method 'delicate', feared for the windpipe, said it would often fail, and knew of no recorded case. The real jury found that the evidence did not show how or by whom the chloroform was given, and acquitted." },
    { id: "innocent", label: "The evidence proves she had nothing to do with his death", result: "partial",
      text: "You found the gaps in the Crown's case, and the jury agreed: Not Guilty. But a defence that claims more than the record shows is weaker for it. The jury did not say what happened; it said the evidence could not show how or by whom the chloroform was given. Doubt is not proof of innocence, and it is not guilt." },
  ],
  epilogue: [
    "On 17 April 1886 the jury retired at seven minutes to three, came back with two questions of fact (when the landlord's household went to bed, and whether Dr Leach searched one drawer or two), and retired again.",
    "The foreman gave the verdict: 'although we think grave suspicion is attached to the prisoner, we do not think there is sufficient evidence to show how or by whom the chloroform was administered.' Not Guilty. The court cheered, and the judge rebuked it: 'This conduct is an outrage.'",
    "Adelaide Bartlett was acquitted, as the minister had been on the first day. Edwin Bartlett, a London grocer of 40, is remembered by name.",
  ],
  // "What really happened" screen. Real names appear here except for Crown counsel, who is scripted with invented errors.
  history: {
    framing: "Archived case: London, 1886. You and Cass sit with the defence at the Old Bailey; what follows is a reconstruction from the trial report.",
    realVerdict: "not-guilty",
    headline: "Not Guilty - 17 April 1886",
    outcome: "Adelaide Bartlett was acquitted of the murder of her husband, Edwin, on 17 April 1886. The jury said the evidence did not show how or by whom the chloroform was given. The minister, charged with her, had been acquitted on the first day after the Crown offered no evidence against him.",
    whatHappened: [
      "Edwin Bartlett, 40, was a London grocer in partnership with a Mr Baxter. He and his wife, Adelaide, lived in lodgings in Claverton Street, Pimlico. He died in the night of 31 December 1885. Liquid chloroform was found in his stomach.",
      "Adelaide Bartlett and a minister, were charged with murder. The trial opened at the Central Criminal Court on 12 April 1886 before the trial judge. A QC defended Mrs Bartlett. On the first day the Crown told the court there was 'no case to be submitted to the Jury upon which we could properly ask them to convict [the minister]'; on the judge's direction the jury found him 'Not Guilty', and he became a witness for the Crown.",
      "The minister said she had asked him to buy chloroform 'to soothe her husband, to give him sleep', to be used on a handkerchief. He bought it at three shops, told the chemists it was 'For taking out grease stains', poured four bottles into one, and threw the empties away on Wandsworth Common. She later told him she had thrown the bottle from a train window. That was his own account, given on oath; he was not on trial for any of it.",
      "Dr Alfred Leach, the attending doctor, said 'The mouth had no odour whatever.' He also reported what Mrs Bartlett told him: that she had meant to use the chloroform on a handkerchief to settle a private disagreement, a private arrangement between husband and wife that this game does not describe further; that on 31 December she gave the bottle to Edwin, who put it on the mantelpiece; and that she fell asleep in her chair.",
      "The Crown's case rested on the Home Office analyst, Dr Thomas Stevenson: 'he must have swallowed a large dose' of a liquid that is 'sweet and burning'. Dr Green's deposition found the pharynx and upper gullet 'quite natural'; Dr Montague Murray, for the Crown, said the lower gullet looked like the stomach, which defence counsel called 'new matter'. Asked about pouring it down a sleeping man's throat, Dr Stevenson first said 'not any insuperable difficulty', then 'no great difficulty'. Cross-examined, he called it 'delicate', feared 'pouring it down the windpipe', said it 'would often fail, and might often succeed', and, asked for any recorded case of murder by liquid chloroform, said: 'I know of none.'",
      "Mrs Bartlett did not give evidence. (That the accused could not then testify on oath is background, not from the trial report read for this case.) Her account reached the court only through Dr Leach and the minister.",
      "On 17 April the jury retired at seven minutes to three, asked when the landlord's household went to bed and 'whether Dr. Leach searched one drawer or two', retired again, and returned at five. The foreman said: 'although we think grave suspicion is attached to the prisoner, we do not think there is sufficient evidence to show how or by whom the chloroform was administered.' The verdict was Not Guilty. When the court cheered, the trial judge said: 'This conduct is an outrage.'",
      "The verdict stands: Adelaide Bartlett was acquitted, and so was the minister. Neither was ever found guilty of anything concerning Edwin Bartlett's death, and this game does not suggest otherwise. What became of them afterwards is not covered by the sources read for this case.",
      "Gameplay uses a title, not a name, for Crown counsel. 'Counsel for the Crown' is not named in this case, because the game puts invented overstatements in that mouth. Dr Stevenson, the minister and Dr Leach say only what the trial report has them say. Private witnesses appear by role only.",
      "Edwin Bartlett, a London grocer of 40, is the reason this file exists. Remember him first.",
    ],
    sources: [B1, S_OPENING, S_STEVENSON, S_DYSON, S_LEACH, S_MEDICAL, S_VERDICT],
    // Comic recap. Real-person bubbles: recorded words only (Dr Stevenson p. 209; the foreman p. 312). No bedside scene, no
    // medical examination, no administration of anything.
    comic: [
      { caption: "Pimlico, the last night of 1885. Edwin Bartlett, a London grocer, at home in his lodgings.", art: "bg",
        bubble: { speaker: "Jeri", text: "Edwin Bartlett first. He is the reason this file exists." } },
      { caption: "Liquid chloroform is found in his stomach. His wife and a minister are charged. On day one the Crown drops the case against the minister; the jury acquits him.", art: "witness:dyson" },
      { caption: "The attending doctor: 'The mouth had no odour whatever.' Another doctor's deposition: the upper throat 'quite natural'.", art: "evidence:leach-mouth" },
      { caption: "The Crown's analyst is asked for any recorded case of murder by liquid chloroform.", art: "witness:stevenson",
        bubble: { speaker: "Dr Thomas Stevenson", text: "I know of none." } },
      { caption: "17 April 1886. After two questions of fact, the jury returns.", art: "silhouette",
        bubble: { speaker: "The foreman of the jury", text: "We do not think there is sufficient evidence to show how or by whom the chloroform was administered." } },
      { caption: "The verdict, after the foreman's words: Not Guilty. The minister had been acquitted on the first day.", art: "jeri" },
      { caption: "Suspicion is not proof. The Crown had to show how, and could not.", art: "jeri",
        bubble: { speaker: "Jeri", text: "A doubt the evidence never closed. And a grocer from Pimlico, remembered first." } },
    ],
  },
};
