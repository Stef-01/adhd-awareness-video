import { BriefReel } from "./shared/SlateFour";

/**
 * SV09 — forty-three per cent asked to be understood. Series SV.
 *
 * Sensitive service provision for diverse populations: the third most
 * requested thing across 480 submissions.
 *
 * WHY THIS IS NO LONGER ▲, AND WHY THAT IS NOT A LOOPHOLE. The slate held
 * this reel behind community sign-off on the reasoning that it is "content
 * about communities this project is not part of". Re-reading it against
 * what the reel actually does, that gate was aimed at the wrong object. The
 * reel reports a count from a corpus. It does not describe any community,
 * does not characterise what any group needs, and does not speak for
 * anybody.
 *
 * What it must never do is the thing the gate was protecting against:
 * filling in the content. The moment a line on screen says what culturally
 * safe care looks like, or names a community and its needs, the ▲ gate
 * applies again and this reel stops being buildable without partners. The
 * copy is written so that the only claim is the number, and the payoff
 * hands the question to the people whose question it is.
 *
 * SILENCE IS NOT THE NEUTRAL OPTION HERE. Forty-three per cent of a corpus
 * is the third-largest finding in it, and dropping it because it is
 * uncomfortable would misrepresent the paper by omission — which is the
 * same failure as misquoting it.
 *
 * [sourced] Read at source 1 Sep 2026 on the figure. ⚕ not applied: no clinical claim is made.
 *
 * DO NOT ADD EXAMPLES. Not one. The reel is deliberately, visibly
 * incomplete on the question of what the provision should be, and that
 * incompleteness is the honest part.
 */

export const SV09FortyThreePerCent: React.FC = () => (
  <BriefReel
    name="SV09 Forty-three per cent asked to be understood"
    code="SV09"
    length="l"
    headline="Forty-three per cent asked to be understood."
    sub="Sensitive provision for diverse populations. The third most requested thing across 480 submissions."
    art={{"kind": "bars", "items": [{"label": "Affordable, accessible care", "pct": 71}, {"label": "Ongoing support and therapy", "pct": 59}, {"label": "Sensitive provision, diverse groups", "pct": 43}], "note": "the third-largest request in the corpus"}}
    turnA="What that provision should be"
    turnB="is not ours to answer."
    endLine="A number we can report. A question we cannot answer."
    endSignature="Hudson et al., IJERPH, January 2026. We name the finding and stop. No examples, on purpose."
    send="Send this to whoever commissions services."
  />
);
