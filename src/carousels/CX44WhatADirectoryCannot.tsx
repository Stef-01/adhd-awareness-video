import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX44 — what a directory cannot do for you.
 *
 * The limits, stated before anybody discovers them.
 *
 * WHY IT COSTS US SOMETHING. Every line here is a reason somebody might not
 * use ADHDme, published by ADHDme. That is the point: a list of limits from
 * an organisation is only credible if publishing it is against its
 * interest, and this one is.
 *
 * DO NOT SOFTEN ANY OF IT into a feature. "We cannot assess you, but we can
 * help you find someone who will" turns a limit into a pitch and undoes the
 * deck.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Five things we cannot do for you.",
    sub: "Published by us, which is the only reason to believe the list.",
  },
  {
    kind: "mechanism",
    title: "Why an organisation publishing its limits is worth reading",
    body: "Anybody can list what they offer. A list of what they cannot do costs something to publish, and the cost is what makes it informative. Everything below is a reason somebody might reasonably not use us.",
    note: "None of these are softened into features. That would defeat it.",
  },
  {
    kind: "list",
    title: "We cannot assess you",
    body: "The people on the list do that. We are the list.",
    items: [
      "We are a list, not a clinic",
      "No one here diagnoses anybody",
      "Nothing on our site is an assessment",
      "Not a screener either",
    ],
  },
  {
    kind: "list",
    title: "We cannot treat you",
    body: "Anything that looks like it in our content is a mistake and we would want to hear about it.",
    items: [
      "No advice about medicine, ever",
      "No treatment recommendations",
      "Not from a post, not from a DM",
      "Not even a general one",
    ],
  },
  {
    kind: "list",
    title: "We cannot get you seen faster",
    body: "If a directory can move you up a queue, ask what it is being paid.",
    items: [
      "We have no waiting lists",
      "No priority access, for anybody",
      "Being listed is not an arrangement",
      "We do not take a cut of a booking",
    ],
  },
  {
    kind: "list",
    title: "We cannot guarantee availability",
    body: "We are a snapshot, and every snapshot is out of date the moment it is taken.",
    items: [
      "Listings go out of date",
      "Books close without telling us",
      "Fees change",
      "Check before you rely on any of it",
    ],
  },
  {
    kind: "list",
    title: "We cannot advocate for you personally",
    body: "The advocacy reels are for the reader to use. They are not us doing it on anybody's behalf.",
    items: [
      "Not to your employer",
      "Not to your school",
      "Not to your clinician",
      "We publish. You are the one in the room",
    ],
  },
  {
    kind: "mechanism",
    title: "What we can do",
    body: "Publish a vetted list, say what we checked, explain the system in plain words, and correct ourselves in public. That is the whole offer, and it is worth being clear about because an inflated one costs somebody a fortnight they did not have.",
    note: "CX43 is the corrections page. It is the other half of this one.",
  },
  {
    kind: "close",
    first: "This list costs us something.",
    second: "That is why it is worth reading.",
    instruction: "Send this to anyone expecting more of us.",
  },
];

export const CX44WhatADirectoryCannot: React.FC = () => (
  <CarouselDeck running="What a directory cannot do for you" slides={slides} />
);

export const CX44_SLIDES = slides.length;
