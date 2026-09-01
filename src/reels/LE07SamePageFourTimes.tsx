import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE07 — four times down the same page. Series LE, lived evidence.
 *
 * Reading with the eyes and not the mind. The most demoralising pattern in
 * the block, because it looks exactly like not trying and feels exactly
 * like stupidity.
 *
 * CROSS-REFERENCE P02, which is about study, and LE13, which is the
 * planning version of the same stall.
 *
 * ✎ Needs a real reader.
 *
 * DO NOT SAY that audiobooks fix it, or that anything here is a substitute
 * for support at school or work. The ✓ panel is a set of workarounds, not a
 * treatment.
 */

export const LE07SamePageFourTimes: React.FC = () => (
  <LivedEvidenceReel
    name="LE07 Four times down the same page"
    code="LE07"
    length="s"
    headline="Four times down the same page."
    mechanism="The eyes are tracking and nothing is landing, and going back does not help because going back is the problem."
    looks={["Reaches the bottom, retains nothing.", "Rereads. Same result. Rereads again.", "Reads fine when it is genuinely interesting."]}
    helps={["Read aloud. Two senses beat one.", "A finger or a ruler under the line.", "Stop rereading. Read on and come back."]}
    first="You are not a bad reader."
    second="The page was never going in."
    endLine="Rereading is the trap, not the fix."
    endSignature="It works when the material is interesting, which is the whole tell."
    send="Send this to whoever says you should read more."
  />
);
