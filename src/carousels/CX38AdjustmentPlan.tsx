import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX38 — a workplace adjustment plan that works.
 *
 * A real-shaped document, annotated. DRAWS SC26, O05 and CX18.
 *
 * CONSTRUCTED, and the deck says so.
 *
 * DO NOT STATE A LEGAL ENTITLEMENT. Employment law differs by jurisdiction.
 * The deck says what a workable plan contains, which is true and useful
 * everywhere, and leaves entitlement to somebody qualified to advise on it.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "What a workable adjustment plan looks like.",
    sub: "One page, four parts, and a review date. Constructed, but this is the shape.",
  },
  {
    kind: "mechanism",
    title: "Why most of them fail",
    body: "Not because the adjustments were wrong. Because nothing was written down, nobody owned it, and there was no review date — so it survived exactly as long as the manager who agreed to it.",
    note: "A verbal agreement lasts until the next reorganisation.",
  },
  {
    kind: "list",
    title: "Part one — what changes",
    body: "Specific adjustments survive a change of manager. General goodwill does not.",
    items: [
      "Written instructions after meetings",
      "One deadline at a time",
      "A quieter place, or headphones",
      "Specific. Not \"more flexibility\"",
    ],
  },
  {
    kind: "list",
    title: "Part two — who does what",
    body: "An unowned action is not an action.",
    items: [
      "Who provides it",
      "Who else needs to know",
      "What you do differently",
      "Named people, not departments",
    ],
  },
  {
    kind: "list",
    title: "Part three — the review date",
    body: "The review date is what turns a favour into a process.",
    items: [
      "A date, in the diary, in three months",
      "What \"working\" would look like",
      "Who calls the meeting",
      "This is the part everybody omits",
    ],
  },
  {
    kind: "list",
    title: "Part four — what it costs",
    body: "Cost is almost never the actual barrier, and naming that early takes it off the table.",
    items: [
      "Three of these cost nothing at all",
      "Say so, in the document",
      "It removes the only real objection",
      "And makes the yes easier to give",
    ],
  },
  {
    kind: "mechanism",
    title: "The email that makes it real",
    body: "Whatever was agreed in the room, send it in writing the same day and ask them to confirm. That email is the plan. Everything before it was a conversation, and conversations do not survive staff changes.",
    note: "Keep the reply. It is the whole record.",
  },
  {
    kind: "close",
    first: "Nobody is asking to do less.",
    second: "They are asking to do it differently.",
    instruction: "Send this to your HR lead.",
  },
];

export const CX38AdjustmentPlan: React.FC = () => (
  <CarouselDeck running="An adjustment plan that works" slides={slides} />
);

export const CX38_SLIDES = slides.length;
