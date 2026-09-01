import { BriefReel } from "./shared/SlateFour";

/**
 * RF12 — the shortage, as it stands. Series RF.
 *
 * ⚕ AND ⛔. Both gates, and both are real.
 *
 * ⚕ because anything naming a specific medicine is, and because the only
 * useful advice in a shortage comes from a prescriber or a pharmacist, not
 * from us.
 *
 * ⛔ because this dates in weeks. A shortage notice extended to the end of
 * the year is a moving target and the TGA updates it. **REVIEW BY: monthly,
 * and retire rather than update once resolved.**
 *
 * [needs sourcing] on every product and date named. Do not put a brand on
 * screen without checking the current notice that day.
 *
 * DO NOT TELL ANYONE WHAT TO SWITCH TO. Not a dose, not a brand, not a
 * strategy. The reel points at the register and at the pharmacist.
 */

export const RF12ConcertaUntilTheEnd: React.FC = () => (
  <BriefReel
    name="RF12 Concerta, until the end of the year"
    code="RF12"
    length="s"
    headline="The shortage has not resolved."
    sub="Some products are described as resolving and some notices run to the end of the year. Those are not the same thing and neither is over."
    art={{"kind": "rows", "items": [{"label": "Where to check", "note": "the TGA shortage register, which is public and current"}, {"label": "Who to ask", "note": "your prescriber and your pharmacist, in that order"}, {"label": "What we will not do", "note": "suggest a substitute, a dose or a strategy"}]}}
    turnA="We are not the right source"
    turnB="for what to do about it."
    endLine="The register is public. Check it today, not from this reel."
    endSignature="Retire this reel when the notices clear. Do not update it into being wrong."
    send="Send this to whoever was turned away at the counter."
  />
);
