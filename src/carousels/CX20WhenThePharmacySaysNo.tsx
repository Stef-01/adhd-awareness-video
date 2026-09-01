import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX20 — what to do when the pharmacy says no.
 *
 * ⚕ AND ⛔, AND BOTH ARE REAL.
 *
 * ⚕ because it concerns medicine supply and scope of practice, and it
 * **needs a pharmacist's review before build, not before posting**. Scope
 * varies by state and by product, and getting it wrong sends somebody to
 * argue with a professional about that professional's own job.
 *
 * ⛔ because the shortage picture dates in weeks. REVIEW BY: monthly while
 * any notice is live, then retire rather than update.
 *
 * DO NOT SUGGEST A SUBSTITUTE, A DOSE OR A STRATEGY. Not one. The deck
 * points at the register, the prescriber and the pharmacist, and stops.
 *
 * DO NOT COACH PRESSURE. Pharmacists are the most accessible clinician in
 * the system and the ones absorbing a shortage on everybody's behalf.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "You are at the counter and the answer is no.",
    sub: "Here is what is actually happening, and what the person in front of you can and cannot do about it.",
  },
  {
    kind: "mechanism",
    title: "They did not cause this and cannot fix it",
    body: "Shortages are manufacturing and supply-chain events. The person at the counter has no access to stock that does not exist, and is having this conversation for the ninth time today.",
    note: "⚕ Needs a pharmacist's review before this is built. Scope varies by state and product.",
  },
  {
    kind: "list",
    title: "What they can often do",
    body: "Ask what they can do. It gets further than asking why they will not.",
    items: [
      "Check whether another branch has it",
      "Tell you who to ring next",
      "Contact your prescriber directly",
      "Explain what the notice actually says",
    ],
  },
  {
    kind: "list",
    title: "What they cannot do",
    body: "None of these are policy choices they are making.",
    items: [
      "Invent supply",
      "Change what you were prescribed",
      "Predict when it returns",
      "Any of this faster by being asked twice",
    ],
  },
  {
    kind: "list",
    title: "Where the real information is",
    body: "Check the register on the day. Do not rely on a post from last month.",
    items: [
      "The TGA shortage register, which is public",
      "It is current, and it is searchable",
      "Your prescriber, for anything clinical",
      "Not a reel. Including this one",
    ],
  },
  {
    kind: "mechanism",
    title: "\"Resolving\" is not \"resolved\"",
    body: "A regulator describing a national supply picture as improving is making a true statement about the country. Your pharmacy is not the country. Both things can be accurate at the same time and only one of them is about you.",
    note: "Quote the regulator's word exactly, or do not quote it.",
  },
  {
    kind: "list",
    title: "Before you leave the counter",
    body: "The last one is not politeness for its own sake. It is the difference between being helped twice and once.",
    items: [
      "Ask them to note it for your prescriber",
      "Ask what to do if it is still out",
      "Get the name of who you spoke to",
      "Say thank you. It is not their doing",
    ],
  },
  {
    kind: "close",
    first: "They are absorbing this as well.",
    second: "They did not cause any of it.",
    instruction: "Send this to whoever is about to lose it.",
  },
];

export const CX20WhenThePharmacySaysNo: React.FC = () => (
  <CarouselDeck running="What to do when the pharmacy says no" slides={slides} />
);

export const CX20_SLIDES = slides.length;
