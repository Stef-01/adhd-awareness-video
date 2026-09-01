import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX46 — the four rules we published, and how to hold us to them.
 *
 * CM14 at length. What we do with what people tell us.
 *
 * DO NOT SOFTEN ANY OF THE FOUR. Each costs something — paraphrase costs
 * impact, asking first costs speed, removal on request costs an asset, and
 * never using a comment as a testimonial costs the easiest marketing there
 * is. A version with a hedge in it is worse than not posting.
 *
 * THIS DECK IS A PREREQUISITE FOR CX03 AND CM12. Neither can use anybody's
 * words until this exists and has been honoured.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "What we do with what you tell us.",
    sub: "Four rules, published so somebody can hold us to them. Each one costs us something.",
  },
  {
    kind: "mechanism",
    title: "Why this is a post and not a policy page",
    body: "A policy page is where an organisation puts the things it hopes nobody reads. Putting it in the feed, in the same format as everything else, is the difference between having a rule and being accountable to one.",
    note: "If we break one of these, this post was a lie. That is the intended stake.",
  },
  {
    kind: "list",
    title: "01 — We paraphrase",
    body: "The cost is real: a paraphrase is always less shareable than the sentence somebody actually wrote.",
    items: [
      "Your words stay yours by default",
      "We describe, we do not quote",
      "Unless you tell us otherwise",
      "Costs us impact. Quotes travel further",
    ],
  },
  {
    kind: "list",
    title: "02 — We ask first",
    body: "Asking turns a same-day post into a week-long one. That is the price.",
    items: [
      "Every time, before anything goes out",
      "Specifically, not in a blanket notice",
      "You can say no without a reason",
      "Costs us speed",
    ],
  },
  {
    kind: "list",
    title: "03 — We remove on request",
    body: "The moment there is an exception for popular posts, the rule is decorative.",
    items: [
      "No reason required",
      "No conversation needed",
      "Even after it has done well",
      "Costs us an asset, occasionally a good one",
    ],
  },
  {
    kind: "list",
    title: "04 — We never use it to sell",
    body: "Lived experience as promotional material is the specific thing this rule exists to prevent.",
    items: [
      "A comment is not a testimonial",
      "Not on the site, not in a pitch",
      "Not to a funder, not to a clinic",
      "Costs us the easiest marketing there is",
    ],
  },
  {
    kind: "mechanism",
    title: "How to hold us to it",
    body: "Reply and say so, publicly if you want. If something of yours is up and you did not agree to it, that is our error and it comes down the same day without a discussion. You do not need to explain and you do not need to be polite about it.",
    note: "CX43 is where our errors get published. This would go there too.",
  },
  {
    kind: "close",
    first: "A rule nobody can check",
    second: "is a preference.",
    instruction: "Send this to anyone deciding whether to reply.",
  },
];

export const CX46FourRules: React.FC = () => (
  <CarouselDeck running="The four rules, and how to hold us to them" slides={slides} />
);

export const CX46_SLIDES = slides.length;
