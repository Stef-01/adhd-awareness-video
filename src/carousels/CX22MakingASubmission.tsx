import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX22 — making a submission to an inquiry.
 *
 * Inquiries take lived experience as evidence and most people have no idea.
 *
 * [needs sourcing] AND ✎. **Read the committee's own guidance before this
 * is built**, not a summary of it. Getting this wrong wastes somebody's
 * afternoon and their courage, which is a worse outcome than not making the
 * deck.
 *
 * DRAWS AD15, SV01 and CX24. Four hundred and eighty people already did
 * this and it was counted — that is the argument for doing it.
 *
 * DO NOT PROMISE IT WILL BE PUBLISHED OR READ INDIVIDUALLY. Submissions can
 * be confidential, can be name-withheld, and are mostly read in aggregate.
 * Being surprised by that afterwards is worse than being told now.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Your experience counts as evidence.",
    sub: "Not as a metaphor. Committees take written submissions from people who live it, and they get counted.",
  },
  {
    kind: "mechanism",
    title: "What happened last time",
    body: "When an Australian Senate committee looked at ADHD it received hundreds of written submissions. Four hundred and eighty of them, from people with lived experience, were later analysed and quantified in a published paper. Cost and waiting times each turned up in 46% of them.",
    note: "That paper exists because those people wrote in. That is the whole argument.",
  },
  {
    kind: "list",
    title: "What a useful submission contains",
    body: "Specific beats eloquent. A dated example is worth a page of feeling.",
    items: [
      "What happened, with dates",
      "What it cost, in money and in time",
      "What would have changed the outcome",
      "One thing you want done",
    ],
  },
  {
    kind: "list",
    title: "What it does not need to be",
    body: "You can ask for your name to be withheld, or for the whole thing to be confidential.",
    items: [
      "Long. Two pages is plenty",
      "Formal. Plain words are fine",
      "Comprehensive. One story is a story",
      "Signed with your real name",
    ],
  },
  {
    kind: "list",
    title: "How to find an open one",
    body: "Bookmark all four once. Something is open more often than you would think.",
    items: [
      "Parliamentary committee inquiry pages",
      "State health consultation pages",
      "Federal department consultation hubs",
      "The advocacy bodies track them for you",
    ],
  },
  {
    kind: "mechanism",
    title: "What actually happens to it",
    body: "Most submissions are read in aggregate rather than individually, and a lot of them are summarised rather than quoted. That is not a reason to skip it — aggregate is how 480 of them became a finding with a denominator, which is worth considerably more than any one of them alone.",
    note: "It is read. It is usually not read the way you imagine.",
  },
  {
    kind: "list",
    title: "If you only do one thing",
    body: "Four sentences filed is worth more than ten pages you never finish.",
    items: [
      "Write four sentences",
      "What happened. What it cost.",
      "What would have helped. What you want.",
      "Send it before the closing date",
    ],
  },
  {
    kind: "close",
    first: "They already did this once.",
    second: "Somebody counted it, and it became a paper.",
    instruction: "Send this to whoever says nobody listens.",
  },
];

export const CX22MakingASubmission: React.FC = () => (
  <CarouselDeck running="Making a submission to an inquiry" slides={slides} />
);

export const CX22_SLIDES = slides.length;
