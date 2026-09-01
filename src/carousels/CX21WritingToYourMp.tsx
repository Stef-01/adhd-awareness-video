import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX21 — writing to your MP, in full.
 *
 * The long version of AD04, which is ninety seconds. This is the deck for
 * somebody who wants to do it properly.
 *
 * DO NOT NAME A PARTY, A MINISTER OR AN ELECTORATE. The letter works
 * whoever holds the seat and naming anybody dates the deck and picks a side
 * we have no business picking.
 *
 * [needs sourcing] on the recommendation count and the arithmetic on slide
 * five.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "One email. Here is the whole thing.",
    sub: "Shorter than you think, and the length is the reason it works.",
  },
  {
    kind: "mechanism",
    title: "What an electorate office actually does with it",
    body: "Correspondence is sorted by topic and counted. Nobody reads yours closely and everybody counts it, which is why four lines from many people beats four pages from one. Volume on a single topic is what produces a brief.",
    note: "That is not an insult. It is the mechanism, and it is usable.",
  },
  {
    kind: "list",
    title: "The four lines",
    body: "That is the entire letter. Adding to it costs you readers, not gains you weight.",
    items: [
      "\"I live in your electorate.\"",
      "\"I am writing about ADHD assessment waits.\"",
      "\"Which recommendations have been funded?\"",
      "\"I would appreciate a reply in writing.\"",
    ],
  },
  {
    kind: "list",
    title: "What makes it answerable",
    body: "A letter that can be answered has to be. A letter that cannot gets logged as sentiment.",
    items: [
      "A question, not a feeling",
      "One topic, not four",
      "A date or a document to point at",
      "A reply explicitly requested",
    ],
  },
  {
    kind: "list",
    title: "The number they will ask for",
    body: "It is an estimate scaled from an estimate. Saying so is what makes it credible.",
    items: [
      "\"How many people in my electorate?\"",
      "Take the adult prevalence estimate",
      "Multiply by the electorate's adults",
      "Show the working. Call it an estimate",
    ],
  },
  {
    kind: "mechanism",
    title: "If you get a reply",
    body: "Most offices reply and some do not, and the reply itself is the story either way. A response that answers the question is worth sharing. A response that does not is worth sharing for a different reason.",
    note: "Either way, the number of letters on that topic has gone up by one.",
  },
  {
    kind: "list",
    title: "If you want to do more",
    body: "A meeting request is the single most under-used thing on this list.",
    items: [
      "Ring and ask for fifteen minutes",
      "Expect a staffer. They write the brief",
      "Take one page and one ask",
      "Bookmark the consultation pages",
    ],
  },
  {
    kind: "close",
    first: "Nobody reads yours closely.",
    second: "Everybody counts it.",
    instruction: "Send this to your electorate group chat.",
  },
];

export const CX21WritingToYourMp: React.FC = () => (
  <CarouselDeck running="Writing to your MP, in full" slides={slides} />
);

export const CX21_SLIDES = slides.length;
