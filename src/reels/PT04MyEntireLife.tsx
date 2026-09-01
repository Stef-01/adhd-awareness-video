import { TestimonyReel } from "./shared/TestimonyReel";

/**
 * PT04 — my entire life.
 *
 * Two sentences, and the second one is just a list. No adjectives, no plea,
 * no argument — the submission simply names every domain in turn and stops.
 * The breadth is the whole point, so nothing here is trimmed to a highlight.
 *
 * CITED 31 August 2026 against the report's own footnote list:
 * Name withheld, Submission 397, p. 4 (report para 2.5, footnote 4).
 *
 * Quote verbatim from Chapter 2 of the report. Sentences used whole.
 */
export const PT04MyEntireLife: React.FC = () => (
  <TestimonyReel
    code="PT04"
    quote="ADHD has negatively impacted my entire life. My childhood, schooling, jobs, friendships, relationships, my mental health, my parenting."
    source="Name withheld, Submission 397 — Senate inquiry into ADHD assessment and support services"
    closing="Not one part of a life. All of it."
    signature="The committee heard this, in different words, several hundred times."
  />
);
