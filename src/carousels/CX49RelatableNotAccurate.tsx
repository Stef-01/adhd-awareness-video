import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX49 — relatable is not accurate.
 *
 * Why recognition is not a threshold.
 *
 * THE DECK MOST DIRECTLY CRITICAL OF THE FORMAT IT IS PUBLISHED IN, this
 * slate included, and it names that on its own slide. A critique of the
 * symptom-list genre published as a well-designed carousel by an account
 * that makes symptom lists is only honest if it says so.
 *
 * ✎ Drawn from SC17 and CX12.
 *
 * DO NOT SAY SELF-RECOGNITION IS WORTHLESS. Most of this library exists
 * because somebody recognised themselves in something. It is a reason to
 * look, not a finding.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "\"This is so me.\"",
    sub: "So is everyone. That is not an insult and it is not an argument — it is the actual problem with the format.",
  },
  {
    kind: "mechanism",
    title: "Why recognition feels like evidence",
    body: "A list of relatable traits produces a strong feeling of being understood, and that feeling is almost entirely independent of whether the list describes anything specific. It is the same mechanism that makes horoscopes work, and it works on everybody.",
    note: "Including on us. This deck is about our own genre.",
  },
  {
    kind: "list",
    title: "True of almost everybody",
    body: "Every one of these appears on ADHD symptom lists and every one of them is near-universal.",
    items: [
      "I lose my keys",
      "I put things off",
      "I get distracted",
      "I am tired in the afternoon",
    ],
  },
  {
    kind: "list",
    title: "What actually separates it",
    body: "None of these are things a list can ask, and all four are what an assessment is for.",
    items: [
      "How much it costs you",
      "How long it has been like that",
      "Whether it started in childhood",
      "Whether it shows up in more than one place",
    ],
  },
  {
    kind: "mechanism",
    title: "Why the format keeps producing them",
    body: "A relatable list travels. A list of impairment thresholds does not. So the algorithm selects for the version that describes everybody, and the genre drifts towards a description of being human with a condition's name on it.",
    note: "This is a structural pressure, not a failure of individual creators.",
  },
  {
    kind: "list",
    title: "What a good list does differently",
    body: "Four things that make a list less shareable and more useful, which is the trade.",
    items: [
      "Describes behaviour, not traits",
      "Includes the cost, not just the pattern",
      "Says what it is not",
      "Names the threshold it cannot test",
    ],
  },
  {
    kind: "mechanism",
    title: "Including this one",
    body: "Everything in this set is a list of some kind and every deck in the pattern block is exactly the genre being criticised here. What we have tried to do is put the cost on every slide and the disclaimer on the last one. Judge whether that is enough.",
    note: "If a deck of ours reads as a horoscope, that is a failure. Tell us.",
  },
  {
    kind: "close",
    first: "Recognition is a reason to look.",
    second: "It is not a finding.",
    instruction: "Send this under the next symptom list.",
  },
];

export const CX49RelatableNotAccurate: React.FC = () => (
  <CarouselDeck running="Relatable is not accurate" slides={slides} />
);

export const CX49_SLIDES = slides.length;
