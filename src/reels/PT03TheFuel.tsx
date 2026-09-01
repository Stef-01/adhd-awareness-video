import { TestimonyReel } from "./shared/TestimonyReel";

/**
 * PT03 — the fuel of my existence.
 *
 * The shortest quote in the chapter and the one that does not need any help.
 * No artefact, no metaphor — the sentence on a page, and then the scale of the
 * inquiry it was given to.
 *
 * WHY THIS ONE DOES NOT SAY "ONE OF SEVEN HUNDRED". Checked 31 August 2026
 * against the report's footnote list, and this is the only reel in the series
 * whose quote is not a submission. Chapter 2 prints it inside a block
 * introduced as "extracts from various submissions", but its footnote — number
 * 6 — reads: Mrs Mel Lawrence, Intake Advocate, Disability Advocacy NSW,
 * Committee Hansard, 29 June 2023, p. 16. The report contradicts itself, and
 * the honest response is to claim neither: the attribution on screen is the
 * hearing, and beat three states the inquiry's scale without pretending one of
 * the seven hundred marks is this person.
 *
 * DECIDED: the quote stays. Swapping it for Renee, Submission 363 would have
 * restored the series device, and that is the only thing it would have bought.
 * Nothing on screen here is false — the attribution is the hearing, the scale
 * beat states the inquiry's size without claiming this person is one of the
 * seven hundred marks, and the words are hers as the report reproduces them.
 * Consistency of device is an aesthetic property; accuracy is not, and the two
 * were in tension. Trading the strongest sentence in the series for a tidier
 * pattern is the wrong way round. (The other candidate, Brenton, Submission
 * 382, is out regardless: that passage includes suicidal ideation and would
 * need the support-line treatment before it could be used at all.)
 *
 * Quote verbatim from Chapter 2 of the report. Sentences used whole.
 */
export const PT03TheFuel: React.FC = () => (
  <TestimonyReel
    code="PT03"
    quote="I never felt that I fit anywhere. Shame, guilt and anxiety have been the fuel of my existence."
    source="Disability Advocacy NSW, public hearing, 29 June 2023 — Senate inquiry into ADHD"
    scaleBeat="Seven hundred submissions. Three hearings."
    litMark={false}
    closing="Seven hundred people wrote to a Senate committee about this."
    signature="One recommendation of fifteen was fully supported."
  />
);
