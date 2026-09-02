import { OneLiner } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block five — the one-liner. The simplest thing this library can
 * make: one sentence contradicting something the viewer believes, legible
 * at frame 0, eight seconds, no artefact at all.
 *
 * IF IT NEEDS A SECOND SENTENCE IT IS A SEND CUT, and Series SC already
 * exists for that.
 *
 * SA45 — scripts are not people.
 *
 * [sourced] via SC04 and RS03. About eight scripts a year each, which is a
 * monthly repeat. Patients rose too — do not imply the rise is only an
 * artefact.
 */

export const SA45ScriptsAreNotPeople: React.FC = () => (
  <OneLiner
    name="SA45 scripts are not people"
    sentence={["Scripts are", "not people."]}
    source="4.1m scripts, 530,537 patients · AFR 11 April 2026 · adhdme.au"
    send="Send this under the prescription story."
  />
);
