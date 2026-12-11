// CASE (FICTION, DRAFT): The Cold Room. An ORIGINAL mystery, not based on real events.
// Fourth Harrowmere case, after "The Ledger Killings" (cases/ledger.js), "The Second Gavel" (cases/fiction2.js) and
// "The Verdict Machine" (cases/fiction3.js). Surety, the guilt-score app, has been switched off. Its servers must be
// copied as evidence for Dr Voss's tampering trial before they are destroyed, and on the last night the engineer doing
// the copying dies in the sealed server vault. The police charge Ezra Pell, the young man Surety once ranked at 97.
// Pay-off of fiction3: Voss typed Pell's 97, but somebody ASKED her to. This case finds out who.
// The player is the DEFENCE (Jeri, with Cass). Two layered chains of contradictions:
//   1. the gas came from the lobby console (Mott) -> the console sealed the door after Pell left (Ash 1) ->
//      the guard was not at his console, sent away by a phone call (Ash 2, whose PRESS reveals the call) ->
//      the call came from the viewing room (Marchbank 1) -> the console key was his (Marchbank 2).
//   2. the engineer had found something new, a "requester" field (Voss 1) -> the requester was the Deputy
//      Commissioner, including the request that named Pell (Voss 2).
// No characters, names or text from any existing work are used. Nothing supernatural happens.
// Content: the death is mentioned, never shown (she could not get out of a sealed room in time); the killer is not admired.
import { adult, diagrams, exhibits } from "./fiction4-adult.js";   // adult pass (FICTION): case file, schematic plan, body diagram, exhibit cards
const SRC = "Original fiction";
// Graphic-novel INTRO ("what we know so far"), shown before play. Exposed as the top-level key `introComic`
// ({ comic, cards, mission }) for the comic renderer; `intro` stays the courtroom narration array, untouched.
// All bubbles are dramatization (original fiction). No bodies shown, no spoilers in card notes.
const INTRO_COMIC = {
  comic: [
    { caption: "Harrowmere, three months after the Verdict Machine. Surety is switched off. Its servers wait in a sealed basement vault on Kestrel Quay, the staff call it the Cold Room, to be copied as evidence before they are destroyed.", art: "establish", layout: "wide", fx: "pan" },
    { caption: "On the last night a forensic engineer, Tamsin Rook, went into the Cold Room to make that copy. At 23:40 the vault's fire-suppression gas was released with the door sealed. She did not get out in time.", art: "bg", layout: "tall", fx: "archive" },
    { caption: "Superintendent Mott has a door log and a set of fingerprints. After Surety, he says, he only trusts records now.", art: "witness:mott",
      bubble: { speaker: "Supt. Mott", text: "No scores this time. Prints. Logs. Proper police work." } },
    { caption: "Mr Ash lost his Council House post after the inquest. He keeps the night desk at Kestrel Quay now, beside the security console.", art: "witness:ash",
      bubble: { speaker: "Mr Ash", text: "I saw his face this time. Not a hood. His face." } },
    { caption: "Dr Imelda Voss, waiting for her own trial, says the drives held nothing the court did not already know. Deputy Commissioner Ivo Marchbank watched the copying for the Police Commission.", art: "witness:marchbank",
      bubble: { speaker: "Dep. Commissioner Marchbank", text: "The city has had enough of doubt. Let it end." } },
    { caption: "The accused is Ezra Pell. The machine named him once. Now the papers name him again, and this time there is no number to blame.", art: "aide",
      bubble: { speaker: "MD", text: "Same client, same crowd, same front page. Different liar, I'd bet." } },
    { caption: "Cass sniffs the hem of Pell's coat, sneezes, and sits down firmly on Jeri's foot. Her verdict is in.", art: "cass",
      bubble: { speaker: "Cass", text: "Arf. (Cass would like to see the Cold Room.)" } },
    { caption: "This is what you're about to do.", art: "jeri", layout: "wide", fx: "zoom",
      bubble: { speaker: "Jeri", text: "Last time a machine named him. This time it's people. People can be cross-examined." } },
  ],
  cards: [
    { kind: "suspect", name: "Ezra Pell", note: "Your client, 23. The protester Surety once ranked at 97. He was the public observer on the night of the copying." },
    { kind: "witness", name: "Superintendent Halloran Mott", art: "witness:mott", note: "Leads the case. Burned once by Surety, he now swears by door logs and fingerprints." },
    { kind: "witness", name: "Mr Dobbin Ash", art: "witness:ash", note: "Night guard at Kestrel Quay. His desk holds the building's security console." },
    { kind: "witness", name: "Dr Imelda Voss", art: "witness:voss", note: "Surety's maker, awaiting trial for tampering. Testifies from custody." },
    { kind: "witness", name: "Deputy Commissioner Ivo Marchbank", art: "witness:marchbank", note: "The Police Commission's observer at the copying. Says he sat upstairs and read." },
    { kind: "evidence", name: "Cold Room door log", art: "evidence:vault-log", note: "The vault door records every card in and out, and every command sent to it." },
    { kind: "evidence", name: "Fire-suppression controller log", art: "evidence:suppression-log", note: "The gas system keeps its own record of each release." },
    { kind: "evidence", name: "Mr Ash's patrol wand", art: "evidence:patrol-wand", note: "A guard's wand logs each checkpoint he touches on his rounds." },
    { kind: "evidence", name: "Pell's letter to the council", art: "evidence:pell-letter", note: "Written a month before the shutdown, about what should happen to Surety's drives." },
  ],
  mission: "Defend Ezra Pell: question the policeman, the night guard, the machine's maker and the Commission's observer, break each claim with a record, and find whose hand was on the console at 23:40.",
};
export default {
  id: "harrowmere-4",
  status: "draft",
  track: "fiction",
  minAge: 18,   // adult pass (owner 2026-11-15): the whole game is 18+
  contentTopics: ["Violent death", "Autopsy findings"],
  background: "courtroom", // stage background key in assets/cast/manifest.json; Marchbank is a silhouette until art exists
  fiction: true,
  contentWarnings: [
    "FICTION: this case is invented and is not based on real events or real people.",
    "A fictional engineer dies when fire-suppression gas fills a sealed room. The Case file's Adult record (shown only if you choose it) gives clinical examiner findings, the scene and a schematic plan in plain words, with redacted exhibit cards. The story itself draws no body.",
    "A young man is accused because the city has already decided about him once. The real culprit is not admired: he is exposed.",
  ],
  title: "The Cold Room",
  subtitle: "Harrowmere, three months after Surety (original fiction)",
  role: "You are Jeri, counsel for the defence, with Cass at your side. Your client is the young man the machine once named. Now people are naming him.",
  maxPenalties: 5,
  intro: [
    "Harrowmere, three months after the Verdict Machine. Surety is switched off. Before its servers are destroyed, the City Auditor ordered every drive copied as evidence for Dr Imelda Voss's tampering trial. The servers sit in a sealed basement vault on Kestrel Quay that the staff call the Cold Room.",
    "On the last night a forensic engineer, Tamsin Rook, was inside making that copy. At 23:40 the vault's fire-suppression gas was released with the door sealed, and she could not get out in time. The police have charged Ezra Pell, the protester Surety once ranked at 97, who was the public observer that night. His card opened the vault. His fingerprints are on the gas release lever.",
    "You are his counsel. Four witnesses will speak. Press every statement: one witness remembers more than he first says. Then present the record that breaks each claim, and follow the records to the console.",
  ],
  introComic: INTRO_COMIC,
  tutorialHints: [
    "Press each statement to hear more, then present the record that clashes with it. Start with Superintendent Mott: ask where the gas really came from.",
    "Press everything Mr Ash says. One of his answers is new testimony he never gave the police. Mr Ash loves dogs: try Puppy Eyes on him.",
    "Two records start out missing from your list. Cass's Fetch can find a lost record, but only twice. Ask who asked for the scores, and who rang the desk.",
  ],
  sources: ["Original fiction (Harrowmere case 4)"],
  adult, diagrams, exhibits,   // adult pass (cases/fiction4-adult.js), all invented and labelled FICTION
  cass: {
    barks: 3,
    fetches: 2,
    fetchJokes: [
      "Cass trots back with a cable tie from the server racks, very proud of it. It is not evidence. It is a cable tie. Back she goes.",
      "Cass drops a laminated SURETY SAYS: STAY SAFE poster at your feet. The city printed ten thousand of them. Try again, Cass.",
    ],
  },
  evidence: [
    { id: "suppression-log", icon: "document", name: "Fire-suppression controller log", desc: "Night of 9 June. One release: 23:40:12, source REMOTE (lobby security console). The manual release lever beside the vault door: tamper seal unbroken, never pulled. Controller note: at the 21:00 observers' safety briefing each observer was shown the lever and asked to grip it." },
    { id: "pell-letter", icon: "document", name: "Ezra Pell's letter to the council, 8 May", desc: "'Do not switch Surety off until every drive has been copied. Every person it marked has the right to see why. If you destroy it first, you destroy the proof of what it did to us.' The council agreed, and named Pell the public observer for the copying." },
    { id: "vault-log", icon: "key", name: "Cold Room door log", desc: "Card T. ROOK in at 22:10, no exit. Observer card E. PELL in at 23:31, OUT at 23:36. No other card used the door after 22:10. At 23:39 the door was set to LOCKDOWN by a command from the lobby security console; it stayed sealed until the fire crew forced it at 23:58." },
    { id: "patrol-wand", icon: "clock", name: "Mr Ash's patrol wand record", desc: "The wand logs each checkpoint the guard touches. 23:29 loading bay; 23:33 loading bay; 23:38 loading bay; 23:43 lobby desk. Between 23:27 and 23:43 no desk checkpoint is touched." },
    { id: "auditor-message", icon: "document", name: "Tamsin Rook's last message to the City Auditor", desc: "Sent 23:19 from the Cold Room: 'Found a requester field on the priority inputs. It is not Voss. Writing it down, bringing it at 9. Observers don't know.' The Auditor read it at 07:00 the next morning." },
    { id: "rook-notes", icon: "document", name: "Rook's notebook page (from under the raised floor)", desc: "Found beneath a loose floor tile in the Cold Room, in Rook's hand: 'Priority input queue: 214 requests. Requester: COMMISSION / I. MARCHBANK. Incl. PELL, 4 March, 06:02, eight minutes before Voss typed the 97. Paper copy, in case the machine forgets.'", locked: true },
    { id: "phone-log", icon: "document", name: "Internal phone exchange log and viewing-room sign-in", desc: "One call to the security desk (ext. 100) after 23:00: at 23:26 from ext. 204, the upstairs viewing room, lasting 48 seconds. The viewing room sign-in sheet: after 22:30, one name only, I. MARCHBANK.", locked: true },
    { id: "override-key", icon: "key", name: "Console override key register", desc: "Remote lockdown and remote gas release need an override key in the console. Key 2 was issued at 20:45 to the Commission's observer, I. Marchbank, at the Commission's own request. The console logged key 2 inserted at 23:38:40 and removed at 23:41:05. It was found in the desk tray at 23:52, never signed back." },
  ],
  witnesses: [
    {
      id: "mott",
      name: "Superintendent Halloran Mott",
      role: "Harrowmere Police, Major Crimes (the Surety unit is disbanded)",
      likesDogs: false,
      aide: "He has swapped one kind of certainty for another. Logs are only as good as the question you ask them.",
      statements: [
        { id: "mo1", source: SRC,
          text: "Pell's fingerprints are on the gas release lever beside the vault door. He pulled it. The gas came from his hand.",
          press: ["Right hand, clear as day. We dusted everything this time.", "I was told to trust records, not numbers. Prints are a record."],
          contradictedBy: "suppression-log", wrong: "The gas system keeps its own log. Where did the 23:40 release actually come from?",
          explain: "The suppression controller records where every release comes from. At 23:40 it was REMOTE, from the lobby security console. The lever by the door still has its tamper seal: nobody pulled it. Pell's prints are on it because at the 21:00 safety briefing every observer was asked to grip it. The gas did not come from his hand. It came from the console." },
        { id: "mo2", source: SRC,
          text: "Pell wanted Surety gone for good. Those drives were the last of it, and Ms Rook was copying them. Nobody had a better motive.",
          press: ["A year of protests against that machine.", "He said in public he wanted it switched off and buried."],
          contradictedBy: "pell-letter", wrong: "What did Ezra Pell actually ask the council to do with Surety's drives?",
          explain: "Pell wrote to the council asking the opposite: do not switch Surety off until every drive is copied, so that every person it marked can see why. Ms Rook's copy was the very thing he fought for. He was the last man in Harrowmere with a reason to stop it." },
        { id: "mo3", source: SRC,
          text: "I got it wrong last time. I am not getting it wrong twice. That is why I went by the logs.",
          press: ["The card log, the prints. Proper police work.", "If the logs say something else, show me. I mean that."] },
      ],
    },
    {
      id: "ash",
      name: "Mr Dobbin Ash",
      role: "Night guard, Voss Analytic building, Kestrel Quay",
      likesDogs: true,
      aide: "Mr Ash is a decent man who has been told twice what he saw. Ask him what he did, minute by minute.",
      statements: [
        { id: "as1", source: SRC,
          text: "That Pell lad went down to the Cold Room at 23:31, and he was still down there when the alarm went. Nobody else went near that door.",
          press: ["I saw his face on my screen this time. Not a hood. His face.", "Then the alarm, the red lights, and the door would not open for anyone."],
          puppyPress: ["Oh, she's lovely. Well... I saw him go DOWN. I never saw him come up. But I wasn't watching the screen the whole time, if I'm honest."],
          contradictedBy: "vault-log", wrong: "The Cold Room door records every card going in and out. When did Pell's card come out?",
          explain: "The door log shows Pell's card IN at 23:31 and OUT at 23:36, four minutes before the gas. He was not down there when the alarm went. And at 23:39 the door was set to LOCKDOWN by a command from the lobby security console. Nobody went near that door because nobody needed to: someone at the console sealed it from upstairs, with Ms Rook inside." },
        { id: "as2", source: SRC,
          text: "I never left my desk all night. That console is my console. Nobody else touched it.",
          press: ["Flask of tea, the crossword, the cameras. Same as every night.",
            "Well... the phone did ring, once. Twenty-six minutes past eleven. A polite man, said he was with the Commission.",
            "Said the loading bay shutter was alarming on his tablet, would I check it? He'd hold the line. I never told the police. It didn't seem to matter."],
          puppyPress: ["Good girl. All right. I went down to the bay. The shutter was locked tight, nothing wrong with it at all. When I came back the phone was hung up, and the alarm was going."],
          contradictedBy: "patrol-wand", wrong: "A guard's rounds leave a record. Where was Mr Ash's wand between 23:27 and 23:43?",
          explain: "Mr Ash's own patrol wand touched the loading bay checkpoint at 23:29, 23:33 and 23:38, and his desk not until 23:43. A phone call sent him away, and for sixteen minutes his console stood unwatched. The door was sealed from it at 23:39 and the gas released from it at 23:40. Mr Ash did not touch it. Somebody else did." },
        { id: "as3", source: SRC,
          text: "The Council House let me go after the inquest. Fair enough. I let a screen tell me what I saw. I'll not do that again.",
          press: ["This job came with a uniform and a desk.", "I check nobody's score now. There aren't any to check."],
          puppyPress: ["You'd have liked my old terrier. He barked at everyone who came near that desk. He'd have barked at the man on the phone, I reckon."] },
      ],
    },
    {
      id: "voss",
      name: "Dr Imelda Voss",
      role: "Founder of Voss Analytic, awaiting trial for tampering (testifying from custody)",
      likesDogs: false,
      aide: "Voss is protecting something. People in her position protect whoever can still help them.",
      statements: [
        { id: "vo1", source: SRC,
          text: "Ms Rook found nothing on my drives that the court does not already have. I have admitted the inputs. There is nothing more to find.",
          press: ["My barrister has the full list.", "I typed them. I said so. What more do you want from me?"],
          contradictedBy: "auditor-message", wrong: "Ms Rook wrote to someone twenty minutes before she died. What did she say she had found?",
          // [fairplay] Rook's own paper copy (once fetched) also shows there was more to find.
          alsoBy: ["rook-notes"],
          explain: "At 23:19 Ms Rook texted the City Auditor: 'Found a requester field on the priority inputs. It is not Voss.' She had found something new: not who TYPED the inputs, which the court knows, but who ASKED for them. She promised to bring it at nine. She did not live to." },
        { id: "vo2", source: SRC,
          text: "There is no requester. Nobody ever asked me for a score. Every input was my own idea, and I will answer for them alone.",
          press: ["Who would ask? The Commission kept well away from Surety.", "Leave it, counsel. Some doors are better left shut."],
          contradictedBy: "rook-notes", wrong: "Ms Rook wrote that she was 'writing it down'. Where is her paper copy? If it is not in your list, Cass's Fetch may find it.",
          explain: "Ms Rook did not trust a machine to remember. Under the Cold Room floor, in her own hand: 214 priority requests, requester COMMISSION / I. MARCHBANK, including PELL, 4 March, 06:02, eight minutes before Voss typed the 97. Voss pressed the keys. The Deputy Commissioner told her which ones, and the name he asked for that morning was your client's." },
        { id: "vo3", source: SRC,
          text: "The Commission is the only friend I have left. They speak to the judge about my sentence. Draw your own conclusions.",
          press: ["I built a machine people believed in. That makes me useful.", "You think I am afraid of you? You are not the one I am afraid of."] },
      ],
    },
    {
      id: "marchbank",
      name: "Deputy Commissioner Ivo Marchbank",
      role: "Harrowmere Police Commission, official observer at the copying",
      likesDogs: false,
      aide: "Marchbank picks every word as if it costs him money. Listen to exactly what he says he did not do.",
      statements: [
        { id: "ma1", source: SRC,
          text: "From eleven until the alarm I sat in the viewing room upstairs with my papers. I spoke to nobody, and certainly not to the man on the desk.",
          press: ["The Commission sends an observer. Observers observe.", "Ask the guard. He will tell you he never saw me."],
          contradictedBy: "phone-log", wrong: "Mr Ash says a polite man rang his desk at 23:26. Which phone did that call come from? If that record is not in your list, Cass's Fetch may find it.",
          explain: "The internal exchange logged one call to the security desk after eleven: 23:26, from extension 204, the upstairs viewing room, for 48 seconds. After half past ten the viewing room's sign-in sheet holds one name: I. Marchbank. Mr Ash never saw him because he only heard him: the polite man from the Commission who sent the guard away from his console." },
        { id: "ma2", source: SRC,
          text: "I have never worked a security console in my life. I would not know which key to turn.",
          press: ["I am an administrator, not an engineer.", "Sealing doors, releasing gas... that takes training I do not have."],
          contradictedBy: "override-key", wrong: "Remote lockdown and remote release need a key in the console. Whose key was it?",
          explain: "The console only seals the vault and releases the gas with an override key in the slot. Key 2 was issued at 20:45 to the Commission's observer, I. Marchbank, at the Commission's own request. The console logged key 2 in at 23:38:40 and out at 23:41:05, and it turned up in the desk tray at 23:52, never signed back. He knew exactly which key to turn. He had insisted on holding it." },
        { id: "ma3", source: SRC,
          text: "A tragedy. But the Superintendent has his man, and this city has had enough of doubt. Let it end with the boy.",
          press: ["Harrowmere needs this closed.", "Doubt is what let Surety happen. Ask anyone."] },
      ],
    },
  ],
  // [secondlook] W49-A rollout (src/secondlook.js, docs/SECOND_LOOK.md): optional. After the first examination the Deputy Commissioner is
  // recalled with an adjusted story that reacts to what the player already proved (the call, the key). Each revised statement breaks on
  // exactly ONE exhibit already in the Court Record, and no other exhibit contradicts it by itself, so there is no alsoBy. Two of the
  // answers (phone-log, rook-notes) start locked, but first-examination statements (ma1, vo2) already need both, so no player
  // reaches the second look without them; nothing here is a new fact.
  secondLook: [
    {
      witness: "marchbank",
      offer: "Deputy Commissioner Marchbank asks to clarify his testimony. He has heard the records read out, and his account has changed.",
      statements: [
        { id: "sl-ma1", source: SRC,
          text: "Very well, a call was made to the desk from the viewing room. But that room was full of Commission people coming and going all evening. Any one of them could have lifted that phone.",
          press: ["I was reading. I was not counting who walked past.", "I cannot vouch for everyone who came and went."],
          hints: { look: "This statement says the viewing room was full of people all evening. Is that so?", kind: "Think about a written record or document." },
          contradictedBy: "phone-log",
          wrong: "Was the viewing room as full as he says? Somebody keeps a note of who was in it.",
          whyNot: { "vault-log": "The vault log records cards at the Cold Room door; it says nothing about who was in the viewing room.", "patrol-wand": "The wand shows where Mr Ash walked; it does not say who was upstairs.", "override-key": "The key register is about key 2 and the console; it does not show who rang the desk.", "auditor-message": "Ms Rook's message is about what she had found; it does not say who was in the viewing room." },
          explain: "The exchange log puts the 23:26 call to the desk on extension 204, the viewing room, and the sign-in sheet there holds one name only after 22:30: I. Marchbank. The sheet shows no one else. The man who rang was the man sitting in it." },
        { id: "sl-ma2", source: SRC,
          text: "As for key 2, I signed it back to the desk when the safety briefing ended, as the rules require. What became of it after that is not for me to say.",
          press: ["A key is not a keepsake.", "Ask the desk. They will have it written down."],
          hints: { look: "This statement says what became of key 2 after the briefing.", kind: "Think about something about a key, a lock or a way in." },
          contradictedBy: "override-key",
          wrong: "What does the console's own register say became of key 2?",
          whyNot: { "suppression-log": "The controller log mentions the 21:00 briefing and the release lever; it does not say what became of key 2.", "vault-log": "The vault log shows cards at the door and the 23:39 lockdown command; it does not say who held key 2.", "phone-log": "The phone log shows a call from the viewing room; it does not say who held the console key.", "patrol-wand": "The wand shows where Mr Ash walked; it does not say who held key 2." },
          explain: "The register has key 2 issued to I. Marchbank at 20:45 and never signed back. The console logged it in at 23:38:40 and out at 23:41:05, and it was found in the desk tray at 23:52. He says he signed it back. The register says it never was." },
        { id: "sl-ma3", source: SRC,
          text: "I have never requested a single score input, Pell's or anyone's. Ask Dr Voss.",
          press: ["The Commission does not give orders to a software company.", "She has admitted her own inputs, has she not?"],
          hints: { look: "This statement says nobody ever requested a particular name.", kind: "Think about a written record or document." },
          contradictedBy: "rook-notes",
          wrong: "Who is listed as the requester on the priority inputs, and whose name is among them?",
          whyNot: { "auditor-message": "Ms Rook's message says she found a requester field and that it was not Voss; it does not say who the requester was.", "pell-letter": "Pell's letter is about what should happen to the drives; it does not say who asked for any score.", "phone-log": "The phone log shows a call to the desk; it does not say who asked for any score.", "override-key": "The key register is about key 2 at the console; it does not say who asked for any score." },
          explain: "Ms Rook's paper page lists 214 priority requests with the requester given as COMMISSION / I. MARCHBANK, Pell's among them: 4 March, 06:02, eight minutes before Voss typed the 97. He requested names, and Pell's was one of them." },
      ],
    },
  ],
  verdictOptions: [
    { id: "clear-marchbank", label: "Ezra Pell is not guilty: the call, the key and the motive belong to Ivo Marchbank", result: "win",
      text: "You set the records side by side. Pell left the Cold Room four minutes before the gas. The guard was sent away by a call from the viewing room, where one man sat alone. That man held key 2, and key 2 sealed the door and released the gas. Ms Rook had found his name in the queue of requests, Pell's among them. Ezra Pell walks out past the crowd, and this time the crowd is quiet. Ivo Marchbank is arrested in the corridor." },
    { id: "clear-only", label: "Ezra Pell is not guilty; leave the rest to the police", result: "partial",
      text: "The door log and the gas log are enough: Pell left before the release, and the release came from a console he never touched. He is acquitted. But you name no one, and the case goes back to a police force that answers to the Commission. Rook's notebook page is logged, then moved, then mislaid. Pell is free. The hand on the console is still shaking hands at the Council House." },
    { id: "accuse-ash", label: "Ezra Pell is not guilty: Mr Ash used his own console", result: "lose",
      text: "Pell is cleared, and an old man who was down at the loading bay is charged in his place. His patrol wand says where he was; nobody reads it. You did exactly what the city did to Pell: you found the nearest name and stopped looking. Upstairs, a key is quietly signed back in." },
    { id: "guilty", label: "Ezra Pell pulled the lever", result: "lose",
      text: "You accept the prints and the card. Nobody asks where the gas came from. Ezra Pell is convicted, and the city tells itself that it did not need Surety after all: it got the same answer without it." },
  ],
  epilogue: [
    "Deputy Commissioner Ivo Marchbank killed Tamsin Rook. For a year he had phoned in names to Dr Voss, protesters, critics, a councillor with an awkward vote, and she had typed them into Surety as 'priority inputs'. When Rook found the requester field, he saw it was over unless the copy never left the building. He rang the desk, sent the guard away, turned the key the Commission had insisted he hold, and sealed the room. He let the blame fall on the one observer who had just walked out of it.",
    "Ezra Pell had asked for one thing: that the machine be copied before it was destroyed, so the people it had marked could see why. Rook's paper page did what the drives nearly could not. It named the hand behind the hand, and it named Pell's own 97 among the requests. Dr Voss, told that the Commission could no longer help her, gave the court the rest.",
    "Superintendent Mott had swapped a score for a log and called it proof. Mr Ash went where a polite voice told him. Neither of them lied. Each of them trusted the shape of an answer, and the shape had been made for them.",
    "MD put the kettle on that night and said nothing for a long while. Then: 'Four cases, Jeri. A pharmacist, his successor, a machine, a commissioner. Every one of them was certain.' Cass slept across the doorway. In Harrowmere, certainty has worn a white coat, a glowing number and a uniform. Reasonable doubt has only ever worn one thing: the patience to ask the next question.",
  ],
};
