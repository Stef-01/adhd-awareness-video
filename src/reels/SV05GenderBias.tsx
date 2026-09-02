import { BriefReel } from "./shared/SlateFour";

/**
 * SV05 — gender bias, named by one in four. Series SV.
 *
 * Twenty-seven per cent, unprompted, in written submissions to a
 * parliamentary committee. Nobody asked a question about gender; a quarter
 * of people raised it anyway.
 *
 * ⚕ FOR FRAMING. This is a claim about clinical practice and it needs care.
 * It is not an accusation against individual clinicians and it must not
 * read as one — ADHDme is a directory of clinicians and a reel that teaches
 * distrust of the first doctor somebody sees works against the reader.
 *
 * CROSS-REFERENCE D06 and LE24.
 *
 * [sourced] Read at source 1 Sep 2026
 */

export const SV05GenderBias: React.FC = () => (
  <BriefReel
    name="SV05 Gender bias, named by one in four"
    code="SV05"
    length="m"
    headline="A quarter raised it unprompted."
    sub="Nobody asked a question about gender. Twenty-seven per cent of submissions brought it up anyway."
    art={{"kind": "stat", "value": "27%", "caption": "of 480 submissions named gender bias", "note": "unprompted, in a field about barriers to assessment"}}
    turnA="It was not a question on the form."
    turnB="One in four raised it anyway."
    endLine="Unprompted is what makes it a finding."
    endSignature="Hudson et al., IJERPH, January 2026 — 480 Senate inquiry submissions."
    send="Send this to whoever says it is over-claimed."
  />
);
