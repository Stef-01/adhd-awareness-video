import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX18 — asking for adjustments at work.
 *
 * The conversation, the wording, the follow-up email, and what to do if it
 * stalls.
 *
 * DRAWS SC26, O05 and CM04. SC26 is the twelve-second version aimed at an
 * HR lead; this is aimed at the employee.
 *
 * [needs sourcing] on anything said about legal obligation. Employment law
 * differs by jurisdiction and the deck deliberately says "ask for" rather
 * than "you are entitled to", which is true everywhere and useful
 * everywhere.
 *
 * DO NOT PROMISE AN OUTCOME. Some employers say no, and a person who was
 * told this always works is worse off than one who was told to get it in
 * writing.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Asking for adjustments, without disclosing more than you want to.",
    sub: "You can ask for a change to how you work without handing over a diagnosis.",
  },
  {
    kind: "mechanism",
    title: "What you are actually asking for",
    body: "An adjustment is a change to how the work is done, not a reduction in it. That framing matters, because the objection you will meet is almost always about fairness rather than about cost.",
    note: "Three of the most useful ones have no budget line at all.",
  },
  {
    kind: "list",
    title: "Start with the smallest three",
    body: "Ask for cheap and specific first. It is much harder to refuse and it builds the record.",
    items: [
      "Instructions in writing after meetings",
      "One deadline at a time, not a cluster",
      "A quieter place, or headphones",
      "None of these costs anything",
    ],
  },
  {
    kind: "list",
    title: "How much to disclose",
    body: "Disclosure is a decision with consequences in both directions and nobody else gets to make it for you.",
    items: [
      "You can describe the need, not the cause",
      "\"I work better with written instructions\"",
      "You do not have to name a diagnosis",
      "You may choose to. That is your call",
    ],
  },
  {
    kind: "list",
    title: "Say it like this",
    body: "The last sentence is the whole conversation. Everything before it is setup.",
    items: [
      "\"I want to talk about how I work best.\"",
      "\"Two things would make a real difference.\"",
      "Name them. Be specific.",
      "\"Can we put that in writing?\"",
    ],
  },
  {
    kind: "mechanism",
    title: "The follow-up email is the adjustment",
    body: "A conversation is not a change. An email that says \"thanks for meeting — confirming we agreed X and Y\" is what makes it real, and it is the step almost everybody skips.",
    note: "Send it the same day, and keep the reply.",
  },
  {
    kind: "list",
    title: "If it stalls",
    body: "A trial with a review date is the easiest yes anybody can give you.",
    items: [
      "Ask what the obstacle is, specifically",
      "Offer a trial period with a review date",
      "Ask who else needs to agree",
      "Keep every email in one folder",
    ],
  },
  {
    kind: "close",
    first: "You are not asking for less work.",
    second: "You are asking to do it differently.",
    instruction: "Send this to whoever is drafting that email.",
  },
];

export const CX18AskingForAdjustments: React.FC = () => (
  <CarouselDeck running="Asking for adjustments at work" slides={slides} />
);

export const CX18_SLIDES = slides.length;
