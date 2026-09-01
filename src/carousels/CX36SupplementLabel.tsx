import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX36 — a supplement label.
 *
 * ⚕. What the claim says, what the asterisk says, and what the evidence
 * says.
 *
 * DO NOT NAME A BRAND. The pattern is the subject and naming one turns a
 * public-good deck into a product dispute.
 *
 * DO NOT ADJUDICATE SPECIFIC SUBSTANCES. Sugar, magnesium, omega-3 and gut
 * health are gated in their reel form and stay gated here. The deck teaches
 * label-reading, which needs no clinical sign-off, and stops at the point
 * where it would need it.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "How to read the label instead of the front.",
    sub: "Four things on every one of these, and only one of them is a claim anybody checked.",
  },
  {
    kind: "mechanism",
    title: "Why the front and the back disagree",
    body: "The front of the pack is marketing and the back is regulation. They are written by different people to different standards and the gap between them is where almost all of the persuasion happens.",
    note: "⚕ This deck teaches label-reading. It does not adjudicate any substance.",
  },
  {
    kind: "list",
    title: "The claim on the front",
    body: "The verb is doing all the work and it was chosen carefully.",
    items: [
      "\"Supports focus\" is not \"improves focus\"",
      "\"Supports\" is a permitted word",
      "It requires far less than you assume",
      "Read it as marketing, because it is",
    ],
  },
  {
    kind: "list",
    title: "The asterisk",
    body: "The asterisk is the only sentence on the pack written under obligation.",
    items: [
      "Usually leads to a general disclaimer",
      "Often: not evaluated for treating anything",
      "It is there because it has to be",
      "Nobody reads it. It is the honest part",
    ],
  },
  {
    kind: "list",
    title: "The dose, against the studies",
    body: "A real ingredient at an unstudied dose is a different product from the one in the paper.",
    items: [
      "Compare the amount to any trial you can find",
      "Frequently a fraction of it",
      "Sometimes the form differs entirely",
      "Both make the comparison meaningless",
    ],
  },
  {
    kind: "list",
    title: "\"ADHD-friendly\"",
    body: "SC16 is the twelve-second version of this one.",
    items: [
      "Certifies nothing",
      "There is no standard to be friendly to",
      "No test, no register, no threshold",
      "Anybody may print it",
    ],
  },
  {
    kind: "mechanism",
    title: "What this deck is not saying",
    body: "Not that supplements do not work. Some ingredients have real if modest evidence and the gated reels cover individual ones once somebody qualified has signed them off. The claim here is narrower: the label is not the evidence, and reading it as though it were is what the packaging is designed to produce.",
    note: "⚕ Specific substances are held behind clinical review.",
  },
  {
    kind: "close",
    first: "The front is marketing.",
    second: "The asterisk is the honest part.",
    instruction: "Send this to whoever has a cart open.",
  },
];

export const CX36SupplementLabel: React.FC = () => (
  <CarouselDeck running="A supplement label" slides={slides} />
);

export const CX36_SLIDES = slides.length;
