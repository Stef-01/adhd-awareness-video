import { BriefReel } from "./shared/SlateFour";

/**
 * AD02 — what "supported in principle" means. Series AD.
 *
 * The most common response category in the government reply, and almost
 * nobody knows it commits to nothing. Two words swap and the sentence keeps
 * its shape.
 *
 * [needs sourcing] on the exact category names used in the response
 * document.
 *
 * DO NOT SAY that officials are being dishonest. The phrase has a defined
 * meaning in the conventions of a government response and the problem is
 * that the public reads it as agreement. The reel explains a convention; it
 * does not allege bad faith.
 */

export const AD02SupportedInPrinciple: React.FC = () => (
  <BriefReel
    name="AD02 What supported in principle means"
    code="AD02"
    length="m"
    headline="“Supported in principle.”"
    sub="It is a real category with a real meaning, and the meaning is not the one you would guess."
    art={{"kind": "rows", "items": [{"label": "Supported", "note": "we will do it"}, {"label": "Supported in principle", "note": "we agree it would be good if someone did"}, {"label": "Noted", "note": "we have read it"}]}}
    turnA="Agreeing costs nothing."
    turnB="Funding is the only verb."
    endLine="Three categories. One of them is a commitment."
    endSignature="Not bad faith. A convention that the public reads as agreement."
    send="Send this to whoever said the government agreed."
  />
);
