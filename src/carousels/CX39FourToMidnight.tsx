import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX39 — the 4pm to midnight timeline.
 *
 * One evening, annotated hour by hour. The teardown version of CX11, which
 * is the arc; this is the clock.
 *
 * ✎ Drawn from LE08, LE01, CM02, CM03.
 *
 * DO NOT PRESENT THE LATE WINDOW AS A GIFT. It produces real work and the
 * bill arrives two days later.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Four o'clock to midnight, hour by hour.",
    sub: "The same eight hours most people describe, annotated with what is actually happening in each one.",
  },
  {
    kind: "mechanism",
    title: "Why the clock is the right frame",
    body: "Everything in this stretch is downstream of what was spent before it, which is why advice aimed at any single hour fails. Reading it as a sequence is what makes the last hour make sense.",
    note: "Nothing in the evening is harder than the morning. There is just less left.",
  },
  {
    kind: "list",
    title: "4pm — the wall",
    body: "The most predictable hour of the whole day, and the one most people schedule work into.",
    items: [
      "Not tiredness. Inability to start or switch",
      "Reads the same email four times",
      "Cannot decide what to have for dinner",
      "Arrives as a wall, not a slope",
    ],
  },
  {
    kind: "list",
    title: "6pm — everybody needs something",
    body: "Capacity ran out. The love did not.",
    items: [
      "Dinner, homework, the dog, the partner",
      "All of it into the emptiest part",
      "Snaps, then feels sick about it",
      "Loves them. Cannot produce it now",
    ],
  },
  {
    kind: "list",
    title: "8pm — the false recovery",
    body: "The gap between stopping and resting is where the evening actually goes.",
    items: [
      "Feels better. Starts something",
      "Usually not the thing that needed doing",
      "Or scrolls, and calls it resting",
      "Neither one is rest",
    ],
  },
  {
    kind: "list",
    title: "10pm — the window opens",
    body: "This is the hour the whole day was waiting for, arriving when it is least usable.",
    items: [
      "Focus arrives for the first time",
      "On a project, a book, a problem",
      "Genuinely the best work of the week",
      "And it will not stop on request",
    ],
  },
  {
    kind: "list",
    title: "1am — and the bill",
    body: "The cost is real and it lands far enough away that nobody connects it back.",
    items: [
      "Still going. Aware it is a mistake",
      "Two flat days follow",
      "The flat days get blamed elsewhere",
      "And the cycle repeats by Thursday",
    ],
  },
  {
    kind: "mechanism",
    title: "The one lever",
    body: "Set the stop before the window opens, not during it. Nothing decided at 11pm by somebody in a hyperfocus is going to hold, and every version of this that relies on in-the-moment willpower fails within a fortnight.",
    note: "A hard stop, set at six, for ten o'clock.",
  },
  {
    kind: "close",
    first: "The late window is real.",
    second: "It is not free.",
    instruction: "Send this to whoever sees your lights on.",
  },
];

export const CX39FourToMidnight: React.FC = () => (
  <CarouselDeck running="Four o'clock to midnight" slides={slides} />
);

export const CX39_SLIDES = slides.length;
