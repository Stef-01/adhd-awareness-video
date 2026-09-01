import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE27 — the physical health nobody connected. Series LE.
 *
 * Reported in the UQ study and, separately, in the multimorbidity
 * literature: the appointments that never got booked, the scripts that
 * never got filled, the check-ups that were always next month.
 *
 * ⚕ AND A HARD INSTRUCTION: DO NOT PUT A LIFE-EXPECTANCY FIGURE ON SCREEN.
 * The numbers exist, they are frightening, and a twelve-second panel is the
 * wrong container for them. A person scrolling at midnight should not meet
 * that statistic without a clinician in the room. This reel is about
 * booking a check-up, not about mortality.
 *
 * ✎ Half-satisfied. Still needs a real reader.
 */

export const LE27PhysicalHealth: React.FC = () => (
  <LivedEvidenceReel
    name="LE27 The physical health nobody connected"
    code="LE27"
    length="m"
    headline="The appointments you never booked."
    mechanism="Not neglect. Booking is a phone call, a decision and a diary, and all three of those are the thing that is hard."
    looks={["The check-up that has been next month for a year.", "A script left unfilled for weeks.", "Only sees a doctor when it is urgent."]}
    helps={["Book the next one while you are still there.", "Batch them. One morning, three appointments.", "Ask for a recall reminder. Most clinics have one."]}
    first="You did not stop caring about it."
    second="Booking was the part that failed."
    endLine="Health admin is executive function wearing a lab coat."
    endSignature="Booking while you are still in the room is the single highest-yield habit here."
    send="Send this to whoever nags you about the check-up."
  />
);
