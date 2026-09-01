import { BriefReel } from "./shared/SlateFour";

/**
 * SV06 — the thing sixty-eight per cent proposed. Series SV.
 *
 * Medicare-funded psychology and psychiatry: the most common *solution*
 * offered, by people who had already paid for it themselves.
 *
 * WHAT MAKES THIS DIFFERENT FROM SV03. SV03 is what people wanted. This is
 * what they proposed doing about it, which is a harder and more specific
 * thing to write, and two-thirds of them wrote the same one.
 *
 * [needs sourcing]
 *
 * DO NOT COST IT. We have no idea what it would cost and a made-up figure
 * would undo the reel.
 */

export const SV06SixtyEightPerCent: React.FC = () => (
  <BriefReel
    name="SV06 The thing sixty-eight per cent proposed"
    code="SV06"
    length="m"
    headline="Two-thirds proposed the same fix."
    sub="Not what they wanted — what they proposed. A harder thing to write, and most of them wrote the same one."
    art={{"kind": "bars", "items": [{"label": "Medicare-funded psychology, psychiatry", "pct": 68}, {"label": "Better provider training", "pct": 39}, {"label": "NDIS as a primary disability", "pct": 35}], "note": "solutions proposed, of 480 submissions"}}
    turnA="They were not asked for solutions."
    turnB="Two-thirds gave the same one."
    endLine="People who paid for it privately proposed making it public."
    endSignature="Hudson et al., IJERPH, January 2026 — 480 Senate inquiry submissions."
    send="Send this to whoever asks what people actually want."
  />
);
