import { BriefReel } from "./shared/SlateFour";

/**
 * AD03 — the submission you can still read. Series AD.
 *
 * Seven hundred and one submissions went to the Senate inquiry and they are
 * public documents. Most people do not know they exist, and almost nobody
 * has read one.
 *
 * [needs sourcing] on the submission count and on the current location of
 * the documents. They were on the parliamentary committee page; check the
 * link resolves before this ships, because a reel that points at a dead URL
 * is worse than no reel.
 *
 * CROSS-REFERENCE SV01, which is the counted version of the same corpus.
 *
 * DO NOT QUOTE A SUBMISSION ON SCREEN. They are public, but the people who
 * wrote them did not write them to be turned into content, and PT03 is what
 * happens when the provenance of a quote is assumed rather than checked.
 */

export const AD03TheSubmission: React.FC = () => (
  <BriefReel
    name="AD03 The submission you can still read"
    code="AD03"
    length="m"
    headline="Seven hundred people wrote it down."
    sub="Submissions to the Senate inquiry are public documents. You can open one this afternoon."
    art={{"kind": "steps", "items": ["Find the committee page", "Open the submissions list", "Read one from your own state", "Notice how much of it is yours"], "markLast": true}}
    turnA="It is already on the record."
    turnB="Almost nobody has read it."
    endLine="Public, searchable, and unread."
    endSignature="We do not quote them here. They were written for a committee, not for content."
    send="Send this to whoever thinks nobody said anything."
  />
);
