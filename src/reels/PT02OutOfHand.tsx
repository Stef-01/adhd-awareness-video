import { TestimonyReel } from "./shared/TestimonyReel";

/**
 * PT02 — eighteen, and things were out of hand.
 *
 * Seven psychologists. School leaders. Years of it. And no assessment until
 * the point where it could not be deferred any longer. The submission lists
 * every moment somebody could have asked and nobody did.
 *
 * CITED 31 August 2026 against the report's own footnote list:
 * Alexander, Submission 323, p. 2 (report para 2.13, footnote 16).
 *
 * Quote verbatim from Chapter 2 of the report. Sentence used whole.
 */
export const PT02OutOfHand: React.FC = () => (
  <TestimonyReel
    code="PT02"
    quote="Despite working with no less than seven psychologists, finding myself in the offices of school leaders and the ongoing civil war I had with my parents, I did not sit an ADHD assessment until I was 18 and things were out of hand."
    source="Alexander, Submission 323 — Senate inquiry into ADHD assessment and support services"
    closing="Seven psychologists. No assessment until eighteen."
    signature="Every one of those was a moment somebody could have asked."
  />
);
