import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX04 — five patterns nobody calls a symptom.
 *
 * The lightest deck on the slate and deliberately so. A set needs a door
 * that is easy to walk through, and this is it: nothing here is heavy, and
 * it will be sent by people who would not send anything heavier.
 *
 * ✎ Drawn from LE18, LE06, LE09, LE11, LE12.
 *
 * DO NOT MAKE IT A JOKE. Light is not the same as comic. Every item is a
 * real cost to somebody and the reader can tell the difference immediately.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Five patterns nobody calls a symptom.",
    sub: "Small, ordinary, and none of them ever came up in an appointment.",
  },
  {
    kind: "mechanism",
    title: "Why the small ones never get raised",
    body: "An appointment is fifteen minutes and everybody spends it on the big things. So the ordinary stuff — the drawer, the podcast, the name that goes — never gets said out loud, and never gets connected to anything.",
    note: "It is not that these matter more. It is that they are the ones nobody mentions.",
  },
  {
    kind: "pattern",
    n: 1,
    title: "The receipt you kept for no reason",
    body: "Throwing it out is a decision, and a decision costs more than a drawer does. So it goes in the drawer.",
    looks: [
      "A drawer of receipts, none needed.",
      "Cannot bin it. Cannot say why.",
      "Bins the whole drawer once a year, unread.",
    ],
    helps: [
      "One box. No sorting. Empty it annually.",
      "Photograph and bin, if it is a real receipt.",
      "Let the drawer be the decision.",
    ],
  },
  {
    kind: "pattern",
    n: 2,
    title: "You cannot follow it unless your hands are busy",
    body: "A second, undemanding input holds the first one still. Sitting down to listen is the hard version.",
    looks: [
      "Cannot follow a podcast sitting down.",
      "Loses the film unless there is knitting.",
      "Rewinds five times. Washes up. Hears it.",
    ],
    helps: [
      "Give the hands something dull on purpose.",
      "Walk the call instead of sitting it.",
      "Stop apologising for doing both.",
    ],
  },
  {
    kind: "pattern",
    n: 3,
    title: "The name that goes mid-sentence",
    body: "Holding a sentence and searching it at the same time costs more than there is, and the search wins.",
    looks: [
      "Loses the name of someone known for years.",
      "Talks around the word for a whole minute.",
      "It arrives, unhelpfully, at 11pm.",
    ],
    helps: [
      "Say it is gone. Out loud. Keep going.",
      "Describe it instead of retrieving it.",
      "Stop chasing it. Chasing holds it under.",
    ],
  },
  {
    kind: "pattern",
    n: 4,
    title: "You did not notice it getting loud",
    body: "The input climbed for an hour without registering. What registered was the mood, and by then it was late.",
    looks: [
      "Snaps, and cannot say what about.",
      "Realises later the extractor fan was on.",
      "Fine in the same room on a different day.",
    ],
    helps: [
      "Audit the room before the mood.",
      "Loops or ear defenders, in advance.",
      "Leave for two minutes. It resets fast.",
    ],
  },
  {
    kind: "pattern",
    n: 5,
    title: "The compliment that slid off",
    body: "Praise arrives and does not attach. A criticism from years ago is still fully intact and available on demand.",
    looks: [
      "Cannot recall a single thing said in praise.",
      "Can quote a criticism from 2011, verbatim.",
      "Assumes the kind version was politeness.",
    ],
    helps: [
      "Write praise down. Believing it is optional.",
      "Ask what exactly was good.",
      "Notice the asymmetry. Do not argue with it.",
    ],
  },
  {
    kind: "list",
    title: "What this is not",
    items: [
      "Not a diagnosis, and not a screener.",
      "Not a score. Ticks add up to nothing.",
      "A reason to raise it with a clinician.",
    ],
  },
  {
    kind: "close",
    first: "None of these was worth mentioning.",
    second: "That is why nobody ever did.",
    instruction: "Send this to whoever knows you well.",
  },
];

export const CX04NobodyCallsASymptom: React.FC = () => (
  <CarouselDeck running="Five patterns nobody calls a symptom" slides={slides} />
);

export const CX04_SLIDES = slides.length;
