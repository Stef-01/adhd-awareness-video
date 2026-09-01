import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX15 — what Medicare does and does not cover.
 *
 * ⛔ UNTIL EVERY FIGURE IS CHECKED AT SOURCE AND DATED. Rebates change, item
 * numbers change, and a wrong number here costs somebody real money at a
 * moment when they have very little. This deck does not post on a figure
 * taken from a summary.
 *
 * [needs sourcing] throughout. REVIEW BY: every twelve months and after
 * every budget.
 *
 * DO NOT QUOTE A DOLLAR AMOUNT WE HAVE NOT VERIFIED THIS QUARTER. The deck
 * is built so that the structure is the content and the numbers are
 * replaceable — the shape of what is and is not covered is stable, and the
 * amounts are not.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "What Medicare covers, and what it does not.",
    sub: "The structure is stable. The numbers move. This is the structure.",
  },
  {
    kind: "mechanism",
    title: "Why nobody can give you one answer",
    body: "What you get back depends on who you see, what they bill, whether you have a referral, whether you have hit the safety net, and which state you are in. Any single figure quoted without those five is a guess wearing a decimal point.",
    note: "⛔ Every amount in this deck is verified and dated before it posts, or it does not post.",
  },
  {
    kind: "list",
    title: "Generally rebated",
    body: "Rebated is not the same as free. The gap is the number that matters.",
    items: [
      "GP appointments, at the usual rate",
      "Psychiatrist, with a GP referral",
      "Paediatrician, with a referral",
      "Some psychology, under a plan",
    ],
  },
  {
    kind: "list",
    title: "Generally not",
    body: "Ask what is billed separately before you book. Report fees surprise almost everybody.",
    items: [
      "The gap, which is often most of it",
      "Report writing, frequently billed separately",
      "Most psychology beyond the plan's limit",
      "Coaching, of any kind",
    ],
  },
  {
    kind: "list",
    title: "The four questions to ask",
    body: "Four questions, one phone call, before any money moves.",
    items: [
      "\"What is your fee, and what is the rebate?\"",
      "\"Is the report included?\"",
      "\"Do I need a referral for the rebate?\"",
      "\"How many sessions does the plan cover?\"",
    ],
  },
  {
    kind: "mechanism",
    title: "The safety net, briefly",
    body: "Out-of-pocket costs across a calendar year can eventually raise what you get back. It is worth knowing it exists, worth keeping records, and not worth planning around, because most people reach the end of the assessment before they reach the threshold.",
    note: "Keep every receipt. It is the cheapest thing on this list.",
  },
  {
    kind: "list",
    title: "What changed in 2026",
    body: "This is the part most likely to be out of date. Check before you rely on it.",
    items: [
      "Several states let trained GPs do more",
      "A GP pathway is usually cheaper",
      "Availability varies enormously",
      "Ask your own practice what applies",
    ],
  },
  {
    kind: "close",
    first: "Nobody can quote you one number.",
    second: "Five questions get you your number.",
    instruction: "Send this to whoever is about to book.",
  },
];

export const CX15WhatMedicareCovers: React.FC = () => (
  <CarouselDeck running="What Medicare does and does not cover" slides={slides} />
);

export const CX15_SLIDES = slides.length;
