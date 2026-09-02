import { BriefReel } from "./shared/SlateFour";

/**
 * SV10 — forty per cent said NDIS. Here is the honest answer. Series SV.
 *
 * The most-requested thing we cannot promise anybody.
 *
 * ⚕ AND THE REEL'S JOB IS TO BE STRAIGHT, NOT ENCOURAGING. ADHD is not a
 * listed condition in the way people expect, access depends on assessed
 * functional impact rather than on diagnosis, and telling somebody to apply
 * because forty per cent of submissions asked for it would be doing them
 * harm. Needs review before build by somebody who knows the scheme.
 *
 * [sourced] Read at source 1 Sep 2026 on both the 40% and on any statement about how access
 * actually works. **Do not describe eligibility on screen from memory.**
 *
 * DO NOT SAY it is impossible, and do not say it is available. Neither is
 * true and the honest answer is that it depends on things a reel cannot
 * assess.
 */

export const SV10FortyPerCentNdis: React.FC = () => (
  <BriefReel
    name="SV10 Forty per cent said NDIS"
    code="SV10"
    length="l"
    headline="Forty per cent asked for the NDIS."
    sub="It is the most requested thing in the corpus that we cannot tell anybody how to get."
    art={{"kind": "rows", "items": [{"label": "What people asked for", "note": "ADHD recognised as a primary disability"}, {"label": "How it actually works", "note": "assessed functional impact, not a diagnosis"}, {"label": "What we will not do", "note": "tell you whether you would be eligible"}]}}
    turnA="A diagnosis is not a key."
    turnB="Nobody wants to hear that from us."
    endLine="The honest answer is that it depends, and not on us."
    endSignature="Hudson et al., IJERPH, January 2026 — 480 Senate inquiry submissions. Nothing here describes eligibility. Ask someone who assesses it."
    send="Send this to whoever was told to just apply."
  />
);
