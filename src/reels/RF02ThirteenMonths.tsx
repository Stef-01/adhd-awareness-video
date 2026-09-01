import { BriefReel } from "./shared/SlateFour";

/**
 * RF02 — thirteen months to reply. Series RF.
 *
 * The gap between the committee reporting and the government answering, as
 * a single number. Nothing else on screen.
 *
 * [needs sourcing] on both dates and the elapsed figure. REVIEW BY: never —
 * this one is history and will not move.
 *
 * DO NOT SAY the delay was deliberate. Government responses are routinely
 * late for reasons that are boring rather than sinister. The number is the
 * point and it does not need a motive attached.
 */

export const RF02ThirteenMonths: React.FC = () => (
  <BriefReel
    name="RF02 Thirteen months to reply"
    code="RF02"
    length="s"
    headline="Thirteen months to reply."
    sub="The committee reported. Then everybody waited, including the seven hundred people who had written in."
    art={{"kind": "stat", "value": "13", "caption": "months between the report and the response", "note": "government responses are routinely late. This one was very late."}}
    turnA="Nobody says it was deliberate."
    turnB="Everybody noticed."
    endLine="Thirteen months is not an emergency response."
    endSignature="Check both dates at source. This one is history and will not move again."
    send="Send this to whoever wrote a submission."
  />
);
