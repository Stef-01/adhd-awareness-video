import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE23 — relief is not a solution. Series LE.
 *
 * The UQ study's plainest finding: a diagnosis is a relief for many people
 * and it does not resolve anything by itself. This is the reel that stops
 * us over-promising, and it is the most honest thing in the block.
 *
 * CROSS-REFERENCE G02 and G05, which cover the grief and the crash. This
 * one is about the specific gap between the appointment and the next thing.
 *
 * ✎ Half-satisfied by the study. Still needs a real reader.
 *
 * DO NOT SAY that diagnosis is not worth having. It is. The claim is that
 * it is a beginning that most people are handed as though it were an
 * ending.
 */

export const LE23ReliefNotSolution: React.FC = () => (
  <LivedEvidenceReel
    name="LE23 Relief is not a solution"
    code="LE23"
    length="m"
    headline="The diagnosis was a relief. Nothing changed."
    mechanism="An explanation arrives, and the explanation is genuinely enormous. The support that was supposed to follow it mostly does not."
    looks={["Enormous relief, for about three weeks.", "Then the same week, with a name on it.", "No plan, and no next appointment booked."]}
    helps={["Book the next appointment before leaving.", "Write down three things to change.", "Expect the flatness. It is documented."]}
    first="Relief is real."
    second="It was never the treatment."
    endLine="A diagnosis explains it. It does not carry it."
    endSignature="UQ 2026: relief for many, and not a solution to living with it."
    send="Send this to whoever was diagnosed last month."
  />
);
