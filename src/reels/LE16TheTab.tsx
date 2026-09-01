import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE16 — the tab you cannot close. Series LE, lived evidence.
 *
 * A02 and X06 already own the image of forty-one tabs. Neither explains why
 * closing one feels like a loss, and that is the only thing this reel does.
 *
 * CROSS-REFERENCE A02 and X06 and do not repeat their copy. If this reel
 * starts counting tabs it has become one of them.
 *
 * ✎ Needs a real reader.
 */

export const LE16TheTab: React.FC = () => (
  <LivedEvidenceReel
    name="LE16 The tab you cannot close"
    code="LE16"
    length="s"
    headline="Closing it feels like losing it."
    mechanism="The tab is doing a job memory is not. Closing it is not tidying, it is deleting something you are still holding."
    looks={["Forty tabs, none of them closeable.", "Reopens the same one within a day.", "Bookmarks it, then never opens bookmarks."]}
    helps={["One window for today. One for someday.", "Say out loud what the tab is for.", "Screenshot it. The picture holds it too."]}
    first="You are not disorganised."
    second="They were doing the remembering."
    endLine="It was storage, not clutter."
    endSignature="Bookmarks fail because a bookmark is out of sight, which is the whole problem."
    send="Send this to whoever screenshots your tab bar."
  />
);
