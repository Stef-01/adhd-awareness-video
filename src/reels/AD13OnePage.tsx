import { BriefReel } from "./shared/SlateFour";

/**
 * AD13 — what we are asking for, on one page. Series AD.
 *
 * ADHDme's own position, stated plainly enough to be argued with. If we
 * cannot fit it on one page we do not have one.
 *
 * THIS ONE NEEDS THE OWNER, NOT A WRITER. Everything else on this slate is
 * reporting. This is the project committing to a position in public, and it
 * should not be drafted by whoever happens to be building reels that week.
 * The copy below is a placeholder shape, not a proposal.
 *
 * DO NOT LET IT GROW. The discipline is the page. A fourth ask is how a
 * position becomes a wish list and a wish list is how you get "noted".
 */

export const AD13OnePage: React.FC = () => (
  <BriefReel
    name="AD13 What we are asking for, on one page"
    code="AD13"
    length="m"
    headline="What we are actually asking for."
    sub="Three things, on one page, specific enough that somebody could refuse them."
    art={{"kind": "rows", "items": [{"label": "A funded national framework", "note": "the recommendation that was supported and not paid for"}, {"label": "One prescribing rule", "note": "instead of eight, so a script travels"}, {"label": "Assessment people can afford", "note": "the thing 71% of submissions asked for"}]}}
    turnA="Three asks. All refusable."
    turnB="That is what makes them asks."
    endLine="If it does not fit on a page, it is not a position."
    endSignature="Owner-authored. The shape here is a placeholder, not a proposal."
    send="Send this to whoever asks what we want."
  />
);
