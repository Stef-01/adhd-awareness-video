import { OneLiner } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block five — the one-liner. The simplest thing this library can
 * make: one sentence contradicting something the viewer believes, legible
 * at frame 0, eight seconds, no artefact at all.
 *
 * IF IT NEEDS A SECOND SENTENCE IT IS A SEND CUT, and Series SC already
 * exists for that.
 *
 * SA39 — prevalence has not moved.
 *
 * [sourced] via SC01 and TR09. Diagnosis has moved. Those are two different
 * quantities and the headline swaps them.
 */

export const SA39PrevalenceHasNotMoved: React.FC = () => (
  <OneLiner
    name="SA39 prevalence has not moved"
    sentence={["Prevalence has", "not moved."]}
    source="Massuti 2021, via Cortese, JAMA Netw Open 2026 · adhdme.au"
    send="Send this under the next headline."
  />
);
