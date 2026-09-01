import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX48 — what the reform does not fix.
 *
 * RF15 at length. The reel version is twenty-two seconds; this is the one
 * that survives the reform underdelivering.
 *
 * [needs sourcing] on anything specific.
 *
 * WHY IT MATTERS THAT WE PUBLISH THIS FIRST. When the prescribing reform
 * underdelivers — and on the submission data it will, because it touches
 * neither cost nor ongoing support — the accounts that oversold it will
 * lose their audience. This deck is why we will still be credible then.
 *
 * DO NOT UNDERSELL THE WIN EITHER. AD20 and RF04 are real and they matter.
 * Both are true and both should be posted.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "What the reform does not fix.",
    sub: "It is a real improvement to one step. Almost everything people asked for was a different step.",
  },
  {
    kind: "mechanism",
    title: "What actually changed",
    body: "Every Australian state altered who can start and continue ADHD medicines across 2025 and 2026. That is a genuine improvement to access and it happened because people asked for it repeatedly, which is worth saying before any of what follows.",
    note: "The rest of this deck is about the other five steps.",
  },
  {
    kind: "list",
    title: "It does not touch what it costs",
    body: "The single most-named barrier is untouched by a prescribing change.",
    items: [
      "Cost was named in 46% of submissions",
      "Tied exactly with waiting times",
      "A GP pathway is often cheaper",
      "Often is not the same as affordable",
    ],
  },
  {
    kind: "list",
    title: "It does not create ongoing support",
    body: "The system still ends where the condition starts.",
    items: [
      "59% asked for support past diagnosis",
      "The second most requested thing",
      "A prescribing pathway is not that",
      "Nothing in the reform addresses it",
    ],
  },
  {
    kind: "list",
    title: "It does not create psychologists",
    body: "The thing most people asked for is the thing that did not move.",
    items: [
      "68% proposed Medicare-funded psychology",
      "The most common proposed solution",
      "Not in any of the state reforms",
      "Not in the federal response either",
    ],
  },
  {
    kind: "list",
    title: "It does not reach school or work",
    body: "Health reform does not reach the two settings where most of the impairment lands.",
    items: [
      "34% asked for school and workplace support",
      "Different portfolios entirely",
      "No prescribing change affects either",
      "And nobody is coordinating them",
    ],
  },
  {
    kind: "mechanism",
    title: "Why we are saying this now rather than later",
    body: "Because when the waits do not collapse, somebody will say the reform failed and somebody else will say people were never really waiting. Both will be wrong, and an account that oversold it in 2026 will have nothing useful to add in 2027.",
    note: "AD20 is the win. This is the limit. Post them together or neither is honest.",
  },
  {
    kind: "close",
    first: "The bottleneck moved.",
    second: "It did not close.",
    instruction: "Send this to whoever says it is solved now.",
  },
];

export const CX48WhatTheReformDoesNotFix: React.FC = () => (
  <CarouselDeck running="What the reform does not fix" slides={slides} />
);

export const CX48_SLIDES = slides.length;
