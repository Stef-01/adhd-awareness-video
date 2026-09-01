import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX26 — what the reform actually changed, state by state.
 *
 * ⛔ AND THE CONDITION IS ABSOLUTE: this deck only exists if every
 * jurisdiction can be verified in the same week. If one cannot, the post
 * does not go out. TR11 established that five secondary sources produce
 * five different maps, and the whole of Series RF refuses to draw one for
 * that reason.
 *
 * WHY THE EXCEPTION IS DEFENSIBLE HERE. A carousel can carry a date on
 * every slide, which a reel cannot. A dated map that says "checked on this
 * day" is a different object from an undated one, and it is the only form
 * in which drawing it is honest.
 *
 * [needs sourcing] on every state. REVIEW BY: monthly. RETIRE rather than
 * update once it is more than a quarter old.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Every state changed its rules. Here is where it landed.",
    sub: "Dated, because this moves. If the date on these slides is more than a quarter old, do not rely on them.",
  },
  {
    kind: "mechanism",
    title: "Why nobody has drawn you this map",
    body: "Five secondary sources produce five different maps, which is why every reel we have made on this refuses to draw one. A carousel can carry a date on every slide, and a dated map is a different object from an undated one.",
    note: "⛔ Verified in a single week or not posted. Check the date before you use it.",
  },
  {
    kind: "list",
    title: "What actually changed",
    body: "Four separate things. The headlines collapsed all of them into \"GPs can do ADHD now\".",
    items: [
      "Who can start ADHD medicines",
      "Who can continue them",
      "Whether it covers adults, children, or both",
      "Whether a specialist stays in the loop",
    ],
  },
  {
    kind: "list",
    title: "Queensland",
    body: "The precedent everybody else followed inside about twelve months.",
    items: [
      "First to move, from late 2025",
      "Specialist GPs, adults",
      "Initiate and manage",
      "Verify at source before quoting",
    ],
  },
  {
    kind: "list",
    title: "New South Wales",
    body: "Interest is not completion and completion is not capacity. Three different numbers.",
    items: [
      "GP training from March 2026",
      "Nearly 600 GPs registered interest",
      "Free assessments from mid-2026, capped",
      "Verify at source before quoting",
    ],
  },
  {
    kind: "list",
    title: "Victoria, SA, Tasmania, WA, ACT",
    body: "Eight jurisdictions built eight training schemes because there was no national one to adopt.",
    items: [
      "Each with its own pathway and timing",
      "Victoria trained an initial group",
      "ACT staged from early 2026",
      "Verify each at source before quoting",
    ],
  },
  {
    kind: "mechanism",
    title: "What is the same everywhere",
    body: "There is still no national standard for GP training. That was raised at the Senate inquiry and it is the reason this map has eight versions rather than one, and the reason it will keep moving.",
    note: "The states are not the failure here. They moved because nobody else had.",
  },
  {
    kind: "list",
    title: "What none of it fixes",
    body: "A prescribing pathway is a real improvement to one step of six.",
    items: [
      "What an assessment costs",
      "Ongoing support after diagnosis",
      "Psychology access",
      "School support",
    ],
  },
  {
    kind: "close",
    first: "The bottleneck moved.",
    second: "It did not close.",
    instruction: "Send this to whoever is moving interstate.",
  },
];

export const CX26StateByState: React.FC = () => (
  <CarouselDeck running="What the reform changed, state by state" slides={slides} />
);

export const CX26_SLIDES = slides.length;
