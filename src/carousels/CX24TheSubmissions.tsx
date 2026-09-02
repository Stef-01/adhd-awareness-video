import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX24 — what four hundred and eighty people told parliament.
 *
 * The first native carousel and the one the slate says to build first: it is
 * `[needs sourcing]` but the source is a single paper, it is the
 * highest-credibility thing on either slate, and it proves the receipts shape.
 *
 * Series SV is this material as twelve separate reels. This is the same
 * material as one document, which is what the format is for — a reader who
 * wants the whole picture currently has to find twelve reels.
 *
 * [sourced] READ AT SOURCE 1 SEPTEMBER 2026. Hudson, Connell, Kurumlian,
 * Fernandes, Bhurawala & Poulton, International Journal of Environmental
 * Research and Public Health, January 2026, doi:10.3390/ijerph23010123.
 *
 * Reading it corrected three things this deck had wrong from the summary:
 *
 *  1. The 68% category is "Access and affordability", not "Medicare-funded
 *     psychology and psychiatry". The number was right and the label was not.
 *  2. Slide 02 said the submissions had "no prompts". The authors state the
 *     opposite — they were prompted by the published terms of reference, and
 *     say that biased the responses substantially. Rewritten.
 *  3. Slide 09 guessed at the selection bias. The paper measures it: 86%
 *     female, 80% with ADHD themselves, 45% from NSW. The real numbers are
 *     better than our guess and they are now on the slide.
 *
 * 480 of 505 individual submissions; 25 were held back for validation.
 *
 * THE n IS ON EVERY SLIDE. Series SV's house rule, and it is the whole reason
 * this deck is worth more than a sentiment. Without the denominator these are
 * opinions; with it they are a finding somebody has to argue with.
 *
 * SLIDE 09 IS THE SELF-CRITIQUE AND IT IS NOT OPTIONAL. A deck that quotes a
 * corpus eight times without naming its selection bias is doing the thing it
 * accuses headlines of. Four hundred and eighty people managed a written
 * submission to a parliamentary committee; think about what that selects for.
 *
 * DO NOT SAY the submissions are representative. They are self-selected and the
 * deck says so before anybody else can.
 */

const N = "of 480 submissions";

const slides: Slide[] = [
  {
    kind: "hook",
    head: "480 people told parliament what was wrong.",
    sub: "They wrote it down, a committee read it, and somebody counted. This is the count.",
  },
  {
    kind: "mechanism",
    title: "Why this is not a survey, and not an open field either",
    body: "Nobody ticked a box. These were written submissions to a Senate inquiry, in people's own words, later read and categorised by researchers. They were prompted by the inquiry's published terms of reference — the authors say so plainly — so this is not an open field. It is closer to a very long, very unstructured answer.",
    note: "Hudson et al., IJERPH, January 2026. 480 submissions from people with lived experience.",
  },
  {
    kind: "stat",
    value: "46%",
    title: "Cost. And waiting. Exactly level.",
    body: `Named as a problem in the same share ${N}. Not close — the same. Fixing either one on its own leaves the other exactly where it was.`,
  },
  {
    kind: "stat",
    value: "71%",
    title: "Asked for affordable, accessible care",
    body: `"Affordable access to services", the paper's own label, and the single most requested thing ${N}. Nothing else comes close to seven in ten.`,
  },
  {
    kind: "stat",
    value: "59%",
    title: "Said the support stops at the diagnosis",
    body: `Ongoing support and therapy, the second most requested thing ${N}. Assessment is a service with an end date. What comes after it mostly is not a service at all.`,
  },
  {
    kind: "stat",
    value: "27%",
    title: "Raised gender bias",
    body: `More than a quarter ${N} raised it in a corpus about barriers to assessment and support. It is the sixth most frequent problem category in the paper.`,
  },
  {
    kind: "stat",
    value: "68%",
    title: "Named the same solution",
    body: `Access and affordability — the paper's own category label. Not what people wanted, but what they proposed doing about it, and two-thirds landed in the same place.`,
  },
  {
    kind: "list",
    title: "What is not on the list",
    body: "Every ranked category people asked for. Read it and notice what is not on it.",
    items: [
      "Affordable, accessible care — 71%",
      "Ongoing support and therapy — 59%",
      "Sensitive provision, diverse groups — 43%",
      "NDIS recognition — 40%",
      "School and workplace support — 34%",
      "Awareness — not a ranked category",
    ],
  },
  {
    kind: "mechanism",
    title: "Who did not write one",
    body: "The authors are explicit about this. 86% of respondents were female. 80% had ADHD themselves. 45% were from New South Wales. They note that people from non-English backgrounds, with lower literacy, or with greater ADHD-related impairment are likely under-represented, because a written submission selects for the capacity to write one.",
    note: "Their words, not ours. This is real evidence and a filtered sample, and both are true at once.",
  },
  {
    kind: "close",
    first: "They were not short of awareness.",
    second: "They were short of appointments.",
    instruction: "Send this to whoever books the awareness budget.",
  },
];

export const CX24TheSubmissions: React.FC = () => (
  <CarouselDeck running="What 480 people told parliament" slides={slides} />
);

export const CX24_SLIDES = slides.length;
