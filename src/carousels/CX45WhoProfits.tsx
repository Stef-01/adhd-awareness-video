import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX45 — who profits from awareness month.
 *
 * WE ARE ON THE LIST, on our own slide, and that is the only reason the
 * deck is postable. A post naming everybody who benefits from October
 * except its author is an advertisement wearing a critique.
 *
 * DO NOT NAME A COMPANY OR A CLINIC. Categories only. Naming turns a
 * public-good deck into a competitor attack and invites a reply we cannot
 * fund.
 *
 * DO NOT SAY AWARENESS IS WORTHLESS. It found a lot of the people currently
 * stuck on the waiting list. The claim is that a month of concentrated
 * attention is also a market, and that the market is visible once you count
 * it.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Who makes money in October.",
    sub: "Five categories, and the fifth one is us.",
  },
  {
    kind: "mechanism",
    title: "Awareness is also a market",
    body: "A month of concentrated attention on one condition moves real money, and almost none of the coverage of it mentions that. This is not an argument against awareness — it found many of the people currently waiting. It is an argument for counting.",
    note: "No company is named. Categories only, including our own.",
  },
  {
    kind: "list",
    title: "01 — Assessment clinics",
    body: "A faster booking page is not a faster assessment.",
    items: [
      "Advertising spend peaks in October",
      "\"Fast assessment\" is the usual promise",
      "Demand rises. Capacity does not",
      "The wait after booking is unchanged",
    ],
  },
  {
    kind: "list",
    title: "02 — Supplements",
    body: "CX36 is the deck about reading the label.",
    items: [
      "A large market with thin evidence",
      "\"Supports focus\" is a permitted phrase",
      "October is the highest-volume month",
      "The asterisk is the honest part",
    ],
  },
  {
    kind: "list",
    title: "03 — Apps, planners and tools",
    body: "Useful and unmeasured are not opposites.",
    items: [
      "\"ADHD-friendly\" certifies nothing",
      "No standard exists to be friendly to",
      "Some of it genuinely helps",
      "None of it was tested against anything",
    ],
  },
  {
    kind: "list",
    title: "04 — Media",
    body: "CX19 is the deck about reading those stories.",
    items: [
      "Traffic, in a predictable month",
      "Which is not a criticism by itself",
      "It is why the same six stories recur",
      "And why the numbers get swapped",
    ],
  },
  {
    kind: "list",
    title: "05 — Us",
    body: "Every question on the other four slides applies here. Ask it.",
    items: [
      "A directory grows its audience in October",
      "We are asking you to follow us right now",
      "We do not take a cut of any booking",
      "Ask us anything you would ask them",
    ],
  },
  {
    kind: "mechanism",
    title: "The counting exercise",
    body: "Count the ADHD advertisements you see this month. Not to be angry about them — several are from services that help. Count them because the number is surprising and because it is the only way to see the shape of the thing.",
    note: "SC20 is the twelve-second version of this.",
  },
  {
    kind: "close",
    first: "Awareness is a month.",
    second: "It is also a market.",
    instruction: "Send this to whoever booked the morning tea.",
  },
];

export const CX45WhoProfits: React.FC = () => (
  <CarouselDeck running="Who profits from awareness month" slides={slides} />
);

export const CX45_SLIDES = slides.length;
