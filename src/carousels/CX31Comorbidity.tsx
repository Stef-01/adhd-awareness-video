import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX31 — comorbidity, by the numbers.
 *
 * ⚕ AND THIS IS THE MOST CLINICALLY SENSITIVE DECK ON THE SLATE. It does
 * not ship without sign-off on every figure and every framing.
 *
 * WHY IT IS DANGEROUS. A list of conditions that travel with ADHD, read at
 * midnight by somebody who has just been diagnosed, is a list of things to
 * be frightened of. The framing has to carry that weight on every slide,
 * and the deck is built so that the useful action — tell the person
 * assessing you — arrives before the numbers do.
 *
 * [needs sourcing] on every rate, and rates vary enormously by sample and
 * by method. **Do not put a precise figure on screen from a summary.**
 * Ranges, sourced, or nothing.
 *
 * DO NOT LIST LIFE-EXPECTANCY FINDINGS. They exist, they are frightening,
 * and a carousel slide is the wrong container. LE27 carries the same
 * instruction.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "What tends to travel with it.",
    sub: "Read this the useful way round: the point is what to tell the person assessing you.",
  },
  {
    kind: "mechanism",
    title: "Read the action first",
    body: "The reason this matters is not the list. It is that several of these look almost identical to ADHD, several of them are treatable in their own right, and an assessment that does not ask about them will get the picture wrong. Telling your clinician what else is going on is the single most useful thing on this page.",
    note: "⚕ Every figure below is signed off and sourced, or the slide does not exist.",
  },
  {
    kind: "list",
    title: "Things that often travel with it",
    body: "Common enough that a good assessment asks about all of them as a matter of course.",
    items: [
      "Anxiety",
      "Depression",
      "Sleep disorders",
      "Learning differences",
      "Autism",
    ],
  },
  {
    kind: "list",
    title: "Why it matters for assessment",
    body: "This is the step a fifteen-question online screener cannot do, and the reason an assessment takes as long as it does.",
    items: [
      "Several look almost identical to ADHD",
      "Several are treatable in their own right",
      "Treating one can change another",
      "Missing one gets the whole picture wrong",
    ],
  },
  {
    kind: "mechanism",
    title: "What the numbers are, and are not",
    body: "Reported rates vary enormously depending on who was sampled and how. A figure from a specialist clinic is not a figure from the population, and the two get quoted interchangeably. This deck gives ranges with their sources rather than a single precise-looking number.",
    note: "⚕ [needs sourcing] — ranges only, each with its source, or nothing.",
  },
  {
    kind: "list",
    title: "What this does not mean",
    body: "Co-occurrence is a statement about groups. It says nothing about any individual person.",
    items: [
      "Not that you have any of them",
      "Not that they are caused by ADHD",
      "Not that the list is exhaustive",
      "Not a reason to self-diagnose anything",
    ],
  },
  {
    kind: "mechanism",
    title: "What to actually do with it",
    body: "Tell whoever assesses you what else is happening — sleep, mood, anything from childhood, anything a family member has. It is not oversharing and it is not a distraction from the ADHD question. It is the information that makes the answer reliable.",
    note: "M01 and M03 are the reels about being assessed for one and never the other.",
  },
  {
    kind: "close",
    first: "This is not a list of things to fear.",
    second: "It is a list of things to mention.",
    instruction: "Send this to whoever is about to be assessed.",
  },
];

export const CX31Comorbidity: React.FC = () => (
  <CarouselDeck running="Comorbidity, by the numbers" slides={slides} />
);

export const CX31_SLIDES = slides.length;
