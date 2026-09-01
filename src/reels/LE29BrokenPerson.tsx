import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE29 — "I felt like a broken person". Series LE.
 *
 * Breaks the block's format on purpose, once. One phrase, held, with
 * nothing built around it.
 *
 * ⚕ AND THE SERIES RULE APPLIES WITHOUT EXCEPTION: if we cannot produce the
 * quote, we do not make the reel. That phrase is the title of a 2025 paper
 * on women navigating a late ADHD diagnosis in the UK, and before this is
 * built somebody must open that paper and confirm it is a participant's
 * words rather than an author's framing. If it is the author's, the reel is
 * cut. X02 is what that lesson cost last time.
 *
 * ⛔ HELD until that check happens. It is registered here so it does not get
 * forgotten, and it must not be published until the attribution is
 * confirmed at source.
 *
 * ✎ And even confirmed, it needs a real reader.
 */

export const LE29BrokenPerson: React.FC = () => (
  <LivedEvidenceReel
    name="LE29 I felt like a broken person"
    code="LE29"
    length="m"
    headline="“I felt like a broken person.”"
    mechanism="Not a symptom. The conclusion a person reaches after thirty years of evidence that they are the problem."
    looks={["Assumed the fault was character, not wiring.", "Never once considered a reason.", "Called it laziness, for decades, out loud."]}
    helps={["Nothing here is a fix. This one is a witness.", "Say it to somebody who will not argue.", "Read it back after the assessment."]}
    first="It was never a character."
    second="It was an untreated condition."
    endLine="Thirty years of evidence, pointed the wrong way."
    endSignature="Quote held pending confirmation at source. If it is not a participant's words, this reel is cut."
    send="Send this to whoever thinks they are the problem."
  />
);
