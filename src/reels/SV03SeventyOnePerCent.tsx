import { BriefReel } from "./shared/SlateFour";

/**
 * SV03 — seventy-one per cent asked for the same thing. Series SV.
 *
 * Affordable, accessible ADHD-specific care. The single most-requested
 * thing in the corpus and the least discussed anywhere else.
 *
 * [sourced] Read at source 1 Sep 2026
 *
 * DO NOT TRANSLATE IT INTO A POLICY. "Affordable and accessible" is what
 * people wrote; turning it into a specific funding mechanism is our
 * inference and AD13 is where inferences belong.
 */

export const SV03SeventyOnePerCent: React.FC = () => (
  <BriefReel
    name="SV03 Seventy-one per cent asked for the same thing"
    code="SV03"
    length="m"
    headline="Seventy-one per cent asked for one thing."
    sub="Not awareness, not research, not a campaign. Care they could actually get to and actually pay for."
    art={{"kind": "bars", "items": [{"label": "Affordable, accessible care", "pct": 71}, {"label": "Ongoing support and therapy", "pct": 59}, {"label": "NDIS recognition", "pct": 40}], "note": "the top three requests, of 480 submissions"}}
    turnA="Nobody had to be prompted."
    turnB="Seven in ten wrote it unasked."
    endLine="The most-asked-for thing, and the least discussed."
    endSignature="Hudson et al., IJERPH, January 2026 — 480 Senate inquiry submissions."
    send="Send this to whoever is planning a campaign."
  />
);
