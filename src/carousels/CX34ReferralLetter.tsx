import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX34 — a referral letter, annotated.
 *
 * ⚕ AND [needs sourcing]. What each part of a referral is for and what a
 * good one contains, aimed at both sides of the appointment.
 *
 * CONSTRUCTED LETTER. Not a real one, and the deck says so.
 *
 * DO NOT TELL A GP HOW TO WRITE A REFERRAL. That is what the ⚕ is for. The
 * deck explains to a patient what the parts are, so they can supply the
 * information rather than hope it is guessed, and its framing is towards
 * the clinician rather than at them.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "What is in a referral, and why it matters.",
    sub: "Constructed, not real. The parts are the same and most people never see one.",
  },
  {
    kind: "mechanism",
    title: "Why the letter decides the appointment",
    body: "The specialist reads it before you arrive and it sets what the appointment is about. A thin referral means the first twenty minutes get spent rebuilding information you could have supplied in advance.",
    note: "⚕ This explains the parts. It does not tell anybody how to write one.",
  },
  {
    kind: "list",
    title: "The parts that are always there",
    body: "Four blocks. The second one is the one that varies most.",
    items: [
      "Who you are, and who is referring",
      "What the question is",
      "Relevant history",
      "Current medicines and conditions",
    ],
  },
  {
    kind: "list",
    title: "What a good question looks like",
    body: "\"Patient requests\" and \"for assessment of\" produce noticeably different appointments.",
    items: [
      "\"For assessment of possible ADHD\"",
      "Not \"for review\"",
      "Not \"patient requests assessment\"",
      "The wording sets the appointment",
    ],
  },
  {
    kind: "list",
    title: "What you can supply",
    body: "You cannot write the letter. You can make sure the information exists to write it from.",
    items: [
      "Two dated examples from this year",
      "Anything from school, if it exists",
      "What you have already tried",
      "What it currently costs you",
    ],
  },
  {
    kind: "list",
    title: "What to ask your GP",
    body: "Referrals expire and some are addressed to a named clinician. Both catch people out.",
    items: [
      "\"Can I see what you have written?\"",
      "\"Does it mention childhood?\"",
      "\"How long is it valid for?\"",
      "\"Who is it addressed to?\"",
    ],
  },
  {
    kind: "mechanism",
    title: "If the referral is thin",
    body: "It is usually not indifference. It is ten minutes and thirty patients. Offering a one-page summary of your own is the most useful thing a person can do here, and most GPs will take it gratefully.",
    note: "Bring the page. It is the cheapest intervention in this whole set.",
  },
  {
    kind: "close",
    first: "The letter arrives before you do.",
    second: "Make sure it says something.",
    instruction: "Send this to whoever is getting referred.",
  },
];

export const CX34ReferralLetter: React.FC = () => (
  <CarouselDeck running="A referral letter, annotated" slides={slides} />
);

export const CX34_SLIDES = slides.length;
