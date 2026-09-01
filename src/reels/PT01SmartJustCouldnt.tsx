import { TestimonyReel } from "./shared/TestimonyReel";

/**
 * PT01 — "I was smart, I just couldn't focus."
 *
 * The single best sentence in the whole chapter, and it is anonymous. The
 * submission goes on: "And it wasn't because I wasn't trying hard enough."
 * Nobody saw it because she was inattentive, not hyperactive.
 *
 * CITED 31 August 2026 against the report's own footnote list:
 * Anita, Submission 80, p. 1 (report para 2.12, footnote 15).
 *
 * Quote verbatim from Chapter 2 of the report. Sentence used whole.
 */
export const PT01SmartJustCouldnt: React.FC = () => (
  <TestimonyReel
    code="PT01"
    quote="I was smart, I just couldn't focus. And it wasn't because I wasn't trying hard enough."
    source="Anita, Submission 80 — Senate inquiry into ADHD assessment and support services"
    closing="NO ONE saw ADHD because I was inattentive, not hyperactive."
    signature="Her words, to a Senate committee, on the public record."
  />
);
