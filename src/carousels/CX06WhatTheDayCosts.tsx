import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX06 — six ways the day costs more than it looks.
 *
 * An inventory of costs nobody bills for. Each item is real work being done
 * invisibly, which is why the exhaustion at six o'clock never seems
 * justified to anybody watching, including the person feeling it.
 *
 * ✎ Drawn from LE05, LE13, CM15, LE31, LE09 and the decision-cost
 * literature.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Six ways the day costs more than it looks.",
    sub: "None of it appears on a timesheet. All of it comes out of the same account.",
  },
  {
    kind: "mechanism",
    title: "The work nobody can see is still work",
    body: "Every item here is effort spent producing an outcome that looks like nothing happened. That is why the tiredness never seems proportionate — the output is invisible, so the cost looks invented.",
    note: "You cannot budget for a cost you have never itemised.",
  },
  {
    kind: "list",
    title: "01 — Rehearsing the conversation",
    body: "The performance is prepared. Nobody sees the preparation.",
    items: [
      "Before the call, in full, with variants.",
      "Sometimes longer than the call runs.",
      "It works. That is why it keeps happening.",
    ],
  },
  {
    kind: "list",
    title: "02 — Re-planning instead of starting",
    body: "Planning is cheap and starting is expensive, so the brain buys the cheap one.",
    items: [
      "A third list, a fourth app.",
      "Feels like progress. Produces none.",
      "The task has still not been started.",
    ],
  },
  {
    kind: "list",
    title: "03 — The apology written in advance",
    body: "A strategy that was taught, one telling-off at a time.",
    items: [
      "Drafted before anything went wrong.",
      "Sometimes before agreeing to the thing.",
      "Thirty years of getting in first.",
    ],
  },
  {
    kind: "list",
    title: "04 — Masking, all day, without a break",
    body: "It works, which is exactly why nobody offers any help.",
    items: [
      "Matching the volume. Checking the face.",
      "Rehearsing the small talk.",
      "Fine at five. Unable to speak at six.",
    ],
  },
  {
    kind: "list",
    title: "05 — Carrying the sequence in your head",
    body: "Working memory doing the job a piece of paper would do for free.",
    items: [
      "Because writing it down is another step.",
      "Dropped once, and reloaded from scratch.",
      "Every interruption costs the whole stack.",
    ],
  },
  {
    kind: "list",
    title: "06 — Deciding, over and over",
    body: "Decision cost compounds fastest and is noticed last.",
    items: [
      "What to eat. What to wear. What order.",
      "Each one small. None of them free.",
      "By 4pm there is nothing left to decide with.",
    ],
  },
  {
    kind: "close",
    first: "The tiredness was never disproportionate.",
    second: "You were paying for six invisible things.",
    instruction: "Send this to whoever wonders why you are tired.",
  },
];

export const CX06WhatTheDayCosts: React.FC = () => (
  <CarouselDeck running="Six ways the day costs more than it looks" slides={slides} />
);

export const CX06_SLIDES = slides.length;
