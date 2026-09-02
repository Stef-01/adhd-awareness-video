import { OneLiner } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block five — the one-liner. The simplest thing this library can
 * make: one sentence contradicting something the viewer believes, legible
 * at frame 0, eight seconds, no artefact at all.
 *
 * IF IT NEEDS A SECOND SENTENCE IT IS A SEND CUT, and Series SC already
 * exists for that.
 *
 * SA42 — nobody asked for awareness.
 *
 * [sourced] Hudson et al., read at source. PRECISION: awareness is not a
 * RANKED category. Two unranked ones — reduce stigma, gender awareness —
 * sit adjacent with no frequency reported. The reel says "ranked" for that
 * reason.
 *
 * The most uncomfortable one for us, since awareness is what our own
 * category mostly sells.
 */

export const SA42NobodyAskedForAwareness: React.FC = () => (
  <OneLiner
    name="SA42 nobody asked for awareness"
    sentence={["Nobody asked", "for awareness."]}
    source="Not a ranked category across 480 submissions · adhdme.au"
    send="Send this to whoever books the budget."
  />
);
