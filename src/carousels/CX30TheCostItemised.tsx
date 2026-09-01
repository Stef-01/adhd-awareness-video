import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX30 — the cost, itemised.
 *
 * One assessment invoice, line by line, with what each line buys.
 *
 * [needs sourcing] on every figure. **Use a constructed invoice, not a real
 * one**, and say so on the deck — a real invoice identifies a clinician and
 * a patient, and there is no version of publishing one that is fair to
 * either.
 *
 * REVIEW BY: every twelve months.
 *
 * DO NOT IMPLY EVERY ASSESSMENT COSTS THE TOP FIGURE. Most do not. The
 * range is the finding, and the deck leads with the range rather than the
 * maximum.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "What you are actually paying for.",
    sub: "One assessment, itemised. Constructed rather than real, because a real invoice names two people.",
  },
  {
    kind: "mechanism",
    title: "Why nobody quotes you one number",
    body: "Three different figures get called \"the cost\": the first appointment, the whole assessment, and the top of the reported range. They differ by a factor of about eight and they get quoted interchangeably.",
    note: "[needs sourcing] on all three. Verified and dated before this posts.",
  },
  {
    kind: "list",
    title: "The three numbers",
    body: "Most people do not pay the top figure. Everybody hears it first, and a lot of people stop there.",
    items: [
      "Initial appointment: several hundred",
      "Full assessment: over a thousand, typically",
      "Top of the range: several thousand",
      "Rebates reduce all three. Not to zero",
    ],
  },
  {
    kind: "list",
    title: "What is usually in the fee",
    body: "Ask whether the report is included. It is the most common surprise on the invoice.",
    items: [
      "The appointments themselves",
      "Scoring the questionnaires",
      "The clinician's time between sessions",
      "Sometimes the report. Often not",
    ],
  },
  {
    kind: "list",
    title: "What is usually extra",
    body: "Four line items that people reliably discover after committing.",
    items: [
      "The written report",
      "Letters to a school or employer",
      "Follow-up beyond the assessment",
      "Any collateral interview arranged later",
    ],
  },
  {
    kind: "list",
    title: "The four questions before you book",
    body: "One email. The answers vary enormously between clinicians offering the same thing.",
    items: [
      "\"What is the total, including the report?\"",
      "\"What is the rebate, if any?\"",
      "\"What happens if I need a second session?\"",
      "\"What does follow-up cost?\"",
    ],
  },
  {
    kind: "mechanism",
    title: "Why this is the number that stops people",
    body: "Cost was named as a problem in 46% of 480 written submissions to a Senate inquiry, tied exactly with waiting times. It is not a secondary barrier and it is not a matter of priorities — for a lot of people it is the whole reason there was never an assessment.",
    note: "Hudson et al., IJERPH, January 2026.",
  },
  {
    kind: "close",
    first: "Nobody tells you the total.",
    second: "Four questions get you it.",
    instruction: "Send this to whoever was quoted a price.",
  },
];

export const CX30TheCostItemised: React.FC = () => (
  <CarouselDeck running="The cost, itemised" slides={slides} />
);

export const CX30_SLIDES = slides.length;
