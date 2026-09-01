import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE21 — "you seem fine to me". Series LE, and the first of the twelve that
 * arrive with a study behind them.
 *
 * Scepticism and resistance from a clinician when the possibility is first
 * raised is one of the strongest findings in the UQ 2026 study of
 * Australian women with an adult ADHD diagnosis.
 *
 * ⚕ AND THE FRAMING IS THE WHOLE RISK. This reel must not become an attack
 * on GPs. ADHDme is a directory of clinicians; a reel that teaches people
 * to distrust the first doctor they see is against our own purpose and
 * against the reader's interest. The ✓ panel is about how to be heard, not
 * about who to blame.
 *
 * ✎ Half-satisfied by the study. Still needs a real reader.
 */

export const LE21YouSeemFine: React.FC = () => (
  <LivedEvidenceReel
    name="LE21 You seem fine to me"
    code="LE21"
    length="m"
    headline="“You seem fine to me.”"
    mechanism="Coping well is the thing that gets you turned away, and the coping is what cost you the last twenty years."
    looks={["Raised it once. Was told it seems unlikely.", "Held a job, so it cannot be that.", "Left, and did not raise it again for years."]}
    helps={["Bring examples, not adjectives. Dated ones.", "Ask for the reason in writing.", "Ask for a second opinion. It is allowed."]}
    first="Coping is not the same as fine."
    second="It is what the coping cost that matters."
    endLine="Managing it is not evidence against it."
    endSignature="UQ 2026 found scepticism at first raising was one of the most common experiences."
    send="Send this to whoever was told to come back if it got worse."
  />
);
