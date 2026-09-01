import { BriefReel } from "./shared/SlateFour";

/**
 * RF11 — five hundred and thirty. Then fourteen hundred. Then four
 * thousand. Series RF.
 *
 * The cost, escalating on screen. The single most sendable number in the
 * block, because it is the number that stops people even starting.
 *
 * [needs sourcing] on all three figures and on what each covers — initial
 * appointment, total assessment, and the top of the range are three
 * different things and conflating them would be dishonest. REVIEW BY: every
 * twelve months.
 *
 * DO NOT IMPLY that every assessment costs the top figure. Most do not. The
 * range is the finding.
 */

export const RF11FiveThirtyThenFourteen: React.FC = () => (
  <BriefReel
    name="RF11 Five hundred and thirty, then fourteen hundred"
    code="RF11"
    length="m"
    headline="Five thirty. Then fourteen hundred."
    sub="The first appointment, the whole assessment, and the top of the range. Three different numbers that get quoted as one."
    art={{"kind": "rows", "items": [{"label": "$530+", "note": "average initial appointment, before rebates"}, {"label": "~$1,400", "note": "average total assessment cost"}, {"label": "up to ~$4,000", "note": "the top of the reported range"}]}}
    turnA="Most people do not pay the top figure."
    turnB="Everybody hears it first."
    endLine="The number that stops people is the one at the top."
    endSignature="Three different measures. Check which one you are quoting."
    send="Send this to whoever was quoted a price."
  />
);
