// SCENE (REAL CASE, DRAFT): optional pre-trial "Investigate the scene" for Rex v. Frederick and Margaret Seddon
// (cases/seddon.js, id "seddon-1912"). Framing: Jeri and Cass review the ARCHIVED scene record; 63 Tollington Park is a
// reconstruction from the evidence printed in Filson Young (ed.), Trial of the Seddons (1914, "C1"). Every hotspot
// restates trial evidence (its `source` names the witness and the printed page, plus or minus one) and points only at
// evidence that already exists in the case file. No new clues, no new testimony. Miss Barrow's illness is named, never
// described. Margaret Seddon was acquitted and is never shown as guilty; Maggie Seddon is a witness, not a suspect.
// The "archive folder" hotspot is a document from the court record, laid out by Jeri; it is not claimed to have been
// found in the house. The decoy is Jeri's own umbrella, not anything in the record. Logic: src/scene.js.
const C1 = "Filson Young (ed.), Trial of the Seddons, Notable British Trials (1914), https://archive.org/details/cihm_76048";
export default {
  caseId: "seddon-1912",
  title: "Archived scene record: 63 Tollington Park, London, 1911",
  note: "Jeri and Cass walk through the Seddons' house as the household and the doctors described it in court. A reconstruction from the record; nothing here is new evidence.",
  background: "parlour_victorian_b",
  sniffs: 2,
  decoyOnSniff: 1,
  intro: "September 1911. Eliza Barrow rented the rooms on the top floor of this house from Frederick Seddon. Tap anything the record mentions, or let Cass sniff for what is easy to miss.",
  hotspots: [
    { id: "downstairs-kitchen", label: "Downstairs kitchen", x: 12, y: 40, w: 14, h: 34, finds: "chater-heard",
      source: C1 + " - the servant, cross-examination, pp. 58-59 ('No, I never went upstairs'; 'I did not see her doing it. I knew she was, because I heard her')",
      text: "The Seddons' servant worked downstairs; under cross-examination she said: 'No, I never went upstairs'. Her signed statements said she had seen light food for the sick-room prepared down here. Cross-examined at trial, she said: 'I did not see her doing it. I knew she was, because I heard her.'" },
    { id: "mantelpiece", label: "Mantelpiece", x: 82, y: 4, w: 14, h: 26, finds: "papers-in-room",
      source: C1 + " - F. H. Seddon, p. 158 (on 11 September 'a couple of fly-papers upon the chest of drawers, next to a mirror, and a couple in saucers on the mantelpiece'); Mrs Seddon, p. 235; the Seddons' daughter, p. 271; Dr Sworn, pp. 94-95",
      text: "Frederick Seddon said that on the night of 11 September he saw two fly-papers on the chest of drawers, next to a mirror, and two in saucers on the mantelpiece. Mrs Seddon said she bought four at Miss Barrow's request, the kind you wet; the Seddons' daughter saw fly-papers in this room; and Dr Sworn had never seen so many flies as in this room." },
    { id: "sick-room-door", label: "Miss Barrow's door", x: 62, y: 8, w: 12, h: 26, finds: "arsenic-throughout",
      source: C1 + " - Dr Henry Sworn, p. 91 (first called on 2 September); Dr William Willcox, cross-examination, p. 127",
      text: "Dr Sworn was first called to Miss Barrow on 2 September, twelve days before she died. Cross-examined, the Crown's analyst, Dr Willcox, said: 'I think it is possible that the symptoms might have been due from arsenic throughout the illness.'" },
    { id: "certificate-folder", label: "Certificate (archive)", x: 40, y: 40, w: 14, h: 26, finds: "certificate-justified", hidden: true,
      source: C1 + " - Dr Sworn, pp. 91, 96-97; Dr Willcox, cross-examination, pp. 129-130 ('fully justified'; 'Indistinguishable from epidemic diarrhoea.')",
      text: "From the court record, not the house: Dr Sworn certified the death as epidemic diarrhoea. Dr Willcox agreed the certificate was 'fully justified' and called the illness 'Indistinguishable from epidemic diarrhoea.'" },
    { id: "umbrella", label: "Jeri's umbrella", x: 50, y: 74, w: 14, h: 18, finds: null, hidden: true,
      decoy: "Jeri's own umbrella, propped by the step. Cass growls at it as a prime suspect. It has an alibi: it was in Jeri's hand all evening. (Not evidence, and not from the record.)" },
  ],
  sniffLines: [
    "Cass puts her nose to the stair carpet and follows a line no one else can see.",
    "Cass sneezes, shakes her ears, and tries again.",
  ],
  decoyLine: "Cass's Sniff-Vision locks on... Jeri's UMBRELLA. Her tail goes wild.",
};
