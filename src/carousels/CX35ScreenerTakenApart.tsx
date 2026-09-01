import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX35 — an online screener, taken apart.
 *
 * Question by question: what it can tell you, what it cannot, and where the
 * funnel goes.
 *
 * DRAWS SC14 and SC15.
 *
 * DO NOT NAME A SCREENER OR A CLINIC. The pattern is the subject. Naming
 * turns a public-good deck into a competitor attack and invites a reply we
 * cannot fund.
 *
 * DO NOT SAY SCREENERS ARE WORTHLESS. A positive screener is a good reason
 * to book, and the deck says so twice. The claim is about what gets
 * concluded from it.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "You did the online test. Here is what it did.",
    sub: "Not worthless. Just not the thing everybody thinks it is.",
  },
  {
    kind: "mechanism",
    title: "What a screener is for",
    body: "It sorts likely from unlikely, quickly, so that limited assessment time goes to the people most likely to need it. That is a real and useful job. It is not the same job as deciding whether somebody has a condition.",
    note: "A high score is a good reason to book. It is not a result.",
  },
  {
    kind: "list",
    title: "What the questions can do",
    body: "Speed is the whole design goal, and speed is what makes it useful for triage.",
    items: [
      "Ask how often something happens now",
      "Compare your answers to a threshold",
      "Flag that the pattern is worth checking",
      "Do all that in ninety seconds",
    ],
  },
  {
    kind: "list",
    title: "What they cannot do",
    body: "Four things an assessment does that no questionnaire can, and any of them can change the answer.",
    items: [
      "Ask what else might explain it",
      "Check sleep, mood, thyroid, trauma",
      "Establish that it started in childhood",
      "Weigh impairment across two settings",
    ],
  },
  {
    kind: "list",
    title: "The questions that are not there",
    body: "The absent questions are the ones that decide the outcome.",
    items: [
      "What has this cost you?",
      "Was it like this at school?",
      "What else is going on right now?",
      "How are you sleeping?",
    ],
  },
  {
    kind: "mechanism",
    title: "Where the last button goes",
    body: "Follow it. If the result page has exactly one destination and that destination is a booking form for one provider, the result was not the product — the booking was. That is not necessarily dishonest and it is worth knowing before you read the score as neutral.",
    note: "Run the same test on us. If our result sends you to one place instead of a list, we have the same problem.",
  },
  {
    kind: "list",
    title: "What to actually do with a high score",
    body: "The score opens the conversation. It does not finish it.",
    items: [
      "Screenshot it. It is useful context",
      "Take it to a GP, not to a conclusion",
      "Say what it cost you, not what you scored",
      "Ask for a referral pathway",
    ],
  },
  {
    kind: "close",
    first: "You did not get a result.",
    second: "You got a reason to ask.",
    instruction: "Send this to whoever just took one.",
  },
];

export const CX35ScreenerTakenApart: React.FC = () => (
  <CarouselDeck running="An online screener, taken apart" slides={slides} />
);

export const CX35_SLIDES = slides.length;
