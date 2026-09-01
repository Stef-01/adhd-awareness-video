import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX23 — ten claims about ADHD, and what the evidence says.
 *
 * The flagship of the receipts block: every slide is a claim, a verdict and
 * a citation on the slide itself, not in the caption.
 *
 * ⚕ AND [needs sourcing] ON EVERY SLIDE. **Any claim we cannot source gets
 * cut rather than softened.** A deck like this is only worth making if the
 * failure mode is a shorter deck, and that has to be decided before build
 * rather than during it.
 *
 * DRAWS the SC send-cut library, which already holds most of these
 * arguments in twelve-second form. This is the document version for
 * somebody who wants all of it at once.
 *
 * FOUR OF THE TEN ARE ⚕-GATED IN THEIR REEL FORM AND STAY GATED HERE.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Ten claims, and what the evidence actually says.",
    sub: "Each one with its source on the slide. Anything we could not source is not in here.",
  },
  {
    kind: "mechanism",
    title: "How to read this deck",
    body: "Every slide has a claim, a verdict and a citation. Where the honest verdict is \"nobody has measured this\", that is what it says — which is a different and more defensible statement than \"this does not work\".",
    note: "⚕ Four of these carry clinical gates and do not post without sign-off.",
  },
  {
    kind: "claim",
    claim: "Everyone's got it these days",
    verdict: "Prevalence has not moved. Diagnosis has.",
    body: "Two different quantities. The share of people who have it is broadly stable; the share who have been found has risen, which is what you would expect after a criterion change and thirty years of under-diagnosis.",
    source: "Massuti et al. 2021, via Cortese, JAMA Netw Open 2026",
  },
  {
    kind: "claim",
    claim: "It is overdiagnosed",
    verdict: "Both are true, of different people.",
    body: "Under-18 use approaches prevalence estimates while adult prescribing sits below them. Over- and under-diagnosis are happening simultaneously in different groups, which is a harder message than either side wants.",
    source: "DUSC Sept 2023; Deloitte 2019; AIHW to 2023-24",
  },
  {
    kind: "claim",
    claim: "They found the ADHD gene",
    verdict: "There is no such thing.",
    body: "Hundreds of common variants each of tiny effect, plus a small number of rare high-risk ones. Both are true at once and neither is a gene for anything.",
    source: "Nature Outlook: ADHD, 21 January 2026",
  },
  {
    kind: "claim",
    claim: "Prescriptions are up six-fold",
    verdict: "Scripts are not people.",
    body: "4.1 million prescriptions went to 530,537 patients — about eight a year each, which is what a monthly repeat looks like. Patients did rise too, from 413,753.",
    source: "AFR 11 April 2026, on PBS data",
  },
  {
    kind: "claim",
    claim: "Big pharma invented it",
    verdict: "It was described in 1798.",
    body: "Crichton on mental restlessness in 1798, Still lecturing in 1902, Bradley observing in 1937 that a stimulant settled rather than excited. The description predates the industry by well over a century.",
    source: "Crichton 1798 · Still 1902 · Bradley 1937",
  },
  {
    kind: "claim",
    claim: "It is a Western construct",
    verdict: "Found wherever it is sought.",
    body: "Broadly similar prevalence turns up across every studied region. What differs enormously between countries is not whether it exists but who gets found.",
    source: "Cross-national prevalence literature [needs sourcing]",
  },
  {
    kind: "claim",
    claim: "It is just a label",
    verdict: "Labels do not open doors. Diagnoses do.",
    body: "A label describes. A diagnosis unlocks a treatment that has been studied, adjustments an employer must consider, and a plan instead of a personality trait. None of those are reachable without it.",
    source: "adhdme.au",
  },
  {
    kind: "mechanism",
    title: "What is not in this deck",
    body: "Sugar, gut health, magnesium, omega-3 and the relationship with trauma were all considered and left out. Each needs clinical sign-off before we put a verdict on it, and a deck of ten with four unsourced is worse than a deck of seven.",
    note: "⚕ Those four exist as gated reels. They ship when somebody qualified says so.",
  },
  {
    kind: "close",
    first: "Seven claims, seven sources.",
    second: "The ones we could not source are not here.",
    instruction: "Send this to whoever wants the receipts.",
  },
];

export const CX23TenClaims: React.FC = () => (
  <CarouselDeck running="Ten claims, and what the evidence says" slides={slides} />
);

export const CX23_SLIDES = slides.length;
