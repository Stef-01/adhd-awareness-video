import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX42 — one paper, read properly.
 *
 * A single study taken apart: what it measured, in whom, what it found, and
 * what it does not say. Teaches the skill CX19 describes.
 *
 * USE A REAL PAPER, AND READ IT. This is the one deck in the set where a
 * constructed example defeats the purpose — the whole point is
 * demonstrating the reading on something a viewer can go and open. [needs
 * sourcing] is therefore a hard build gate rather than a note.
 *
 * THE OBVIOUS CANDIDATE is Hudson et al. 2026, because CX24 already depends
 * on it and twelve SV reels do too. Reading it properly for this deck
 * discharges that debt across the whole library at once.
 *
 * DO NOT PICK A PAPER THAT FLATTERS US. If the honest reading undercuts
 * something we have published, that is the more valuable deck.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "One paper, read properly.",
    sub: "Not the headline about it. The paper, taken apart, in eight slides.",
  },
  {
    kind: "mechanism",
    title: "Why one paper and not ten",
    body: "Because the skill transfers and the summary does not. Somebody who has watched one study taken apart can do it to the next one, and somebody who has read ten summaries has learned to trust summaries.",
    note: "[needs sourcing] — this deck does not exist until somebody has read the paper at source.",
  },
  {
    kind: "list",
    title: "01 — What question did it ask?",
    body: "Title and question diverge more often than not, and the gap is where most misreading starts.",
    items: [
      "Stated in the abstract, usually",
      "Often narrower than the title",
      "The title is written to be shared",
      "The question is written to be answered",
    ],
  },
  {
    kind: "list",
    title: "02 — Who was in it?",
    body: "The sample decides what the number is allowed to mean.",
    items: [
      "How many, and recruited how",
      "Clinic sample or population sample",
      "Which country, and which year",
      "Who was excluded, and why",
    ],
  },
  {
    kind: "list",
    title: "03 — What did it actually measure?",
    body: "\"Improved focus\" and \"scored differently on one scale once\" are not the same finding.",
    items: [
      "The outcome, precisely defined",
      "Self-report, or something observed",
      "Over what period",
      "Measured once, or repeatedly",
    ],
  },
  {
    kind: "list",
    title: "04 — What did it find?",
    body: "Significant means unlikely to be chance. It does not mean large, and the two get conflated constantly.",
    items: [
      "The effect, with its interval",
      "Not just whether it was significant",
      "How big, in units you understand",
      "And how uncertain",
    ],
  },
  {
    kind: "list",
    title: "05 — What does it not say?",
    body: "The limitations section is written by the people who know most about why you should be careful.",
    items: [
      "Usually listed by the authors",
      "In a section most coverage skips",
      "Limitations are the honest part",
      "Read them first, if short of time",
    ],
  },
  {
    kind: "mechanism",
    title: "06 — Then check what got printed",
    body: "Compare the paper with the coverage. Which number survived, which qualification did not, and whether the headline noun is the same noun the paper used. That comparison takes four minutes and it teaches more than any explainer.",
    note: "Do it to our posts too. Especially to our posts.",
  },
  {
    kind: "close",
    first: "A summary teaches you one fact.",
    second: "Reading one paper teaches you the method.",
    instruction: "Send this to whoever wants to check for themselves.",
  },
];

export const CX42OnePaper: React.FC = () => (
  <CarouselDeck running="One paper, read properly" slides={slides} />
);

export const CX42_SLIDES = slides.length;
