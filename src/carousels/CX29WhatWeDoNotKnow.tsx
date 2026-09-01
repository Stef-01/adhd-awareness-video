import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX29 — what we do not know.
 *
 * The open questions, honestly listed. DRAWS S14, Y13, RS07, SV12, D07.
 *
 * THE MOST LIKELY DECK IN THIS SET TO BE SHARED BY A CLINICIAN, which is a
 * different and useful audience — and the reason to make it good rather
 * than merely humble.
 *
 * [needs sourcing] on each gap. An asserted absence of evidence is still an
 * assertion, and "nobody has studied this" needs the same checking as
 * "somebody has".
 *
 * DO NOT USE THIS TO IMPLY EVERYTHING IS UNCERTAIN. The things we do know
 * are extensive and the deck says so on slide two. A gap list without that
 * framing is ammunition for exactly the people it should not help.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "What we do not know.",
    sub: "An honest list, from an account that spends most of its time telling you what the evidence says.",
  },
  {
    kind: "mechanism",
    title: "First, what is not in doubt",
    body: "That it exists, that it is substantially heritable, that it responds to treatment in a large proportion of people, and that it turns up at broadly similar rates wherever anyone measures properly. None of what follows unsettles any of that.",
    note: "A gap list without this slide is ammunition for the wrong argument.",
  },
  {
    kind: "list",
    title: "Long-term outcomes",
    body: "The thing that matters most to a person is the thing measured least.",
    items: [
      "Most trials run for weeks or months",
      "People live with it for decades",
      "Very few studies follow anybody that long",
      "So the long view is mostly inference",
    ],
  },
  {
    kind: "list",
    title: "Adults, and especially older adults",
    body: "An entire age group is missing from the picture.",
    items: [
      "Most of the evidence base is children",
      "Adult research is newer and thinner",
      "Over sixty is almost absent",
      "Diagnosis rates there are near zero",
    ],
  },
  {
    kind: "list",
    title: "Women, across the life course",
    body: "Perception data is worth having. It is not measurement.",
    items: [
      "Historically under-represented in trials",
      "Hormonal effects are under-studied",
      "Most of what exists is recent",
      "And much of it is survey data",
    ],
  },
  {
    kind: "list",
    title: "The non-medication questions",
    body: "The things people actually do every day are the things nobody has funded a study of.",
    items: [
      "Which psychological supports work, for whom",
      "Body doubling: almost no trial evidence",
      "Coaching: unregulated and unmeasured",
      "Environmental changes: rarely trialled",
    ],
  },
  {
    kind: "list",
    title: "Australia specifically",
    body: "We cannot tell you how many people are waiting because nobody counts.",
    items: [
      "No national dataset worth the name",
      "Waits are estimated, not counted",
      "Costs are surveyed, not recorded",
      "Who is missing is entirely unknown",
    ],
  },
  {
    kind: "mechanism",
    title: "Why absence of research is not absence of the thing",
    body: "A question nobody funded is not a question that was answered no. Several of the gaps above exist because of who historically got studied rather than because of what was found, and treating an empty shelf as a finding is its own error.",
    note: "S14 and D07 are the reels about exactly this.",
  },
  {
    kind: "close",
    first: "We tell you what the evidence says.",
    second: "This is where there is not any.",
    instruction: "Send this to whoever thinks we oversell it.",
  },
];

export const CX29WhatWeDoNotKnow: React.FC = () => (
  <CarouselDeck running="What we do not know" slides={slides} />
);

export const CX29_SLIDES = slides.length;
