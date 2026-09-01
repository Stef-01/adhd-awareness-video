import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX32 — where the evidence is thin.
 *
 * ⚕ AND [needs sourcing]. Supplements, apps, coaching, cold water.
 *
 * THE CLAIM IS NARROW AND MUST STAY NARROW. Not "these do not work" —
 * "nobody has measured this properly", which is different, more defensible
 * and more useful. Every slide is phrased as an absence of measurement
 * rather than as a negative finding, and an edit that hardens any of them
 * into "does not work" needs evidence we do not have.
 *
 * ⚕ because four of the specific substances people will expect here —
 * sugar, magnesium, omega-3, gut health — are clinically gated in their
 * reel form and stay gated. The deck names the category and does not
 * adjudicate the substances.
 *
 * DO NOT MOCK ANYONE. Every item is something a person tried because the
 * system made them wait a year.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Where the evidence is thin.",
    sub: "Not \"this does not work\". \"Nobody has measured it properly\", which is a different sentence.",
  },
  {
    kind: "mechanism",
    title: "Why the distinction matters",
    body: "\"It does not work\" is a finding and needs a study behind it. \"Nobody has measured this\" is an observation about the literature and needs only that you have looked. Almost everything in this category is the second one being sold as the first, in both directions.",
    note: "⚕ Specific substances are gated. This deck names categories.",
  },
  {
    kind: "list",
    title: "Wellness protocols",
    body: "Keep the practice if you like it. The claim attached to it is the problem.",
    items: [
      "Cold water, breathwork, fasting",
      "Real effects on alertness, plausibly",
      "No trial has measured ADHD outcomes",
      "Feeling alert is not treatment",
    ],
  },
  {
    kind: "list",
    title: "Apps and digital tools",
    body: "There is no standard for an app to be friendly to.",
    items: [
      "Enormous market, very little trial data",
      "A few have been studied. Most have not",
      "\"Designed for ADHD\" certifies nothing",
      "Neither does an expert on the About page",
    ],
  },
  {
    kind: "list",
    title: "Coaching",
    body: "Unregulated and sometimes useful are both true. Ask about training and about what happens if it does not help.",
    items: [
      "Unregulated in Australia",
      "Anybody may use the title",
      "Some of it is genuinely useful",
      "Unmeasured, so you cannot compare any of it",
    ],
  },
  {
    kind: "list",
    title: "Supplements",
    body: "The gated reels cover individual substances once somebody qualified has signed them off.",
    items: [
      "A huge category with a few real signals",
      "And a great many with none at all",
      "Effect sizes, where they exist, are small",
      "⚕ We do not adjudicate specific ones here",
    ],
  },
  {
    kind: "mechanism",
    title: "What to ask before you spend money",
    body: "Has anybody measured this outcome, in people like me, and compared it with doing nothing? If the answer is no, that is not a reason never to try it. It is a reason not to pay a lot for it and not to feel like a failure when it does not work.",
    note: "The wait is why people try things. That is not a character flaw.",
  },
  {
    kind: "close",
    first: "Nobody measured most of this.",
    second: "That is not the same as it failing.",
    instruction: "Send this to whoever has a cart open.",
  },
];

export const CX32WhereEvidenceIsThin: React.FC = () => (
  <CarouselDeck running="Where the evidence is thin" slides={slides} />
);

export const CX32_SLIDES = slides.length;
