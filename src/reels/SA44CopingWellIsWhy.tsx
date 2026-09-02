import { OneLiner } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block five — the one-liner. The simplest thing this library can
 * make: one sentence contradicting something the viewer believes, legible
 * at frame 0, eight seconds, no artefact at all.
 *
 * IF IT NEEDS A SECOND SENTENCE IT IS A SEND CUT, and Series SC already
 * exists for that.
 *
 * SA44 — coping well is why nobody looked.
 *
 * ✎ Drawn from LE21 and the UQ 2026 study. Before it ships, somebody who
 * was turned away should read it.
 */

export const SA44CopingWellIsWhy: React.FC = () => (
  <OneLiner
    name="SA44 coping well is why"
    sentence={["Coping well is", "why nobody", "looked."]}
    source="UQ 2026, on Australian women diagnosed as adults · adhdme.au"
    send="Send this to whoever seems fine."
  />
);
