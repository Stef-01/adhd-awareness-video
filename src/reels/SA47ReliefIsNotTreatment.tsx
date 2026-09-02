import { OneLiner } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block five — the one-liner. The simplest thing this library can
 * make: one sentence contradicting something the viewer believes, legible
 * at frame 0, eight seconds, no artefact at all.
 *
 * IF IT NEEDS A SECOND SENTENCE IT IS A SEND CUT, and Series SC already
 * exists for that.
 *
 * SA47 — relief is not treatment.
 *
 * ✎ Draws LE23, CX17 and G02. DO NOT SAY a diagnosis is not worth having.
 * It is. It is a beginning handed to people as an ending.
 */

export const SA47ReliefIsNotTreatment: React.FC = () => (
  <OneLiner
    name="SA47 relief is not treatment"
    sentence={["Relief is not", "treatment."]}
    source="UQ 2026 · relief for many, and not a solution · adhdme.au"
    send="Send this to whoever was diagnosed."
  />
);
