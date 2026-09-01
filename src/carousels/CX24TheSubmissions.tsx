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
 * [needs sourcing] Hudson, Connell, Kurumlian, Fernandes, Bhurawala & Poulton,
 * International Journal of Environmental Research and Public Health, January
 * 2026, doi:10.3390/ijerph23010123. Every percentage here comes from that paper
 * and none of them has been read at source yet. **Open the paper before this
 * posts.** Twelve reels and one carousel now depend on a summary.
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
    title: "Why this is not a survey",
    body: "Nobody was handed a list of options. These were written submissions to a Senate inquiry, in people's own words, with no prompts and no categories to tick. What follows is what they raised unasked — which is why the numbers are lower than a survey's and mean considerably more.",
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
    body: `The single most requested thing ${N}, and the least discussed anywhere else. Seven in ten people wrote it without being asked what they wanted.`,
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
    title: "Raised gender bias, unprompted",
    body: `Nobody asked a question about gender. More than a quarter ${N} brought it up anyway, in a field about barriers to assessment.`,
  },
  {
    kind: "stat",
    value: "68%",
    title: "Proposed the same solution",
    body: `Medicare-funded psychology and psychiatry. Not what people wanted — what they proposed doing about it, which is a harder thing to write, and two-thirds wrote the same one.`,
  },
  {
    kind: "list",
    title: "What is not on the list",
    body: "This is every category people asked for, ranked. Read it and notice what is missing.",
    items: [
      "Affordable, accessible care — 71%",
      "Ongoing support and therapy — 59%",
      "Sensitive provision, diverse groups — 43%",
      "NDIS recognition — 40%",
      "School and workplace support — 34%",
      "Awareness — does not appear",
    ],
  },
  {
    kind: "mechanism",
    title: "Who did not write one",
    body: "Four hundred and eighty people managed a written submission to a parliamentary committee. Think about what that selects for. People who knew it was happening. People who could get it written down. People not in prison, or in crisis, or working through a language barrier. This is real evidence and it is a filtered sample, and both of those are true at once.",
    note: "We do not claim to know what the missing submissions would have said. Only that they are missing.",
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
