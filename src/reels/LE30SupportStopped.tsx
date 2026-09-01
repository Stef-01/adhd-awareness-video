import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE30 — the support that stopped at the diagnosis. Series LE.
 *
 * The post-diagnostic gap from the patient's side. G06 states it as a
 * documented finding and SV07 puts a number on it; this one is the week it
 * produces.
 *
 * CROSS-REFERENCE G06 and SV07.
 *
 * ✎ Half-satisfied. Still needs a real reader.
 */

export const LE30SupportStopped: React.FC = () => (
  <LivedEvidenceReel
    name="LE30 The support that stopped at the diagnosis"
    code="LE30"
    length="s"
    headline="The letter arrived. Then nothing did."
    mechanism="An assessment is a service with an end date. What comes after it mostly is not a service at all."
    looks={["A report, a diagnosis, and no next step.", "No follow-up booked. None offered.", "Googling what to do, that same night."]}
    helps={["Ask what happens next, before you leave.", "Ask who manages it from here, by name.", "Book review appointments in advance."]}
    first="The assessment finished."
    second="Nobody said what came next."
    endLine="Diagnosis is a service. Living with it is not."
    endSignature="Fifty-nine per cent of 480 submissions asked for ongoing support. It is the second most requested thing."
    send="Send this to whoever just got their report."
  />
);
