import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX12 — does yours look like this? The block closer.
 *
 * Taken from slide 6 of 6 of the recon's first post, which ends on exactly
 * this question and the instruction to save it.
 *
 * BUILD LAST, AND KEEP IT CURRENT. A closer that lists patterns which do
 * not exist yet is a broken promise. If block one grows, this deck's list
 * grows with it — a maintenance cost accepted on purpose.
 *
 * EXPLICITLY NOT A SCORE. The moment a number of ticks implies a threshold
 * this stops being a set of descriptions and becomes an unvalidated
 * screener, which is exactly what SC14 exists to argue against. The rule is
 * stated on the deck, not just here.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Does yours look like this?",
    sub: "Not a test and not a score. Just the list, in case you have been carrying one of these without a name.",
  },
  {
    kind: "mechanism",
    title: "What this list is for",
    body: "Every item below is described properly in one of the decks in this set. This slide exists so that somebody who recognises three of them knows they are looking at a pattern rather than at a personality, and knows where to read the long version.",
    note: "Recognising several is a reason to ask. It is not an answer.",
  },
  {
    kind: "list",
    title: "Sleep",
    items: [
      "The brain that starts at 10pm",
      "Awake at 3am, fully alert",
      "Called a night owl your whole life",
      "The wind-down that never winds down",
    ],
  },
  {
    kind: "list",
    title: "Starting and switching",
    items: [
      "The plan you made three times",
      "The forty-minute shower",
      "The room you cleaned instead",
      "The queue that costs you the errand",
    ],
  },
  {
    kind: "list",
    title: "Holding things in mind",
    items: [
      "The tab you cannot close",
      "The name that goes mid-sentence",
      "The thing you went into the room for",
      "The message you answered in your head",
    ],
  },
  {
    kind: "list",
    title: "Feeling",
    items: [
      "Full volume before the words arrive",
      "The compliment that slid off",
      "The 2am replay",
      "The apology written in advance",
    ],
  },
  {
    kind: "list",
    title: "Being still",
    items: [
      "Sitting down and never at rest",
      "A racing mind at a standstill",
      "The fidget you stopped noticing",
      "Talking to fill the gap",
    ],
  },
  {
    kind: "mechanism",
    title: "What the count does not mean",
    body: "There is no number of these that adds up to a diagnosis, and anybody who tells you otherwise is selling something. Impairment, duration and how early it started are what a clinician assesses, and none of those are on this page.",
    note: "If several of these are your week, that is worth taking to somebody who can actually assess it.",
  },
  {
    kind: "close",
    first: "Recognising one is not a diagnosis.",
    second: "It is a reason to ask.",
    instruction: "Send this to whoever calls it something else.",
  },
];

export const CX12DoesYoursLookLikeThis: React.FC = () => (
  <CarouselDeck running="Does yours look like this?" slides={slides} />
);

export const CX12_SLIDES = slides.length;
