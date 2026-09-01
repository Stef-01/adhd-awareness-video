import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE15 — the queue that costs you the errand. Series LE, lived evidence.
 *
 * Abandoning the task at the last step, having done every hard part of it.
 * Specific, ordinary, and never described anywhere.
 *
 * ✎ Needs a real reader.
 *
 * DO NOT SAY this is impulsivity. It is closer to the opposite — the tank
 * ran out at the checkout, and the reel is careful to say the effort was
 * already spent, not absent.
 */

export const LE15TheQueue: React.FC = () => (
  <LivedEvidenceReel
    name="LE15 The queue that costs you the errand"
    code="LE15"
    length="s"
    headline="You put it back and walked out."
    mechanism="Getting there, choosing it and carrying it were all done. The queue is where the tank ran out."
    looks={["Drives there, finds it, sees the queue, leaves.", "Basket abandoned in the aisle.", "Does it three weeks later, in one minute."]}
    helps={["Self-checkout, even if it is slower.", "Order it standing in the queue instead.", "Count it as done and go back tomorrow."]}
    first="You did not waste the trip."
    second="You spent it all getting there."
    endLine="The last step is not the easy one."
    endSignature="Every hard part was already finished when you walked out."
    send="Send this to whoever thinks you gave up easily."
  />
);
