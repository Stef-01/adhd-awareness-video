import { BriefReel } from "./shared/SlateFour";

/**
 * RF10 — nineteen weeks for a child. Two years for some. Series RF.
 *
 * The same shape as RF09, for children, where the cost of the wait
 * compounds because the child is in school the whole time.
 *
 * CROSS-REFERENCE F03 and P02.
 *
 * [needs sourcing]. REVIEW BY: every twelve months.
 *
 * DO NOT FRIGHTEN PARENTS INTO PRIVATE CARE. Several of them cannot afford
 * it and the reel must not imply that waiting is negligent.
 */

export const RF10NineteenWeeksForAChild: React.FC = () => (
  <BriefReel
    name="RF10 Nineteen weeks for a child"
    code="RF10"
    length="s"
    headline="Nineteen weeks. Two years for some."
    sub="A child waits in school the whole time, which is where most of the cost of the wait is actually paid."
    art={{"kind": "stat", "value": "19", "caption": "weeks, average wait for a child", "note": "some families waited two years. School continued throughout."}}
    turnA="The wait is not neutral time."
    turnB="It is spent in a classroom."
    endLine="The clock runs in a place where it costs something."
    endSignature="Waiting is not negligence and private care is not available to everybody."
    send="Send this to a parent who is waiting."
  />
);
