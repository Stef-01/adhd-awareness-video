import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX25 — the numbers that get swapped.
 *
 * Four quantities, one headline noun. DRAWS RS03, RS14, SC04, SC13.
 *
 * [needs sourcing] on every figure. REVIEW BY: when the next PBS or AIHW
 * year lands.
 *
 * DO NOT SAY THE RISE IS NOT REAL. Patients rose too, and the deck says so
 * on its own slide. The claim is about which noun gets printed, not about
 * denying a trend.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Four numbers. One word in the headline.",
    sub: "Prevalence, diagnoses, prescriptions and patients are four different things and they get printed as one.",
  },
  {
    kind: "mechanism",
    title: "Why this one swap does most of the damage",
    body: "Every argument about whether ADHD is over-diagnosed runs on a number, and almost none of them agree about which number they are using. Learning the four takes about a minute and it settles most of those arguments before they start.",
    note: "[needs sourcing] on every figure below. Check before quoting.",
  },
  {
    kind: "claim",
    claim: "ADHD is rising",
    verdict: "Prevalence is the flat one.",
    body: "Epidemiological prevalence — how many people have it, measured properly — sits at roughly 5% in children and 3% in adults and has been broadly stable. That is not the number in the headline.",
    source: "Faraone et al. 2021, via Cortese, JAMA Netw Open 2026",
  },
  {
    kind: "claim",
    claim: "Diagnoses have exploded",
    verdict: "They have risen. That is a different claim.",
    body: "How many people have been found is not how many people have it. A criterion change and thirty years of under-diagnosis both push this up without prevalence moving at all.",
    source: "Cortese, JAMA Netw Open, 8 April 2026",
  },
  {
    kind: "claim",
    claim: "Prescriptions are up six-fold",
    verdict: "Scripts are not people.",
    body: "4.1 million prescriptions went to 530,537 patients. About eight a year each, which is a monthly repeat. The two quantities cannot be compared and are compared constantly.",
    source: "AFR 11 April 2026, on PBS data",
  },
  {
    kind: "claim",
    claim: "So none of it is real",
    verdict: "Patients rose too.",
    body: "413,753 to 530,537 in a single year. That is a real increase in people, not a counting artefact, and any argument that ignores it is doing the same thing as the headline.",
    source: "AFR 11 April 2026, on PBS data",
  },
  {
    kind: "mechanism",
    title: "The one question that settles it",
    body: "When somebody quotes a number at you, ask which of the four it is. Most of the time they will not know, and finding that out is more useful than winning the argument.",
    note: "It works on our numbers as well as on theirs.",
  },
  {
    kind: "close",
    first: "Four quantities. One noun.",
    second: "Ask which one they mean.",
    instruction: "Send this under the next headline.",
  },
];

export const CX25NumbersThatGetSwapped: React.FC = () => (
  <CarouselDeck running="The numbers that get swapped" slides={slides} />
);

export const CX25_SLIDES = slides.length;
