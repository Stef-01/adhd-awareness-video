import { TestimonyReel } from "./shared/TestimonyReel";

/**
 * PT07 — unintentionally.
 *
 * A parent's submission, and the most careful word in it is "unintentionally".
 * Nobody in this account is a villain — the teachers did not know what they
 * were looking at — and the damage happened anyway. That distinction is why
 * this quote is used whole rather than cut to the harm.
 *
 * CITED 31 August 2026 against the report's own footnote list:
 * Name withheld, Submission 139, p. 1 (report para 2.11, footnote 14).
 *
 * Quote verbatim from Chapter 2 of the report. Sentence used whole.
 */
export const PT07TheTeachers: React.FC = () => (
  <TestimonyReel
    code="PT07"
    quote="The school teachers did not understand ADHD and were often blaming the child for not behaving and performing in the same way as others and in doing so unintentionally caused great damage to my children's self-esteem."
    source="Name withheld, Submission 139 — Senate inquiry into ADHD assessment and support services"
    closing="Nobody in this account meant to do it."
    signature="Which is exactly why it kept happening."
  />
);
