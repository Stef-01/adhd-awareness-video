import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX27 — what the guideline says you should get.
 *
 * ⚕ AND [needs sourcing] ON EVERY LINE. The Australian ADHD guideline
 * exists and is endorsed; this deck translates it into what it means for
 * one person.
 *
 * DO NOT QUOTE A RECOMMENDATION NUMBER OR WORDING WE HAVE NOT READ AT
 * SOURCE. Paraphrasing a clinical guideline from a summary is the single
 * easiest way to publish something a clinician will correctly tear apart,
 * and this deck is aimed partly at clinicians.
 *
 * DRAWS Z07 and AD12. Z07 is the reel about it being unfunded; AD12 is how
 * a guideline becomes funded. This is the content of the thing itself.
 *
 * DO NOT PROMISE ANY OF IT. A guideline describes good practice. It does
 * not entitle anybody to anything, and the deck says so before it starts.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "There is a guideline. Almost nobody has read it.",
    sub: "What it says good care looks like, and why saying so does not make it happen.",
  },
  {
    kind: "mechanism",
    title: "What a guideline is, and is not",
    body: "It is a statement of what good practice looks like, written by the people who know and endorsed by the colleges. It is not a law, it is not a funding decision, and it does not entitle anybody to anything. Knowing what it says is still useful, because it tells you what to ask for.",
    note: "⚕ [needs sourcing] — every line below is verified at source before this posts.",
  },
  {
    kind: "list",
    title: "On assessment",
    body: "This is why a fifteen-question quiz cannot do it and why the appointment is long.",
    items: [
      "More than one source of information",
      "Developmental history, not just now",
      "Impairment across more than one setting",
      "Other explanations considered properly",
    ],
  },
  {
    kind: "list",
    title: "On treatment",
    body: "The deck names that these are discussed. It does not say what should be chosen.",
    items: [
      "A discussion, not a default",
      "Non-medication options considered too",
      "Review, at intervals, not once",
      "⚕ Specifics are for your clinician",
    ],
  },
  {
    kind: "list",
    title: "On who it is for",
    body: "Coping well is explicitly not a reason to stop looking.",
    items: [
      "Children, adolescents and adults",
      "Not only the classic presentation",
      "Including people who have coped well",
      "Including people diagnosed late",
    ],
  },
  {
    kind: "list",
    title: "On what should follow",
    body: "Fifty-nine per cent of 480 Senate submissions asked for exactly this.",
    items: [
      "Support that continues past diagnosis",
      "Coordination between the people involved",
      "Information given in a usable form",
      "A plan, written down",
    ],
  },
  {
    kind: "mechanism",
    title: "Endorsed is not implemented",
    body: "A guideline existing, a guideline being endorsed by the colleges, and a guideline being funded so services can follow it are three separate events. Australia has the first two. The gap between the second and the third is most of what this account is about.",
    note: "Nobody pays for a document. AD12 is the reel about that gap.",
  },
  {
    kind: "close",
    first: "This is what good looks like.",
    second: "Nobody funded it into existence.",
    instruction: "Send this to whoever says the system is fine.",
  },
];

export const CX27WhatTheGuidelineSays: React.FC = () => (
  <CarouselDeck running="What the guideline says you should get" slides={slides} />
);

export const CX27_SLIDES = slides.length;
