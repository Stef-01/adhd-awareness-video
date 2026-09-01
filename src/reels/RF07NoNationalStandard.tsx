import { BriefReel } from "./shared/SlateFour";

/**
 * RF07 — there is still no national standard. Series RF.
 *
 * Eight jurisdictions, eight training pathways, one condition. The Senate
 * inquiry raised it and it is still true, and it is the reason the map
 * cannot be drawn.
 *
 * CROSS-REFERENCE Z01, eight jurisdictions six answers, and TR11, the map
 * changed.
 *
 * [needs sourcing] on the current state of any national work. REVIEW BY:
 * every six months.
 *
 * DO NOT BLAME THE STATES. Each of them moved because the Commonwealth did
 * not, which is the opposite of the failure it looks like.
 */

export const RF07NoNationalStandard: React.FC = () => (
  <BriefReel
    name="RF07 There is still no national standard"
    code="RF07"
    length="m"
    headline="Eight pathways. One condition."
    sub="Every state built its own training and its own rules, because there was no national one to adopt."
    art={{"kind": "rows", "items": [{"label": "What each state built", "note": "its own training, its own scope, its own timing"}, {"label": "Why", "note": "there was no national standard to adopt"}, {"label": "What it costs you", "note": "a script and a diagnosis that may not travel"}]}}
    turnA="The states are not the failure here."
    turnB="They moved because nobody else had."
    endLine="Eight answers is what happens when there is no question owner."
    endSignature="Block rule, inherited from TR11: we do not draw the map. Check your own state at source."
    send="Send this to whoever is moving interstate."
  />
);
