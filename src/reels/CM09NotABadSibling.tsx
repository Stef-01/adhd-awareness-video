import { InCommonReel } from "./shared/SlateFour";

/**
 * CM09 — you are not a bad sibling. Series CM.
 *
 * Two people, same family, and one of them holds the calendar. Almost
 * nothing exists on this anywhere, and the imbalance is usually decades old
 * and never once discussed.
 *
 * ✎ Needs a real reader.
 *
 * DO NOT ADJUDICATE THE FAMILY. The reel does not decide who is doing more,
 * and it does not tell the organised sibling they are wrong to be tired. It
 * names a structure both people are inside.
 */

export const CM09NotABadSibling: React.FC = () => (
  <InCommonReel
    name="CM09 You are not a bad sibling"
    code="CM09"
    length="m"
    headline="You are not a bad sibling."
    sub="One of you remembers the birthdays. It has been the same one for thirty years and nobody chose it."
    rows={[{"label": "the organiser", "note": "tired, and quietly keeping score"}, {"label": "the other one", "note": "turns up, and did not know there was a score"}, {"label": "neither", "note": "has ever said any of this out loud"}]}
    first="Nobody assigned the roles."
    second="You both grew into them."
    endLine="Thirty years of a structure nobody agreed to."
    endSignature="The reel does not decide who is doing more. It names the shape you are both inside."
    send="Send this to your brother or your sister."
  />
);
