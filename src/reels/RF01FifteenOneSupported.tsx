import { BriefReel } from "./shared/SlateFour";

/**
 * RF01 — fifteen recommendations, one fully supported. Series RF, the
 * reform.
 *
 * The block's establishing reel and the counterweight to everything else in
 * it: the states moved, and the federal answer did not.
 *
 * CROSS-REFERENCE AD01, which is the advocacy-facing version. AD01 is aimed
 * at someone about to write an email; this one is aimed at someone who
 * thinks the reform means the problem was solved.
 *
 * [needs sourcing] on the count. REVIEW BY: every federal budget.
 */

export const RF01FifteenOneSupported: React.FC = () => (
  <BriefReel
    name="RF01 Fifteen recommendations, one supported"
    code="RF01"
    length="m"
    headline="The states moved. Canberra did not."
    sub="Eight jurisdictions changed their prescribing rules in about a year. The federal response to the inquiry supported one recommendation of fifteen."
    art={{"kind": "ledger", "left": "THE STATES", "right": "THE COMMONWEALTH", "leftItems": ["eight pathways", "in twelve months", "no national", "standard"], "rightItems": ["fifteen asks", "one supported", "thirteen months", "to answer"]}}
    turnA="Movement is not the same"
    turnB="as a plan."
    endLine="Eight answers, because there was not one."
    endSignature="Count the response categories yourself before quoting this."
    send="Send this to whoever says it is fixed now."
  />
);
