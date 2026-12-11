// COLD OPEN (FICTION, pilot W45-B): an optional scene walk for "The Ledger Killings" (cases/ledger.js, id "ledger-fiction").
// Original fiction. Schematic drawings and a text card only: no people, no body imagery. Every line and note restates ONLY something
// the case's intro or an exhibit in the Court Record from the start already says (docs/COLD_OPEN.md). Nothing from the badge log,
// the broadcast or ledger exhibits' details, and no pointer to any contradiction answer.
const SAME = t => ({ tag: "FICTION", source: "Original fiction (Cold Open)", summary: t, record: t, full: t });

export default {
  stations: [
    {
      id: "pharmacy",
      title: "The pharmacy window",
      diagram: {
        kind: "scene",
        spec: {
          schematic: true, title: "Hospital pharmacy window (schematic, not to scale)",
          rooms: [{ name: "Pharmacy", x: 0, y: 0, w: 7, h: 5, doors: [{ wall: "s", at: 2.5, w: 0.9 }] }],
          objects: [{ x: 1, y: 1.2, w: 5, h: 0.6, label: "Window" }],
          markers: [
            { n: 1, x: 3.5, y: 3.4, label: "Pharmacy window, where bailed men collect Release Packs", ref: "Greywater General" },
          ],
        },
      },
      lines: ["Greywater General has a pharmacy window.", "Bailed men collect their Release Packs here."],
      note: "Men freed on bail collect a sealed Release Pack from the Greywater General pharmacy window.",
    },
    {
      id: "packs",
      title: "The Release Pack scheme",
      diagram: {
        kind: "card",
        card: {
          id: "co-packs", kind: "document", title: "Notice at the pharmacy window", location: "Greywater General",
          description: SAME("A notice: defendants freed on bail collect a sealed Release Pack from this window."),
        },
      },
      lines: ["A plain notice behind the glass.", "Bailed men collect a sealed pack from this window."],
      note: "In the Release Pack scheme, defendants freed on bail collect a sealed Release Pack from this window.",
    },
    {
      id: "shrine",
      title: "The Tally's shrine",
      diagram: {
        kind: "scene",
        spec: {
          schematic: true, title: "The Tally's shrine room (schematic, not to scale)",
          rooms: [{ name: "Shrine room", x: 0, y: 0, w: 6, h: 5, doors: [{ wall: "s", at: 2.5, w: 0.9 }] }],
          objects: [{ x: 2, y: 1.6, w: 2, h: 1, label: "Ledger stand" }],
          markers: [
            { n: 1, x: 3, y: 4, label: "The black ledger on its shrine stand", ref: "The case introduction" },
          ],
        },
      },
      lines: ["A black ledger on a shrine stand."],
      note: "The Tally keeps a black ledger on its shrine.",
    },
  ],
};
