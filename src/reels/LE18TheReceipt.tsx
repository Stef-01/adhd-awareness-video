import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE18 — the receipt you kept for no reason. Series LE, lived evidence.
 *
 * Decision-deferral, made physical. The lightest reel in the block,
 * deliberately — it will be sent by people who would not send anything
 * heavier, and a set needs a door that is easy to walk through.
 *
 * ✎ Needs a real reader.
 */

export const LE18TheReceipt: React.FC = () => (
  <LivedEvidenceReel
    name="LE18 The receipt you kept for no reason"
    code="LE18"
    length="s"
    headline="Why is this receipt still here?"
    mechanism="Throwing it out is a decision, and a decision costs more than a drawer does. So it goes in the drawer."
    looks={["A drawer of receipts, none needed.", "Cannot bin it. Cannot say why.", "Bins the whole drawer, once a year, unread."]}
    helps={["One box. No sorting. Empty it annually.", "Photograph and bin, if it is a real receipt.", "Let the drawer be the decision."]}
    first="You are not a hoarder."
    second="Deciding costs more than keeping."
    endLine="The drawer is not clutter. It is a deferred decision."
    endSignature="Emptying it once a year unread is a perfectly good system."
    send="Send this to whoever opened your drawer."
  />
);
