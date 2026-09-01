import { BriefReel } from "./shared/SlateFour";

/**
 * RF09 — ten weeks, or a year. Series RF.
 *
 * Adult waits: the average beside the tail. The average is the number that
 * gets quoted and the tail is the number people live.
 *
 * [needs sourcing] on both figures and on the sample they come from. REVIEW
 * BY: every twelve months.
 *
 * DO NOT PRESENT THE AVERAGE AS TYPICAL. In a distribution with a long tail
 * the average is nobody's experience, and that is the reel.
 */

export const RF09TenWeeksOrAYear: React.FC = () => (
  <BriefReel
    name="RF09 Ten weeks, or a year"
    code="RF09"
    length="s"
    headline="Ten weeks. Or a year."
    sub="The average adult wait, and the wait that a lot of people actually had. Both figures are from the same study."
    art={{"kind": "bars", "items": [{"label": "Average first appointment", "pct": 20}, {"label": "The long tail, same study", "pct": 100}], "note": "drawn to relative length. The average is the quoted number."}}
    turnA="Averages are what gets quoted."
    turnB="Tails are what gets lived."
    endLine="Nobody waits the average."
    endSignature="Check the figures and the sample before quoting them."
    send="Send this to whoever quoted the average at you."
  />
);
