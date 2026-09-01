import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX40 — a prescription, and why it has an authority number.
 *
 * ⚕ AND [needs sourcing] ON EVERY LINE. The most opaque object in the whole
 * pathway and the one people are most often embarrassed to ask about.
 *
 * DO NOT DESCRIBE A PROCESS WE HAVE NOT VERIFIED FOR THE READER'S STATE.
 * Rules differ by jurisdiction and moved across 2025 and 2026. The deck
 * explains why the machinery exists and tells the reader to ask, which is
 * true everywhere.
 *
 * DO NOT COACH ANYONE AROUND ANY OF IT. Not a workaround, not a phrasing,
 * not a strategy.
 *
 * DRAWS RF13, RF14, CX20.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Why your script has a number on it.",
    sub: "The most opaque object in the pathway, explained without telling you what to do about it.",
  },
  {
    kind: "mechanism",
    title: "Why the machinery exists at all",
    body: "These medicines are controlled, which means the states track who prescribes them and to whom. That tracking is the authority system. It is slow and it is not designed around the person waiting, and it is also not arbitrary.",
    note: "⚕ [needs sourcing] — rules differ by state and moved across 2026. Ask yours.",
  },
  {
    kind: "list",
    title: "What an authority actually is",
    body: "Four facts. The last one is the one that surprises people.",
    items: [
      "Permission to prescribe a controlled drug",
      "Granted by a state health department",
      "Tied to a prescriber and a patient",
      "Usually time-limited",
    ],
  },
  {
    kind: "list",
    title: "Why it expires",
    body: "The commonest reason a script suddenly does not work is that a renewal did not happen, not that anything went wrong.",
    items: [
      "Because it was granted for a period",
      "Renewal is a task somebody must do",
      "Nobody is reliably reminded",
      "This is where most gaps come from",
    ],
  },
  {
    kind: "list",
    title: "What a pharmacist can see",
    body: "They can tell you it has expired. They cannot renew it, and asking twice does not change that.",
    items: [
      "Whether an authority is current",
      "Whether the script is valid",
      "Not why it lapsed",
      "And not how to fix it for you",
    ],
  },
  {
    kind: "list",
    title: "What to ask, and when",
    body: "Ask at the appointment. The counter is the wrong place and the wrong time.",
    items: [
      "\"When does my authority expire?\"",
      "Ask at the appointment, not at the counter",
      "Diarise it yourself, a month early",
      "Ask who renews it, by name",
    ],
  },
  {
    kind: "mechanism",
    title: "What changed in 2026",
    body: "Several states altered who can prescribe and manage these medicines, and the authority machinery moved with it. What applies to you depends on your state, your prescriber and the specific medicine, and none of that can be read off a post.",
    note: "⚕ We do not draw this map. Ask your prescriber and your pharmacist.",
  },
  {
    kind: "close",
    first: "Nobody explains this to anybody.",
    second: "Ask before it lapses, not after.",
    instruction: "Send this to whoever got turned away.",
  },
];

export const CX40ThePrescription: React.FC = () => (
  <CarouselDeck running="Why a script has an authority number" slides={slides} />
);

export const CX40_SLIDES = slides.length;
