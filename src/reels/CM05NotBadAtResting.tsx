import { InCommonReel } from "./shared/SlateFour";

/**
 * CM05 — you are not bad at resting. Series CM.
 *
 * Sitting still while the inside runs at full speed is not rest, and it is
 * not laziness either. The reel refuses both readings.
 *
 * CROSS-REFERENCE B04, which is why rest does not work, TR04 on bed
 * rotting, and LE10, which is the pattern-card version of the same thing.
 *
 * ✎ Needs a real reader.
 */

export const CM05NotBadAtResting: React.FC = () => (
  <InCommonReel
    name="CM05 You are not bad at resting"
    code="CM05"
    length="s"
    headline="You are not bad at resting."
    sub="You have been sitting still for two hours and you have not rested for a minute of it."
    rows={[{"label": "the body", "note": "stopped. Convincingly."}, {"label": "the inside", "note": "planning, replaying, listing, worrying"}, {"label": "the verdict", "note": "lazy, from someone watching the body"}]}
    first="Stillness is not rest."
    second="Nobody was measuring the right thing."
    endLine="You stopped. Nothing else did."
    endSignature="Rest that works usually has one small task in it, which is not what anyone means by rest."
    send="Send this to whoever saw you on the couch."
  />
);
