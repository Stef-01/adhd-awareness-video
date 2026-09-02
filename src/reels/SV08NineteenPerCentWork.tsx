import { BriefReel } from "./shared/SlateFour";

/**
 * SV08 — nineteen per cent said work. That is the low number. Series SV.
 *
 * Employment came in below cost, waits and support, and the reel's argument
 * is that this is what it looks like when people have already given up on
 * the workplace as somewhere to ask.
 *
 * THAT READING IS SPECULATION AND THE REEL SAYS SO ON SCREEN. The paper
 * reports a frequency; it does not report why. Presenting our
 * interpretation as a finding would be exactly the failure this whole block
 * exists to avoid, so the interpretation is labelled as one, in the copy,
 * not just in this comment.
 *
 * [sourced] Read at source 1 Sep 2026
 *
 * CROSS-REFERENCE O05, O04 and SC26.
 */

export const SV08NineteenPerCentWork: React.FC = () => (
  <BriefReel
    name="SV08 Nineteen per cent said work"
    code="SV08"
    length="l"
    headline="Work came nineteenth out of a hundred."
    sub="Below cost, below waits, below support. For a condition that costs people jobs, that is a strange place to finish."
    art={{"kind": "bars", "items": [{"label": "Cost", "pct": 46}, {"label": "Diagnostic challenges", "pct": 36}, {"label": "Employment", "pct": 19}, {"label": "Education", "pct": 18}], "note": "one reading: people stopped expecting work to be fixable. That is our inference, not the paper's finding."}}
    turnA="The paper reports the count."
    turnB="The reason is our guess."
    endLine="A low number can mean the problem is small, or that hope is."
    endSignature="Hudson et al., IJERPH, January 2026 — 480 Senate inquiry submissions. The interpretation is ours and is labelled as such."
    send="Send this to whoever gave up asking at work."
  />
);
