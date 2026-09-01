import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE12 — the compliment that will not land. Series LE, lived evidence.
 *
 * Praise sliding off while a criticism from 2011 stays fully intact. The
 * asymmetry is the reel.
 *
 * ⚕ AND THIS ONE IS DELICATE. It sits next to rejection sensitivity, which
 * J02 handles carefully, and next to depression, which is not ours to
 * diagnose. The ✓ panel must not read as "just believe the compliment",
 * which is the useless advice everybody has already had.
 *
 * ✎ Needs a real reader.
 *
 * CROSS-REFERENCE J02. Do not repeat its copy and do not undo its care.
 */

export const LE12TheCompliment: React.FC = () => (
  <LivedEvidenceReel
    name="LE12 The compliment that will not land"
    code="LE12"
    length="m"
    headline="The compliment slid straight off."
    mechanism="Praise arrives and does not attach. A criticism from years ago is still fully intact and available on demand."
    looks={["Cannot recall a single thing said in praise.", "Can quote a criticism from 2011, verbatim.", "Assumes the kind version was politeness."]}
    helps={["Write praise down. Believing it is optional.", "Ask for it specific: what, exactly, was good.", "Notice the asymmetry. Do not argue with it."]}
    first="You are not fishing."
    second="One of them stuck and one did not."
    endLine="You can quote the criticism. That is the whole finding."
    endSignature="Not modesty, and not something you can be talked out of."
    send="Send this to whoever says you cannot take a compliment."
  />
);
