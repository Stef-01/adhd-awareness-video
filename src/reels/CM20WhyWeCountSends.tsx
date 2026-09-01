import { BriefReel } from "./shared/SlateFour";

/**
 * CM20 — why we count sends, and not views. Series CM, and the block's last
 * reel.
 *
 * SPEC AMENDED. The slate planned "the reel you all sent to one person" —
 * whichever reel has the highest send ratio, named, with what people said
 * when they sent it. That needs analytics we do not have and comments we
 * have no permission to quote. Both blockers are real and neither is
 * resolvable by building harder.
 *
 * What it becomes is the reel underneath that one: why sends are the number
 * we watch. It is posted against our own interest, which is the whole
 * reason it belongs in this block.
 *
 * WHY THIS IS WORTH A REEL. Views are the number every account shows you,
 * and views measure whether something was entertaining. A send measures
 * whether one person thought of another person while watching. For a
 * directory whose entire purpose is getting somebody to an appointment,
 * those are not close to the same thing, and saying so publicly commits us
 * to being judged on the harder one.
 *
 * DO NOT CLAIM A NUMBER. We have no send data on screen and we should not
 * imply we do. The reel states the metric, not our performance against it.
 *
 * The originally-planned version becomes buildable once there is data and a
 * consent process. Both of those are downstream of CM12 and CM14, which are
 * now built.
 */

export const CM20WhyWeCountSends: React.FC = () => (
  <BriefReel
    name="CM20 Why we count sends and not views"
    code="CM20"
    length="m"
    headline="We count sends, not views."
    sub="A view means it was watchable. A send means somebody thought of a specific person while watching it."
    art={{"kind": "ledger", "left": "A VIEW MEANS", "right": "A SEND MEANS", "leftItems": ["it was", "in front of", "somebody", "for a moment"], "rightItems": ["they thought of", "a person", "and did", "something"]}}
    turnA="One of those is entertainment."
    turnB="One of them is the point."
    endLine="If nobody sends it, it did not reach anybody who needed it."
    endSignature="No numbers here. We state the metric, not our performance against it."
    send="Send this, which is the only test of it."
  />
);
