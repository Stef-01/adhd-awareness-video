import { BriefReel } from "./shared/SlateFour";

/**
 * SV11 — eighteen per cent said school. Series SV.
 *
 * The lowest-ranked problem in the corpus, from a population whose
 * difficulties overwhelmingly started at school. Same reading problem as
 * SV08 and the same instruction: name the ambiguity on screen rather than
 * resolving it.
 *
 * [sourced] Read at source 1 Sep 2026
 *
 * CROSS-REFERENCE LE28 and P02.
 *
 * DO NOT CONCLUDE that school is fine. Do not conclude that people have
 * given up on it either. The reel holds both readings open, which is what
 * the data supports.
 */

export const SV11EighteenPerCentSchool: React.FC = () => (
  <BriefReel
    name="SV11 Eighteen per cent said school"
    code="SV11"
    length="m"
    headline="School came last."
    sub="From a population that mostly first struggled at school. Two readings, and the paper does not choose between them."
    art={{"kind": "ledger", "left": "ONE READING", "right": "THE OTHER", "leftItems": ["school is not", "the current", "problem for", "adults writing in"], "rightItems": ["school is over", "and nobody", "expects it", "to be fixed"]}}
    turnA="Both readings fit the number."
    turnB="The paper does not pick one."
    endLine="A low count is not the same as a small problem."
    endSignature="Hudson et al., IJERPH, January 2026 — 480 Senate inquiry submissions."
    send="Send this to whoever works in a school."
  />
);
