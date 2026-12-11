// SCENE (REAL CASE, ARCHIVED RECORD): optional pre-trial look at the scene for "What Was Under the Cellar Floor"
// (cases/crippen.js, id "crippen-1910"). Jeri and Cass review the ARCHIVED police and trial record of the house at
// 39 Hilldrop Crescent, London (July 1910); the stage is a reconstruction, not a photograph.
// STRICT RULES (real people): every hotspot's text restates a fact already in the record and in the case's own
// evidence text, with its source in the `source` field (C1 = the Notable British Trials volume; its page numbers are
// OCR markers and may be off by one). No invented clues or testimony; every `finds` points at evidence that already
// exists in cases/crippen.js. Cora Crippen is named with respect. The remains are only "human remains found under
// the cellar floor": nothing more is described. Cass's decoy is an umbrella in the hall stand, a generic period
// object that makes no claim about the record and has nothing to do with Cora Crippen.
// Logic: src/scene.js. Coordinates are percent of the stage (x, y = top-left). hidden: true = Sniff-Vision only.
const C1 = "Filson Young (ed.), Trial of Hawley Harvey Crippen, Notable British Trials, 1920 - https://archive.org/details/in.ernet.dli.2015.175475";
export default {
  caseId: "crippen-1910",
  title: "39 Hilldrop Crescent, London (archived record, July 1910)",
  note: "Archived case: Jeri and Cass review the police and trial record of the house. The stage is a reconstruction.",
  source: C1 + " (Crown opening, Cora's friend pp. 12-14, the chief inspector's evidence)",
  background: "parlour_victorian_b",    // existing stage background key in assets/cast/manifest.json, drawn under a dark overlay
  sniffs: 2,
  decoyOnSniff: 1,               // the goofy flaw: on her first sniff Cass locks onto an umbrella before the real record
  intro: "Cora Crippen, known on the stage as Belle Elmore, was last seen by her friends at this house after a dinner on the night of 31 January 1910. Jeri opens the archived file: each marked spot is something the police or the trial record noted. Tap one, or let Cass sniff for what the file tucks away.",
  hotspots: [
    { id: "house-number", label: "House number 39", x: 3, y: 8, w: 15, h: 22, finds: "pawn-record",
      source: C1 + ", Stuart of Attenboroughs (about pp. 26-27)",
      text: "From the pawnbroker's record: on 2 February 1910 diamond jewellery was pledged at Attenboroughs, Oxford Street, signed 'H. H. Crippen, 39 Hilldrop Crescent', this address; more was pledged on 9 February." },
    { id: "front-keys", label: "Front door keys", x: 4, y: 40, w: 14, h: 26, finds: "long-letter",
      source: C1 + ", William Long (pp. 30-31)",
      text: "From Mr Long's evidence: on the evening of Saturday 9 July he received a letter from Crippen asking him to wind up his household affairs, send the keys to the landlord, and see to the maid's return to France. Long did not know he was going to leave." },
    { id: "hall-file", label: "Case file", x: 24, y: 12, w: 18, h: 26, finds: "dew-statement",
      source: C1 + ", the chief inspector with Crippen's statement (about pp. 34-36)",
      text: "From the case file: the statement Crippen signed for the chief inspector on 8 July. In it he said that whatever he had told other people about her death was 'absolutely wrong', and: 'I invite you to look round the house.'" },
    { id: "cellar-floor", label: "The cellar floor", x: 36, y: 64, w: 28, h: 26, finds: "pepper-cross",
      source: C1 + ", Crown opening (Crown counsel, pp. 6-8); Dr Pepper, cross-examination (about pp. 52-54)",
      text: "From the police record: on 13 July 1910, the chief inspector's search found human remains under the cellar floor. The Crown surgeon, Dr Pepper, examined them from 14 July; at trial he agreed he did not see the disputed mark on 15 July, and formed his opinion on 8 August." },
    { id: "bed-box", label: "Box under the bed", x: 70, y: 14, w: 22, h: 28, finds: "jones-sale", hidden: true,
      source: C1 + ", the chief inspector (about p. 41: two suits and 'one odd pair of pyjama trousers', 'I did not find any jacket to correspond'); Pepper (about pp. 47-48, the 'Jones Brothers, Holloway' label); Chilvers of Jones Brothers (p. 144)",
      text: "From the chief inspector's evidence: in a box under the bed were two suits of pyjamas and one odd pair of pyjama trousers, with no jacket to correspond. Part of a pyjama jacket found in the cellar bore the label 'Jones Brothers, Holloway'. The shop's buyer traced the sale record." },
    { id: "umbrella", label: "Umbrella stand", x: 22, y: 46, w: 12, h: 28, finds: null, hidden: true,
      // Decoy: generic period object; no claim about the record, nothing about Cora Crippen.
      decoy: "An umbrella in the hall stand. Cass is sure it has been hiding something. It is an umbrella. (Not evidence.)" },
  ],
  sniffLines: [
    "Cass goes quiet, puts her nose to the archived pages, and follows a trail through the file.",
    "Cass sneezes at the archive dust, shakes her ears, and tries again.",
  ],
  decoyLine: "Cass's Sniff-Vision locks on... an UMBRELLA. She gives it one stern bark.",
};
