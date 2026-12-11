// COLD OPEN (FICTION, pilot W45-B): an optional scene walk for "The Verdict Machine" (cases/fiction3.js, id "harrowmere-3").
// Original fiction. Schematic drawings and a text card only: no people, no body imagery. Every line and note restates ONLY something
// the case's intro or an exhibit in the Court Record from the start already says (the stairs layout is the case file's own
// description). No pointer to any contradiction answer, so a player who skips the walk loses nothing (docs/COLD_OPEN.md).
const SAME = t => ({ tag: "FICTION", source: "Original fiction (Cold Open)", summary: t, record: t, full: t });

export default {
  stations: [
    {
      id: "river",
      title: "Across the river",
      diagram: {
        kind: "scene",
        spec: {
          schematic: true, title: "Council House and Union Hall (schematic, not to scale)",
          rooms: [
            { name: "Council House", x: 0, y: 0, w: 6, h: 5 },
            { name: "Union Hall", x: 10, y: 0, w: 6, h: 5 },
          ],
          objects: [{ x: 7, y: 0.5, w: 2, h: 4, label: "River" }],
          markers: [
            { n: 1, x: 3, y: 3.6, label: "Council House", ref: "Council House" },
            { n: 2, x: 13, y: 3.6, label: "Union Hall", ref: "Union Hall" },
          ],
        },
      },
      lines: ["Two buildings face each other over the river.", "The Council House stands on one bank, the Union Hall on the other."],
      note: "The Union Hall is across the river from the Council House.",
    },
    {
      id: "stairs",
      title: "The archive stairs",
      diagram: {
        kind: "scene",
        spec: {
          schematic: true, title: "Archive stairwell (schematic, not to scale)",
          rooms: [
            { name: "Stairwell", x: 0, y: 0, w: 5, h: 7, doors: [{ wall: "s", at: 1.5, w: 1 }] },
          ],
          objects: [
            { x: 0.5, y: 0.8, w: 1.4, h: 4.6, label: "Stone flight" },
            { x: 3, y: 2.4, w: 1.4, h: 1.2, label: "Half-landing" },
          ],
          markers: [
            { n: 1, x: 3.5, y: 6.3, label: "Door to the ground-floor corridor", ref: "Archive stairs, Council House" },
          ],
        },
      },
      lines: ["The archive stairs at the Council House.", "He was found at the foot of them."],
      note: "Councillor Dray was found at the foot of the Council House archive stairs.",
    },
    {
      id: "screen",
      title: "The red number",
      diagram: {
        kind: "card",
        card: {
          id: "co-screen", kind: "object", title: "Surety display", location: "Bus stop",
          description: SAME("A Surety screen at a bus stop. It shows a score from 0 to 100, in red."),
        },
      },
      lines: ["The city reads one number off a screen."],
      note: "Surety scores are shown as a number from 0 to 100, in red, on bus stops and phones.",
    },
  ],
};
