import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE25 — rereading your own school reports. Series LE.
 *
 * G08 has the reframe — every memory gets a second interpretation
 * available. This reel has the artefact and the ✓ panel G08 does not.
 *
 * ✎ Half-satisfied. Still needs a real reader.
 *
 * DO NOT SAY that a school report is evidence of anything diagnostic. It is
 * not, and a clinician will treat it as history rather than proof. The ✓
 * panel says exactly that.
 */

export const LE25SchoolReports: React.FC = () => (
  <LivedEvidenceReel
    name="LE25 Rereading your own school reports"
    code="LE25"
    length="s"
    headline="Read your school reports again."
    mechanism="The same sentences, filed under a different heading. Nothing in them changes; what they are evidence of does."
    looks={["“Bright, but does not apply herself.”", "“Talks too much.” Every year. Every teacher.", "Read once as criticism. Twice as a record."]}
    helps={["Find them. They are history, not proof.", "Take them to the assessment anyway.", "Notice which sentence repeats. That is the pattern."]}
    first="They were describing it."
    second="Nobody had the word yet."
    endLine="The same report, filed under a different heading."
    endSignature="A clinician will treat it as history, not evidence. It is still worth bringing."
    send="Send this to whoever kept the box in the garage."
  />
);
