// Graphic-novel INTRO for the tutorial case. ATTACHES TO CASE ID "tutorial-0" (cases/tutorial.js, Case 0:
// The First Brief), which is being built on another branch. When that case is on main, attach it the same way the
// fiction cases do, as a separate top-level key (leave the `intro` narration array exactly as it is):
//   import TUTORIAL_INTRO from "./intros/tutorial-intro.js";
//   introComic: TUTORIAL_INTRO,
// Art ids refer to the tutorial's witness "vance" and its unlocked evidence (the locked gate book is not shown, so the
// intro does not give away the answer). Original fiction; bubbles are dramatization. Nobody is hurt in this case.
export const TUTORIAL_INTRO_CASE_ID = "tutorial-0";
export default {
  comic: [
    { caption: "Blackwater Street Courthouse, after midnight. Rain on the high windows, one lamp on the bench, and a hearing nobody wanted to stay late for.", art: "establish", layout: "wide", fx: "pan" },
    { caption: "Exhibit box 14 has vanished from the evidence room. A release slip signed 'T. Asher' sent it to the old archive. Tom Asher, a junior clerk, is accused of forging the judge's stamp.", art: "evidence:release-slip", fx: "zoom",
      bubble: { speaker: "Cass", text: "Arf. (That paw print on the shelf is from this morning. Probably.)" } },
    { caption: "One witness: Mr Ellery Vance, night archivist for twenty years. He says he watched the slip being signed.", art: "witness:vance",
      bubble: { speaker: "Mr Vance", text: "Not one box has gone astray on my watch." } },
    { caption: "MD holds the door and hands Jeri the file.", art: "aide",
      bubble: { speaker: "MD", text: "Small case, Jeri. Same tools as the big ones. Learn the room." } },
    { caption: "This is what you're about to do.", art: "jeri", layout: "wide", fx: "zoom",
      bubble: { speaker: "Jeri", text: "Listen, press, and wait for the line that doesn't fit the record." } },
  ],
  cards: [
    { kind: "suspect", name: "Tom Asher", note: "Junior clerk on the day shift. His name is on the release slip." },
    { kind: "witness", name: "Mr Ellery Vance", art: "witness:vance", note: "Night archivist. Keeps the evidence room and says he saw the slip signed." },
    { kind: "evidence", name: "Release slip for box 14", art: "evidence:release-slip", note: "Signed 'T. Asher', stamped with the judge's seal, with a time written on it." },
    { kind: "evidence", name: "Night duty rota", art: "evidence:duty-rota", note: "Who was on duty in the courthouse that night, and until when." },
    { kind: "evidence", name: "Photograph of shelf 14", art: "evidence:shelf-photo", note: "The empty shelf where the box stood, plus one very recent paw print." },
  ],
  mission: "Question Mr Vance, press his statements, and present the record that shows what he says cannot be true. Follow the highlighted controls as you go.",
};
