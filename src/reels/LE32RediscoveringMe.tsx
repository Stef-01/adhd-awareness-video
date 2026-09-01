import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE32 — rediscovering "me". Series LE, and the last reel of the block.
 *
 * The study's own title, and the most hopeful thing on the entire slate. It
 * goes last because it has to be earned by the thirty-one before it — a set
 * that opens on hope is a greetings card, and a set that closes on it has
 * done the work.
 *
 * ✎ Half-satisfied by the UQ study. Still needs a real reader, and this one
 * especially: hope written by somebody who has not lived it reads as
 * condescension from the first word.
 *
 * DO NOT PROMISE ANYTHING. Not that it gets better, not that treatment
 * works, not that the reader will feel this. The reel reports what people
 * described. That is all it does, and it is enough.
 */

export const LE32RediscoveringMe: React.FC = () => (
  <LivedEvidenceReel
    name="LE32 Rediscovering me"
    code="LE32"
    length="l"
    headline="Rediscovering the person underneath."
    mechanism="Not becoming somebody new. Recognising which parts were the condition, which were the coping, and which were always just you."
    looks={["Cannot tell where the coping ends.", "Assumed the whole personality was the problem.", "Twenty years of edits, unattributed."]}
    helps={["Separate the three. Slowly, and in writing.", "Keep the parts that were never symptoms.", "Let some coping go. Not all of it."]}
    first="Some of it was the condition."
    second="Most of it was always you."
    endLine="Not a new person. The one that was underneath the managing."
    endSignature="From UQ 2026, whose participants named this themselves. Nothing here is promised."
    send="Send this to whoever knew you before."
  />
);
