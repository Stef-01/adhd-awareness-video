import { InCommonReel } from "./shared/SlateFour";

/**
 * CM16 — the friend who waited. Series CM, and the other side of CM01.
 *
 * Told by the person who did not get the reply and stayed anyway. The most
 * generous reel on the slate and the one most likely to be sent *to*
 * somebody rather than about them.
 *
 * WHY IT EXISTS. CM01, CM08 and CM11 all explain the person who
 * disappeared. Somebody was on the other end of that, and a block that only
 * ever exonerates one party is not a community, it is a defence. This reel
 * is the balance and it should be posted close to CM01.
 *
 * ✎ Needs a real reader — ideally one who did the waiting.
 *
 * DO NOT INSTRUCT THE WAITING FRIEND TO BE PATIENT. Some friendships end
 * and that is allowed. The reel thanks the ones that did not.
 */

export const CM16TheFriendWhoWaited: React.FC = () => (
  <InCommonReel
    name="CM16 The friend who waited"
    code="CM16"
    length="m"
    headline="Somebody waited it out."
    sub="They did not get a reply for four months and they messaged again anyway, which is not nothing."
    rows={[{"label": "what they did", "note": "assumed it was not about them"}, {"label": "what it cost", "note": "more than they said at the time"}, {"label": "what it did", "note": "kept a door open that had no handle"}]}
    first="They were not owed that patience."
    second="They gave it anyway."
    endLine="Someone kept the door open from the outside."
    endSignature="Some friendships end and that is allowed. This is for the ones that did not."
    send="Send this to the one who kept messaging."
  />
);
