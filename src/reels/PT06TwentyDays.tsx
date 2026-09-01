import { TestimonyReel } from "./shared/TestimonyReel";

/**
 * PT06 — twenty days, and no alarm.
 *
 * The submission is a school record read back as evidence: the "dumb" classes,
 * the detentions for lateness, arriving at midday, and twenty-plus days of
 * absence printed on a report card that went home to a parent and into a file.
 *
 * The closing question is the person's own and it is not rhetorical.
 *
 * CITED 31 August 2026 against the report's own footnote list:
 * Genevieve, Submission 93, p. 1 (report footnote 11).
 *
 * Quote verbatim from Chapter 2 of the report. Sentences used whole.
 */
export const PT06TwentyDays: React.FC = () => (
  <TestimonyReel
    code="PT06"
    quote="On my report card I had lost 20+ days of schooling due to absence. How this didn't raise alarms I am not sure."
    source="Genevieve, Submission 93 — Senate inquiry into ADHD assessment and support services"
    closing="It was written down. It was filed. Nobody acted on it."
    signature="See F01 — the two you notice are not always the two who need looking at."
  />
);
