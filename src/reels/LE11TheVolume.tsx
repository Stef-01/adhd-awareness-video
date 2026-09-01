import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE11 — you did not hear the volume change. Series LE, lived evidence.
 *
 * Sensory load arriving as irritability, and only being identified as
 * sensory afterwards, usually by somebody else. The gap between the input
 * and the awareness of the input is the pattern.
 *
 * ✎ Needs a real reader.
 *
 * DO NOT SAY that this is sensory processing disorder, and do not say it is
 * not. The reel describes a sequence and stops.
 */

export const LE11TheVolume: React.FC = () => (
  <LivedEvidenceReel
    name="LE11 You did not hear the volume change"
    code="LE11"
    length="s"
    headline="You did not notice it getting loud."
    mechanism="The input climbed for an hour without registering. What registered was the mood, and by then it was too late."
    looks={["Snaps, and cannot say what about.", "Realises later the extractor fan was on.", "Fine in the same room, on a different day."]}
    helps={["Audit the room before the mood.", "Loops or ear defenders, in advance.", "Leave for two minutes. It resets fast."]}
    first="You did not lose your temper."
    second="Something got loud and nobody told you."
    endLine="The mood was the first thing you noticed. It was not the first thing that happened."
    endSignature="Same room, different day, no problem. That is the tell."
    send="Send this to whoever was in the room."
  />
);
