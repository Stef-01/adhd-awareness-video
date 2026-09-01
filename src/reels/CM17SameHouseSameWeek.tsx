import { InCommonReel } from "./shared/SlateFour";

/**
 * CM17 — two people, same house, same week. Series CM.
 *
 * Both have ADHD, both are managing, and neither can see the other one
 * doing it. The specific failure is that each reads the other's coping as
 * ease.
 *
 * CROSS-REFERENCE K05, two of you in one house. That reel is the logistics;
 * this one is the mutual invisibility.
 *
 * ✎ Needs a real reader.
 *
 * DO NOT PICK A SIDE. The reel is symmetrical on purpose and the copy
 * should read identically whichever of them is watching.
 */

export const CM17SameHouseSameWeek: React.FC = () => (
  <InCommonReel
    name="CM17 Two people, same house, same week"
    code="CM17"
    length="m"
    headline="You cannot see each other doing it."
    sub="Both of you are managing. Each of you reads the other one's managing as it being easier for them."
    rows={[{"label": "what you see", "note": "them, coping, apparently without effort"}, {"label": "what they see", "note": "you, coping, apparently without effort"}, {"label": "what is true", "note": "two people, both at capacity, both hiding it"}]}
    first="Neither of you is doing less."
    second="Neither of you can see it."
    endLine="Two people at capacity, each convinced the other is fine."
    endSignature="The reel reads the same whichever of you is watching. That is deliberate."
    send="Send this to the person you live with."
  />
);
