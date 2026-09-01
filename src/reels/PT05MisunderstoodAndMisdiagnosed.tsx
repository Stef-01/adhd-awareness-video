import { TestimonyReel } from "./shared/TestimonyReel";

/**
 * PT05 — misunderstood and misdiagnosed.
 *
 * Diagnosed in August 2022, at thirty-one. The submission names four systems
 * that had the person in front of them and did not see it — family, friends,
 * education, health — and it names them flatly, as a list, not an accusation.
 *
 * CITED 31 August 2026 against the report's own footnote list:
 * Name withheld, Submission 244, p. 1 (report para 2.5, footnote 2).
 *
 * Quote verbatim from Chapter 2 of the report. Sentences used whole.
 */
export const PT05MisunderstoodAndMisdiagnosed: React.FC = () => (
  <TestimonyReel
    code="PT05"
    quote="This diagnosis profoundly changed how I viewed myself. I have spent my life being misunderstood and misdiagnosed by family, friends, education systems and the health system."
    source="Name withheld, Submission 244 — Senate inquiry into ADHD assessment and support services"
    closing="Diagnosed at thirty-one."
    signature="Four systems had them in front of them the whole time."
  />
);
