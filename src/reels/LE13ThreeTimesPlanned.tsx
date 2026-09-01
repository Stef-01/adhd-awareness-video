import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE13 — the plan you made three times. Series LE, lived evidence.
 *
 * Re-planning as the substitute for starting. One of the most useful reels
 * in the block, because the ✓ panel is genuinely actionable and because
 * almost nobody has noticed they are doing it.
 *
 * CROSS-REFERENCE H02, the nine planners, which is the artefact version of
 * the same behaviour.
 *
 * ✎ Needs a real reader.
 */

export const LE13ThreeTimesPlanned: React.FC = () => (
  <LivedEvidenceReel
    name="LE13 The plan you made three times"
    code="LE13"
    length="s"
    headline="You have planned it three times."
    mechanism="Planning feels like progress and costs nothing, so the brain keeps buying it instead of the thing that actually starts."
    looks={["A new list, a new app, a new system.", "The plan is excellent. Nothing has happened.", "Replans instead of starting. Every time."]}
    helps={["Ban the third plan. Two is the limit.", "Do the worst two minutes of it now.", "Keep the old list. A new one is avoidance."]}
    first="Planning is not procrastinating."
    second="The fourth plan is."
    endLine="A better system is the most convincing way not to start."
    endSignature="Two plans is preparation. Three is a stall with good handwriting."
    send="Send this to whoever bought another planner."
  />
);
