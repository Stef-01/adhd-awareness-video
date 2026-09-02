import { BriefReel } from "./shared/SlateFour";

/**
 * SV02 — cost and waiting, tied. Series SV.
 *
 * Two bars at exactly 46%. The claim is that they are equal, so they are
 * drawn from one figure rather than two that happen to match — the same
 * discipline as RS02's two bars, and for the same reason: a two-pixel
 * discrepancy would become the viewer's takeaway.
 *
 * [sourced] Read at source 1 Sep 2026 on both figures.
 *
 * DO NOT RANK THEM. The finding is a tie and treating either as the bigger
 * problem is the reel arguing with its own source.
 */

export const SV02CostAndWaiting: React.FC = () => (
  <BriefReel
    name="SV02 Cost and waiting, tied"
    code="SV02"
    length="s"
    headline="Cost and waiting. Exactly level."
    sub="Named as a problem in the same share of submissions. Not close — the same."
    art={{"kind": "bars", "items": [{"label": "Cost", "pct": 46}, {"label": "Wait times", "pct": 46}], "note": "of 480 submissions named each. Neither outranks the other."}}
    turnA="Two problems, one number."
    turnB="Fixing one leaves the other."
    endLine="Free and unavailable is the same as available and unaffordable."
    endSignature="Hudson et al., IJERPH, January 2026 — 480 Senate inquiry submissions."
    send="Send this to whoever thinks it is only the money."
  />
);
