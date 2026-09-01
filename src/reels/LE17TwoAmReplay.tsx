import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE17 — the conversation you replay at 2am. Series LE, lived evidence.
 *
 * J06 has the reframe — the replay is a symptom, not a verdict. This is the
 * pattern version, with the ✓ panel J06 does not have.
 *
 * ⚕ Sits close to rumination and to anxiety. The reel describes and does
 * not diagnose, and the ✓ panel is behavioural.
 *
 * ✎ Needs a real reader.
 *
 * DO NOT SAY it will pass, and do not say it means nothing. Neither is
 * reliably true.
 */

export const LE17TwoAmReplay: React.FC = () => (
  <LivedEvidenceReel
    name="LE17 The conversation you replay at 2am"
    code="LE17"
    length="m"
    headline="You are replaying it again at 2am."
    mechanism="A four-second exchange from Tuesday, rerun in full, with commentary, at the hour with nothing else in it."
    looks={["Replays one sentence forty times.", "Certain of how it landed. No evidence.", "Fine about it by lunchtime, reliably."]}
    helps={["Write the sentence down. Get it out of the loop.", "Move rooms. The loop is partly the room.", "Give it a time tomorrow. Then leave it."]}
    first="You are not overthinking it."
    second="The loop is a symptom, not a verdict."
    endLine="By lunchtime it will be nothing. That is the evidence."
    endSignature="Same conversation, same person, completely different at midday."
    send="Send this to whoever says just stop thinking about it."
  />
);
