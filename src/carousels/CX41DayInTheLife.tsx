import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX41 — a "day in the life" post, fact-checked.
 *
 * A composite of the genre, annotated with what is fair and what is
 * invented.
 *
 * COMPOSITE ONLY. Never a real creator's post, never a quote, never
 * anything identifiable. The deck says so on slide two. Fact-checking a
 * named individual is a fight, not a public good, and it is one we would
 * deserve to lose.
 *
 * DRAWS TR13 and SC17.
 *
 * DO NOT SNEER AT CREATORS. Most of them are describing something real and
 * doing it for free. The failure is in the format, and the deck says which
 * parts of the genre are actually accurate — three of the six.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "A day in the life, fact-checked.",
    sub: "A composite, not anybody's actual post. Three of these are fair. Three are the format talking.",
  },
  {
    kind: "mechanism",
    title: "Why it is a composite",
    body: "Fact-checking a named creator is a fight rather than a public good, and most of them are describing something real for free. What follows is the genre, assembled from its recurring parts, so the criticism lands on the format instead of on a person.",
    note: "Three of the six below are accurate. That matters as much as the other three.",
  },
  {
    kind: "list",
    title: "Fair — \"I could not start until 4pm\"",
    body: "The single most accurate thing the genre produces.",
    items: [
      "Genuinely the shape of the day",
      "Urgency as the only available ignition",
      "Widely reported, well described",
      "Nothing wrong with this one",
    ],
  },
  {
    kind: "list",
    title: "Fair — the tidy-instead-of-work bit",
    body: "Comedy is not the same as inaccuracy.",
    items: [
      "Productive avoidance, correctly named",
      "Recognisable and honestly described",
      "Usually the funniest part",
      "Also entirely real",
    ],
  },
  {
    kind: "list",
    title: "Fair — the 3am wide awake",
    body: "The genre is good at describing and weaker at explaining.",
    items: [
      "Real, common, and rarely explained",
      "Often the most useful thirty seconds",
      "Rarely oversold",
      "Keep it",
    ],
  },
  {
    kind: "list",
    title: "The format talking — the tidy resolution",
    body: "The resolution is a structural requirement of the format, and it teaches the viewer that they are failing at something everybody else finished.",
    items: [
      "A day that ends fixed",
      "Because a video needs an ending",
      "Real days do not resolve at 6pm",
      "This is the one that does harm",
    ],
  },
  {
    kind: "list",
    title: "The format talking — the routine that holds",
    body: "The follow-up is the interesting video and it is almost never made.",
    items: [
      "Shown working on the day it is filmed",
      "Not on day forty",
      "Almost none of them are followed up",
      "Ask what happened in six weeks",
    ],
  },
  {
    kind: "list",
    title: "The format talking — the undisclosed thing",
    body: "SC15 is the reel about where the last button goes.",
    items: [
      "A product, in shot, unmentioned",
      "A protocol with a checkout attached",
      "Disclosure is a legal minimum",
      "Not a favour, and not optional",
    ],
  },
  {
    kind: "close",
    first: "Half of the genre is accurate.",
    second: "The other half is the ending.",
    instruction: "Send this to whoever watches a lot of these.",
  },
];

export const CX41DayInTheLife: React.FC = () => (
  <CarouselDeck running="A day in the life, fact-checked" slides={slides} />
);

export const CX41_SLIDES = slides.length;
