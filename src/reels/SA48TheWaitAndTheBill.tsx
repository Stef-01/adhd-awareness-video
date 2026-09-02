import { OneLiner } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block five — the one-liner. The simplest thing this library can
 * make: one sentence contradicting something the viewer believes, legible
 * at frame 0, eight seconds, no artefact at all.
 *
 * IF IT NEEDS A SECOND SENTENCE IT IS A SEND CUT, and Series SC already
 * exists for that.
 *
 * SA48 — the wait is the barrier. So is the bill.
 *
 * [sourced] Hudson et al., read at source. Exactly level, which is why the
 * reel refuses to rank them.
 */

export const SA48TheWaitAndTheBill: React.FC = () => (
  <OneLiner
    name="SA48 the wait and the bill"
    sentence={["The wait is the", "barrier. So is", "the bill."]}
    source="Both named in 46% of 480 submissions · Hudson 2026 · adhdme.au"
    send="Send this to whoever ranks them."
  />
);
