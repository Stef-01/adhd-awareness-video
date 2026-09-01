import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX19 — how to read a research headline about ADHD.
 *
 * Teaches the skill rather than correcting one claim, which is why it
 * outlasts every reel in Series RS.
 *
 * DRAWS RS14, RS03, TR10, SC04, SC13. Each of those corrects one headline;
 * this deck hands over the method.
 *
 * DO NOT USE A REAL RECENT HEADLINE. Naming one dates the deck and picks a
 * fight with a masthead. The examples are constructed and the deck says so.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "How to read an ADHD headline.",
    sub: "Six questions. They work on every story in this category, including ours.",
  },
  {
    kind: "mechanism",
    title: "Why this is worth learning once",
    body: "Almost every misleading ADHD headline uses one of six moves, and once you can name them you stop needing anybody to fact-check for you. The examples below are constructed rather than real, on purpose.",
    note: "This deck applies to us too. Use it on us.",
  },
  {
    kind: "list",
    title: "01 — Which number is this?",
    body: "Four different quantities. Headlines swap them constantly and the swap is usually the story.",
    items: [
      "Prevalence: how many people have it",
      "Diagnoses: how many were found",
      "Prescriptions: how many scripts written",
      "Patients: how many people got them",
    ],
  },
  {
    kind: "list",
    title: "02 — Compared with what?",
    body: "\"Up six-fold\" with no starting point is a shape, not a finding.",
    items: [
      "Up, since when?",
      "Up, compared with which group?",
      "A rise from a very low base is easy",
      "No baseline means no claim",
    ],
  },
  {
    kind: "list",
    title: "03 — Where is the interval?",
    body: "If the range is missing, the number is a screenshot of a finding rather than the finding.",
    items: [
      "A range means uncertainty was measured",
      "A single number usually means it was not",
      "\"4 to 11\" becomes \"11\" in two shares",
      "The interval is the first thing to go",
    ],
  },
  {
    kind: "list",
    title: "04 — Who was studied?",
    body: "The sample decides what the number can mean. It is almost never in the headline.",
    items: [
      "How many people, and where",
      "Adults or children",
      "A clinic sample or a population one",
      "A clinic sample cannot give prevalence",
    ],
  },
  {
    kind: "list",
    title: "05 — Is it the study or a comment on it?",
    body: "Most coverage is of coverage. Follow it back one more step than feels necessary.",
    items: [
      "An invited commentary is not the study",
      "A press release is not either",
      "Look for the journal and the date",
      "Then look for the actual paper",
    ],
  },
  {
    kind: "list",
    title: "06 — Who benefits if you believe it?",
    body: "Ask it about us as readily as about anybody else.",
    items: [
      "A clinic with a booking page",
      "A supplement with a checkout",
      "A masthead with a subscription",
      "And an ADHD directory, sometimes",
    ],
  },
  {
    kind: "close",
    first: "You do not need a fact-checker.",
    second: "You need six questions and one minute.",
    instruction: "Send this to whoever forwarded the article.",
  },
];

export const CX19ReadingAHeadline: React.FC = () => (
  <CarouselDeck running="How to read a research headline about ADHD" slides={slides} />
);

export const CX19_SLIDES = slides.length;
