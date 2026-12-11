// CASE 0 (FICTION, DRAFT): The First Brief. The guided tutorial case. An ORIGINAL story, not based on real events.
// Low stakes on purpose: nobody dies and nobody is hurt. A court document was forged and an exhibit box went missing.
// One witness, four statements, one clean contradiction (needs the locked gate book, so Fetch has a job),
// a press that reveals a detail (the time), and a dog-loving witness so Puppy Eyes works.
// The coach-mark steps that walk through it live in src/tutorial.js; the scene is cases/scenes/tutorial-scene.js.
// It sits at the END of cases/index.js (so every index-0 = Borden assumption keeps working) and the menu shows it first.
import TUTORIAL_INTRO from "./intros/tutorial-intro.js";   // graphic-novel intro (data on main; shown once the intro-comic UI lands)
const SRC = "Original fiction (tutorial)";
export const TUTORIAL_ID = "tutorial-0";
export default {
  id: TUTORIAL_ID,
  tutorial: true,           // src/tutorial.js coach marks run on this case; the old hint banner stays closed
  status: "draft",
  track: "fiction",
  fiction: true,
  background: "courtroom",
  contentWarnings: [
    "FICTION: this tutorial case is invented and is not based on real events or real people. Nobody is hurt in it: it is about a forged court document and a missing box of papers.",
    "This game is for adults (18+). The real cases deal with true crime, including deaths, and they say so before you start. The tutorial itself carries none of that.",
    "Detail level: Summary (short, plain wording), Record (what the court record says, the default) or Full (everything the case file says, including the hardest details). Change it any time in Content and settings.",
    "Topic opt-outs: in Content and settings, tick any topic you would rather avoid. Cases that cover it are marked and warn you first.",
    "In the Case file, the Adult record holds the harder material, behind redacted exhibit cards. The game shows the record in words and diagrams, never photographs of the people.",
    "Real cases are labelled DRAFT until they are signed off, and lines written to dramatise a scene are labelled as dramatisation. Take your time here: mistakes are part of the lesson, and you can skip the tutorial at any time.",
  ],
  title: "Case 0: The First Brief",
  subtitle: "Blackwater Street Courthouse, after hours (tutorial, original fiction)",
  role: "You are Jeri, counsel for the defense, with Cass at your side and MD at the door. Your first brief is a small one, and it is invented. Learn the room before the real files open.",
  maxPenalties: 5,
  introComic: TUTORIAL_INTRO,
  intro: [
    "Blackwater Street Courthouse, after midnight. Rain on the high windows, one lamp on the bench, and a hearing nobody wanted to stay late for.",
    "Exhibit box 14 has vanished from the evidence room. A release slip signed 'T. Asher' sent it to the old archive, and Tom Asher, a junior clerk, is accused of forging the judge's stamp to do it.",
    "One witness, Mr Ellery Vance, the night archivist. A small case, but the same tools as every case to come. Follow the gold outline.",
  ],
  tutorialHints: [
    "This is the tutorial case: follow the highlighted control and its note. You can skip the tutorial at any time.",
  ],
  sources: [SRC],
  timeline: [
    { when: "8:30 p.m.", what: "Tom Asher's day shift ends" },
    { when: "8:40 p.m.", what: "Asher signs out at the porter's gate" },
    { when: "9:00 p.m.", what: "The gate is locked for the night" },
    { when: "9:15 p.m.", what: "Time written on the release slip" },
    { when: "Morning", what: "Exhibit box 14 is found missing" },
  ],
  cass: {
    barks: 3,
    fetches: 1,
    fetchJokes: [
      "Cass trots back with a judge's slipper, very chewed, very proud. Not evidence. Off she goes again.",
    ],
  },
  evidence: [
    { id: "release-slip", icon: "document", distractor: true, name: "Release slip for box 14", desc: "A printed release slip sending exhibit box 14 from the evidence room to the old archive. Signed 'T. Asher' and stamped with the judge's seal. The time written on it: 9:15 p.m." },
    { id: "duty-rota", icon: "clock", distractor: true, name: "Night duty rota", desc: "Tuesday night: Mr E. Vance, archivist, 6 p.m. to 6 a.m. Mrs Gale, porter, at the gate. T. Asher, clerk: day shift, ends 8:30 p.m." },
    { id: "shelf-photo", icon: "object", distractor: true, name: "Photograph of shelf 14", desc: "The evidence room shelf where box 14 stood. Empty, with a clean rectangle in the dust and one muddy paw print that is definitely Cass's, from this morning." },
    { id: "gate-book", icon: "document", name: "Porter's gate book", desc: "Mrs Gale's book of every arrival and departure after dark. 'T. Asher, out, 8:40 p.m.' The gate was locked at nine and opened at six. Nobody signed in between.", locked: true },
  ],
  witnesses: [
    {
      id: "vance",
      name: "Mr Ellery Vance",
      role: "Night archivist, Blackwater Street Courthouse",
      likesDogs: true,
      statements: [
        { id: "tv1", source: SRC,
          text: "I keep the evidence room myself. Twenty years, and not one box has gone astray on my watch.",
          press: ["I lock it, I log it, I sleep with the key on my belt.", "Until last night, that is."],
          puppyPress: ["Oh, what a face. Well... there is a spare key in the porter's lodge. But nobody ever uses that one." ] },
        { id: "tv2", source: SRC,
          text: "Tom Asher came to my desk and signed the release slip in front of me. I watched him do it.",
          press: ["It was a quarter past nine. The hall clock had just chimed.", "He even used the judge's stamp from the drawer. Bold as brass."],
          puppyPress: ["Did I see his face? The lamp was low, and I had my reading glasses off... but it was his name on the slip."],
          contradictedBy: "gate-book",
          whyNot: { "duty-rota": "The rota says when his day shift ends, not whether he actually left the building." },
          wrong: "Where was Tom Asher at a quarter past nine? Somebody at the gate writes down who comes and goes.",
          explain: "The porter's gate book has Tom Asher signing out at 8:40 p.m., and the gate stayed locked from nine until six with nobody signing in. He was not in the building at a quarter past nine, so he cannot have signed anything in front of Mr Vance." },
        { id: "tv3", source: SRC,
          text: "The slip sent box 14 down to the old archive. That is where it went missing, not from my room.",
          press: ["The old archive is under the boiler room. Damp, dark, nobody goes down there.", "Anything could happen to a box down there."],
          puppyPress: ["Between us, I have not been down to the old archive in years. My knees."] },
        { id: "tv4", source: SRC,
          text: "Why would anyone want that box? It is just old harbour ledgers. Paper and dust.",
          press: ["Nobody has asked for it in ten years.", "If you ask me, the boy wanted to look important."],
          puppyPress: ["Who is a good girl? You are. ...Fine. I may have put the box in the wrong place myself, last week. I meant to fix it."] },
      ],
    },
  ],
  verdictOptions: [
    { id: "not-proven", label: "Tom Asher could not have signed the slip: the charge against him fails", result: "win",
      text: "You lay the gate book beside the release slip. Asher left at 8:40; the slip says 9:15; the gate was locked in between. The judge rubs his eyes, looks at the clock, and dismisses the charge before the lamp burns down. Small case. Clean win." },
    { id: "vance-did-it", label: "Tom Asher is innocent, and Mr Vance forged the slip himself", result: "partial",
      text: "Asher walks free, but you reached past what you proved. The gate book shows who was not there; it does not show whose hand signed the slip. The judge warns you that an accusation needs its own evidence. Remember that line. You will need it in the real cases." },
    { id: "concede", label: "Concede: Asher's name is on the slip", result: "lose",
      text: "You tell the court the name on the slip is enough. It is not, and you knew it. Tom Asher is fined a month's wages, and box 14 stays wherever it is." },
  ],
  epilogue: [
    "In the morning Cass found box 14 in the old archive, behind the boiler, filed under the wrong year. Mr Vance had misplaced it himself the week before and, too proud to say so, wrote a release slip in a junior clerk's name to cover the gap. He has retired, quietly. Tom Asher kept his job and bought Cass a sausage roll.",
    "That was the lay of the land: statements, Press, the Court Record, Cass, the Case file and MD. The real cases are older, darker and much less forgiving, and they are written for adults. Before you open one, check Content and settings: your detail level (Summary, Record or Full) and any topics you want to avoid. The tools are the same.",
  ],
};
