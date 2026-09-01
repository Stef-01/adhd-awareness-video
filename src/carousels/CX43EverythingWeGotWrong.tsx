import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX43 — everything we got wrong.
 *
 * One correction per slide, with what changed and who prompted it. The long
 * version of CM18.
 *
 * REAL CORRECTIONS ONLY. The three below are in this repository's git
 * history and can be checked. **This deck does not ship with invented
 * examples**, and by the time it is built there will very likely be more.
 *
 * DO NOT CREDIT ANYONE BY NAME WITHOUT ASKING. The pushback came from real
 * people and being named is their decision.
 *
 * WHY IT IS WORTH POSTING. Every account in this category claims to be
 * evidence-led and almost none ever publish a correction, because a
 * correction looks like a loss. It is the only observable difference
 * between an account that checks things and an account that says it does.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Everything we have got wrong so far.",
    sub: "Three, with what changed. There will be more, and they will go here too.",
  },
  {
    kind: "mechanism",
    title: "Why this is not a loss",
    body: "Every account in this category says it is evidence-led. Almost none of them ever publish a correction, which means the claim is unfalsifiable and therefore worth nothing. This page is the only thing that distinguishes an account that checks from one that says it checks.",
    note: "If we get one wrong, tell us. It ends up here.",
  },
  {
    kind: "list",
    title: "01 — A quote we could not produce",
    body: "We had the attribution year wrong and concluded the quote did not exist. It did. The lesson was about our method, not the source.",
    items: [
      "We pulled a reel over an unverifiable quote",
      "Three search engines returned nothing",
      "The quote was real. Our searching was not",
      "Restored, with the correct date",
    ],
  },
  {
    kind: "list",
    title: "02 — A claim from a publisher blurb",
    body: "A detail that was true enough to feel safe and was not in the source.",
    items: [
      "A reel said two books came from one desk",
      "The interview supported one of them",
      "The other came from marketing copy",
      "Copy narrowed to what was actually said",
    ],
  },
  {
    kind: "list",
    title: "03 — A submission that was Hansard",
    body: "Provenance assumed rather than checked. The claim survived; the framing did not.",
    items: [
      "A quote filed as a written submission",
      "It was committee testimony instead",
      "Different document, different weight",
      "Reel rebuilt around the correction",
    ],
  },
  {
    kind: "mechanism",
    title: "What we are still not sure about",
    body: "Twelve reels currently quote percentages from a paper nobody here has opened at source. They are marked as needing sourcing in our own planning documents and they are on the list to verify. Saying so before somebody finds it is the whole point of this page.",
    note: "That is a live debt, not a historical one.",
  },
  {
    kind: "list",
    title: "How to tell us",
    body: "You do not need to be polite about it and you do not need to be sure.",
    items: [
      "Reply, or DM. Either is fine",
      "Point at the specific claim",
      "We would rather know early",
      "We will say so here either way",
    ],
  },
  {
    kind: "close",
    first: "A correction looks like a loss.",
    second: "It is the only proof we check.",
    instruction: "Send this to whoever says we never admit anything.",
  },
];

export const CX43EverythingWeGotWrong: React.FC = () => (
  <CarouselDeck running="Everything we got wrong" slides={slides} />
);

export const CX43_SLIDES = slides.length;
