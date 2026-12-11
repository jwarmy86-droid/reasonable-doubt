// SCENE (REAL CASE, DRAFT): optional pre-trial "Investigate the scene" for HM Advocate v. Oscar Slater (cases/slater.js,
// id "slater-1909"). Framing: Jeri and Cass review the ARCHIVED scene record; the close and the flat are a reconstruction
// from the evidence printed in Roughead's Trial of Oscar Slater (2nd ed. 1915, "S1"). Every hotspot restates trial
// evidence (its `source` names the witness and the printed page, by OCR) and points only at evidence that already exists
// in the case file. No new clues, no new testimony. Miss Gilchrist is named with respect; the dining-room is not a hotspot
// and nothing about her death is described. The game names no other person as the killer.
// The decoy is Jeri's own shortbread (from her satchel), not anything in the record. Logic: src/scene.js.
const S1 = "Roughead (ed.), Trial of Oscar Slater, 2nd ed. 1915, https://archive.org/details/trialofoscarslat00slat";
export default {
  caseId: "slater-1909",
  title: "Archived scene record: 15 Queen's Terrace, West Princes Street, Glasgow, 1908",
  note: "Jeri and Cass walk the close and the stair to Miss Gilchrist's flat as the witnesses described them. A reconstruction from the record; nothing here is new evidence.",
  background: "parlour_victorian",
  sniffs: 2,
  decoyOnSniff: 1,
  intro: "21 December 1908, just after seven. Miss Gilchrist's maid, the maid, had gone out for the evening paper. Tap anything the record mentions, or let Cass sniff for what is easy to miss.",
  hotspots: [
    { id: "lobby-gas", label: "Lobby gas", x: 3, y: 4, w: 12, h: 28, finds: "lobby-light",
      source: S1 + " - the maid, pp. 50-54 ('How was the lobby gas lit?--Half-on', p. 54; about 6 yards; 3 or 4 yards to walk)",
      text: "The lobby gas was alight when the maid left and still alight when she came back. Cross-examined, she said it was half on, in blue stained glass; the man was about six yards from her and had only three or four yards to walk past her, holding his head down." },
    { id: "spare-room-door", label: "Spare bedroom door", x: 25, y: 46, w: 12, h: 30, finds: "ny-deposition",
      source: S1 + " - the maid, p. 51 (the man came 'from the direction of the spare bedroom'; the light there was lit); pp. 54-57 (the New York evidence read back)",
      text: "The maid said the man came from the direction of the spare bedroom, where a light was now lit that had not been lit when she left. He passed her and went downstairs. In New York she had said 'I couldn't tell his face; I never saw his face'." },
    { id: "landing", label: "The landing", x: 66, y: 42, w: 12, h: 34, finds: "adams-ny",
      source: S1 + " - the maid, p. 51 (The neighbour on the landing; he stood behind her as she unlocked the door); the neighbour, pp. 77-80",
      text: "The neighbour, the neighbour from the flat below, came up because of a noise and was waiting on this landing. He stood behind the maid as she unlocked the door, and the man came past them. In New York the neighbour said 'I did not say that he was the man. I said he closely resembled the man.'" },
    { id: "close-lamp", label: "Lamp by the close", x: 52, y: 8, w: 12, h: 32, finds: "barrowman-cross",
      source: S1 + " - the message girl, pp. 89-92 (at the lamp-post near the close; 'as hard as he could go'; 'no hair on his face'); Slater's moustache, p. 92",
      text: "A young message girl said she was at the lamp-post near the close when a man ran out of it, knocked against her and ran on. Cross-examined, she said he ran 'as hard as he could go' and had 'no hair on his face'. Slater had a moustache at the police office and in America." },
    { id: "brooch-dish", label: "Brooch dish", x: 82, y: 22, w: 14, h: 30, finds: "brooch", hidden: true,
      source: S1 + " - the maid, p. 52 (the brooch kept in 'a small open dish on a dressing table'); David Dick and William Sorley, pp. 8-9 ('I have made a mistake'; 'Three rows')",
      text: "The maid said Miss Gilchrist's diamond crescent brooch was usually kept in a small open dish on a dressing table, and she missed it that night. David Dick, who made an inventory and valuation of the household furniture, first called it a double row of diamonds, then agreed the sketch showed a single row: 'I have made a mistake.' The brooch Slater had pawned had three rows." },
    { id: "shortbread", label: "Jeri's shortbread", x: 40, y: 74, w: 14, h: 18, finds: null, hidden: true,
      decoy: "A paper bag of shortbread, from Jeri's own satchel. Cass is convinced it is the missing link. It is Jeri's lunch. (Not evidence, and not from the record.)" },
  ],
  sniffLines: [
    "Cass puts her nose to the stair and follows a line no one else can see.",
    "Cass sneezes at the gas smell, shakes her ears, and tries again.",
  ],
  decoyLine: "Cass's Sniff-Vision locks on... Jeri's SHORTBREAD. Her tail goes wild.",
};
