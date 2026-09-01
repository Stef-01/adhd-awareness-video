import { BriefReel } from "./shared/SlateFour";

/**
 * AD14 — the petition problem. Series AD.
 *
 * Signing is close to the least effective thing on the list and it feels
 * like the most. The reel runs the ladder backwards, cheapest-feeling to
 * most effective, which is the only ordering that makes the point land.
 *
 * DO NOT SAY PETITIONS ARE POINTLESS. Some have real procedural weight — a
 * parliamentary e-petition can trigger a response — and saying otherwise is
 * both wrong and demoralising. The claim is about the ratio between how it
 * feels and what it does.
 *
 * CROSS-REFERENCE AD04, which is the thing at the other end of the ladder.
 */

export const AD14ThePetitionProblem: React.FC = () => (
  <BriefReel
    name="AD14 The petition problem"
    code="AD14"
    length="m"
    headline="Signing it felt like doing something."
    sub="The ladder, from what feels biggest to what actually moves. It runs almost exactly backwards."
    art={{"kind": "steps", "items": ["Sharing a post", "Signing a petition", "Writing your own email", "Booking the electorate meeting"], "markLast": true}}
    turnA="Feeling useful is not the same"
    turnB="as being counted."
    endLine="The bottom of the list is the top of the ladder."
    endSignature="Some petitions carry real procedural weight. The claim is about the ratio, not the tool."
    send="Send this to whoever just signed one."
  />
);
