// SCENE (REAL CASE, ARCHIVED RECORD): optional pre-trial look at the scene for "The Hatchet at Second Street"
// (cases/borden.js, id "borden-1893"). Jeri and Cass review the ARCHIVED police and trial record of the house at
// 92 Second Street, Fall River (4 August 1892); the stage is a reconstruction, not a photograph.
// STRICT RULES (real people): every hotspot's text restates a fact already in the record and in the case's own
// evidence text, with its source in the `source` field; no invented clues or testimony; every `finds` points at
// evidence that already exists in cases/borden.js. The victims are named with respect (Andrew and Abby Borden);
// the rooms where they died are not hotspots and their deaths are never described. Cass's decoy is a harmless
// hat rack, a generic period object that makes no claim about the record and has nothing to do with the victims.
// Logic: src/scene.js. Coordinates are percent of the stage (x, y = top-left). hidden: true = Sniff-Vision only.
const FT = "https://famous-trials.com/lizzieborden/";
const PORTER = "Edwin H. Porter, The Fall River Tragedy (1893) - https://www.gutenberg.org/ebooks/57939";
export default {
  caseId: "borden-1893",
  title: "92 Second Street, Fall River (archived record, August 1892)",
  note: "Archived case: Jeri and Cass review the police and trial record of the house. The stage is a reconstruction.",
  source: "Address: Lizzie Borden, Wikipedia (secondary) - https://en.wikipedia.org/wiki/Lizzie_Borden ; " + PORTER,
  background: "parlour_victorian",    // existing stage background key in assets/cast/manifest.json, drawn under a dark overlay
  sniffs: 2,
  decoyOnSniff: 1,               // the goofy flaw: on her first sniff Cass locks onto a hat rack before the real record
  intro: "Andrew and Abby Borden lost their lives in this house on 4 August 1892. Jeri opens the archived file: each marked spot is something the police or the trial record noted here. Tap one, or let Cass sniff for what the file tucks away.",
  hotspots: [
    { id: "front-door", label: "Front door", x: 3, y: 30, w: 15, h: 26, finds: "timeline",
      source: FT + "1460-sullivantestimony (Bridget Sullivan, 7 June 1893)",
      text: "From the trial record: Bridget Sullivan said the front door had three locks (spring lock, bolt and key) when she let Mr. Borden in that morning. Later she went up to her room, heard the City Hall bell strike eleven, and Lizzie called out ten or fifteen minutes after." },
    { id: "neighbor-window", label: "Neighbor's window", x: 21, y: 8, w: 17, h: 24, finds: "churchill-dress",
      source: FT + "1450-churchilltestimony (Adelaide Churchill, 8 June 1893)",
      text: "From the trial record: next door, Adelaide Churchill saw Bridget cross from the doctor's, walking fast, and came to the house after the alarm. She described Lizzie's light blue-and-white calico or cambric dress and saw no blood on her." },
    { id: "cellar", label: "Cellar: box of tools", x: 40, y: 64, w: 22, h: 26, finds: "hatchet-head",
      source: PORTER + ", Prof. Wood's testimony (pp. 115-116); " + FT + "1447-excerpts",
      text: "From the police record: in the cellar, officers found a hatchet head with its handle missing, among other tools. Professor Wood tested the hatchets and found no blood on them." },
    { id: "stove", label: "Kitchen stove", x: 66, y: 46, w: 16, h: 24, finds: "russell-dress", hidden: true,
      source: FT + "1459-russelltestimony (Alice Russell, 8 June 1893)",
      text: "From the trial record: on Sunday 7 August, Alice Russell saw Lizzie at this kitchen stove with a skirt she said was 'covered with paint'. Russell saw 'not a drop' of blood on it, and did not see it go into the stove." },
    { id: "barn", label: "The barn", x: 80, y: 10, w: 17, h: 28, finds: "lubinsky", hidden: true,
      source: FT + "1450-churchilltestimony (the barn and the piece of iron); " + FT + "1456-lubinskytestimony (Hyman Lubinsky, 15 June 1893)",
      text: "From the trial record: Lizzie told Mrs. Churchill she had gone out to the barn to get a piece of iron. Hyman Lubinsky, an ice-cream peddler, testified that after he left the stable a few minutes past eleven he saw a woman come from the direction of the barn toward the side steps, and he was sure it was not the maid." },
    { id: "hat-rack", label: "Hat rack", x: 21, y: 58, w: 15, h: 24, finds: null, hidden: true,
      // Decoy: generic period object; no claim about the record, nothing about the victims.
      decoy: "A hat rack in the front entry. Cass is certain it is the most important object in Fall River. It is a hat rack. (Not evidence.)" },
  ],
  sniffLines: [
    "Cass puts her nose to the old floorboards and follows a trail through the file.",
    "Cass sneezes at the archive dust, shakes her ears, and tries again.",
  ],
  decoyLine: "Cass's Sniff-Vision locks on... a HAT RACK. She gives it a very serious look.",
};
