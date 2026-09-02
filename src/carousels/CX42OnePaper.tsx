import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX42 — one paper, read properly.
 *
 * REWRITTEN 1 SEPTEMBER 2026, once the gate was discharged. The slate's
 * condition was that this deck does not exist until somebody has read a
 * real paper at source, because a constructed example defeats the entire
 * purpose — the reader has to be able to go and open the thing.
 *
 * The paper is Hudson, Connell, Kurumlian, Fernandes, Bhurawala & Poulton,
 * International Journal of Environmental Research and Public Health,
 * January 2026, doi:10.3390/ijerph23010123. It was chosen because twelve of
 * our reels and two of our carousels already depended on it, so reading it
 * properly discharged that debt across the whole library at once.
 *
 * THE SLATE ALSO SAID: do not pick a paper that flatters us, and if the
 * honest reading undercuts something we have published, that is the more
 * valuable deck. It undercut three things. All three are on slide seven,
 * which is the reason this deck is worth anybody's time.
 *
 * [sourced] — and the sourcing is the subject, not a footnote.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "One paper, read properly.",
    sub: "Not a summary of it. The paper, taken apart, including the three things it proved we had wrong.",
  },
  {
    kind: "mechanism",
    title: "Why this paper",
    body: "Because twelve of our reels and two of our carousels already quoted it, from a summary, without anybody here having opened it. We had written that down in public. This deck is what happened when somebody finally did.",
    note: "Hudson et al., IJERPH, January 2026. doi:10.3390/ijerph23010123. Open access.",
  },
  {
    kind: "list",
    title: "01 — What question did it ask?",
    body: "It analysed written submissions to the 2023 Australian Senate inquiry, using AI-assisted thematic analysis with human validation.",
    items: [
      "What do people with ADHD say is wrong",
      "What do they say they want",
      "And what do they propose",
      "In their own written words",
    ],
  },
  {
    kind: "list",
    title: "02 — Who was in it?",
    body: "The demographics are the most important slide here and they are the ones a summary never carries.",
    items: [
      "480 submissions, of 505 received",
      "25 held back to validate the model",
      "86% of respondents were female",
      "80% had ADHD themselves. 45% NSW",
    ],
  },
  {
    kind: "list",
    title: "03 — What did it find?",
    body: "Every figure we have published from this paper is in that range and every one of them checked out.",
    items: [
      "Cost 46%. Wait times 46%",
      "Affordable access wanted: 71%",
      "Ongoing support wanted: 59%",
      "Top proposed solution: 68%",
    ],
  },
  {
    kind: "list",
    title: "04 — What does it not say?",
    body: "The limitations section is where the useful reading is, and it is the section coverage skips.",
    items: [
      "Not that this is representative",
      "The authors call it participation bias",
      "The terms of reference prompted it",
      "Which they say biased responses a lot",
    ],
  },
  {
    kind: "list",
    title: "05 — What it proved we had wrong",
    body: "The number was right and the label was wrong, which is the kind of error that survives everything except somebody opening the paper.",
    items: [
      "Our label on the 68% was incorrect",
      "We said \"no prompts\". There were prompts",
      "We guessed a bias the paper measures",
      "Three errors, from one summary",
    ],
  },
  {
    kind: "mechanism",
    title: "06 — Then compare it with the coverage",
    body: "We were the coverage. A secondary summary said the 68% category was Medicare-funded psychology and psychiatry; the paper says access and affordability. One is a specific policy and the other is a category heading, and the difference is the entire meaning of the finding.",
    note: "Do this to our posts. It is how these three were found.",
  },
  {
    kind: "close",
    first: "A summary teaches you one fact.",
    second: "One paper teaches you the method.",
    instruction: "Send this to whoever quotes studies at you.",
  },
];

export const CX42OnePaper: React.FC = () => (
  <CarouselDeck running="One paper, read properly" slides={slides} />
);

export const CX42_SLIDES = slides.length;
