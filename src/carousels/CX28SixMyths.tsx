import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX28 — six myths, with the paper attached.
 *
 * The SC send-cut library as one document.
 *
 * ⚕ AND THE COMPOSITION IS THE GATE. Four of the obvious candidates —
 * sugar, gut health, magnesium, omega-3 — are clinically gated in their
 * reel form and stay gated here. They are named on the last content slide
 * as deliberately absent rather than quietly dropped, because a myth deck
 * that skips the four everybody expects looks evasive unless it says why.
 *
 * [needs sourcing] on every source line.
 *
 * DO NOT SOFTEN A CLAIM TO KEEP IT IN. Cut it instead. A shorter deck that
 * is right is the only version worth posting.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Six things people say, and the papers.",
    sub: "Each one with a source on the slide. The four you are expecting are missing on purpose, and slide eight says why.",
  },
  {
    kind: "mechanism",
    title: "How to read this",
    body: "Claim, verdict, source. Where the verdict is uncomfortable for our own side, it says so — two of the six below are ones this audience will not enjoy.",
    note: "⚕ [needs sourcing] on every citation. Verified before posting.",
  },
  {
    kind: "claim",
    claim: "Everyone's got it these days",
    verdict: "Prevalence has not moved. Diagnosis has.",
    body: "The share of people who have it is broadly stable. The share who have been found has risen, which is exactly what a criterion change plus decades of under-diagnosis produces.",
    source: "Massuti et al. 2021, via Cortese, JAMA Netw Open 2026",
  },
  {
    kind: "claim",
    claim: "They found the ADHD gene",
    verdict: "There is no such thing.",
    body: "Hundreds of common variants of tiny individual effect, plus a small number of rare high-risk ones. Both true simultaneously, and neither is a gene for anything.",
    source: "Nature Outlook: ADHD, 21 January 2026",
  },
  {
    kind: "claim",
    claim: "Big pharma invented it",
    verdict: "It was described in 1798.",
    body: "Crichton on mental restlessness in 1798, Still lecturing in 1902, Bradley in 1937 observing that a stimulant settled rather than excited. The description predates the industry by well over a century.",
    source: "Crichton 1798 · Still 1902 · Bradley 1937",
  },
  {
    kind: "claim",
    claim: "It is a Western construct",
    verdict: "Found wherever it is looked for.",
    body: "Broadly similar prevalence across every studied region. What differs between countries is not whether it exists but who gets found and how quickly.",
    source: "Cross-national prevalence literature [needs sourcing]",
  },
  {
    kind: "claim",
    claim: "It is massively overdiagnosed",
    verdict: "Both are true, of different groups.",
    body: "Under-18 use approaches prevalence estimates while adult prescribing sits below them. This is the one our own audience finds hardest, and it is still what the data says.",
    source: "DUSC Sept 2023; Deloitte 2019; AIHW to 2023-24",
  },
  {
    kind: "claim",
    claim: "Awareness is what is needed",
    verdict: "Nobody asked for awareness.",
    body: "Across 480 written submissions from people with lived experience, not one ranked category was more people knowing about it. They asked for affordable care and ongoing support. This one is about us.",
    source: "Hudson et al., IJERPH, January 2026",
  },
  {
    kind: "mechanism",
    title: "The four that are not here",
    body: "Sugar, gut health, magnesium and omega-3 all have twelve-second reels and all four are held behind clinical sign-off. They are absent from this deck deliberately rather than quietly, because a myth post that skips the four everybody expects looks evasive unless it says why.",
    note: "⚕ They ship when somebody qualified says so, and not before.",
  },
  {
    kind: "close",
    first: "Six claims, six sources.",
    second: "Two of them are about us.",
    instruction: "Send this to whoever wants the receipts.",
  },
];

export const CX28SixMyths: React.FC = () => (
  <CarouselDeck running="Six myths, with the paper attached" slides={slides} />
);

export const CX28_SLIDES = slides.length;
