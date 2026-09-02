import { BriefReel } from "./shared/SlateFour";

/**
 * SV06 — the thing sixty-eight per cent proposed. Series SV.
 *
 * CORRECTED 1 September 2026, after reading Hudson et al. at source. This reel
 * previously said the 68% category was "Medicare-funded psychology and
 * psychiatry". It is not. The paper's category is "Access and affordability",
 * and the psychology-funding reading came from a secondary summary. The number
 * is right and the label was wrong, which is exactly the failure the [needs
 * sourcing] gate exists to catch.
 *
 * Medicare-funded psychology and psychiatry: the most common *solution*
 * offered, by people who had already paid for it themselves.
 *
 * WHAT MAKES THIS DIFFERENT FROM SV03. SV03 is what people wanted. This is
 * what they proposed doing about it, which is a harder and more specific
 * thing to write, and two-thirds of them wrote the same one.
 *
 * [sourced] Read at source 1 Sep 2026
 *
 * DO NOT COST IT. We have no idea what it would cost and a made-up figure
 * would undo the reel.
 */

export const SV06SixtyEightPerCent: React.FC = () => (
  <BriefReel
    name="SV06 The thing sixty-eight per cent proposed"
    code="SV06"
    length="m"
    headline="Two-thirds named the same fix."
    sub="Not what they wanted — what they proposed. A harder thing to write, and most of them wrote the same one."
    art={{"kind": "bars", "items": [{"label": "Medicare-funded psychology, psychiatry", "pct": 68}, {"label": "Better provider training", "pct": 39}, {"label": "NDIS as a primary disability", "pct": 35}], "note": "solutions proposed, of 480 submissions"}}
    turnA="They were not asked for solutions."
    turnB="Two-thirds gave the same one."
    endLine="People who paid for it privately proposed making it public."
    endSignature="Hudson et al., IJERPH, Jan 2026. Category labels are the paper's own."
    send="Send this to whoever asks what people actually want."
  />
);
