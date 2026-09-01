import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE09 — the name that goes mid-sentence. Series LE, lived evidence.
 *
 * Working memory dropping out mid-conversation, and the strategies people
 * already run without ever calling them strategies. The ✓ panel here is
 * mostly naming things the reader is already doing.
 *
 * ✎ Needs a real reader.
 *
 * DO NOT SAY this is early dementia, and do not reassure anyone that it is
 * not. Neither is ours to say. The reel describes a pattern and stops.
 */

export const LE09TheNameGoes: React.FC = () => (
  <LivedEvidenceReel
    name="LE09 The name that goes mid-sentence"
    code="LE09"
    length="s"
    headline="The word was there. Then it was not."
    mechanism="Holding a sentence and searching it at the same time costs more than there is, and the search wins."
    looks={["Loses the name of someone known for years.", "Talks around the word for a whole minute.", "It arrives, unhelpfully, at 11pm."]}
    helps={["Say it is gone. Out loud. Keep going.", "Describe it instead of retrieving it.", "Stop chasing it. Chasing holds it under."]}
    first="You did not forget them."
    second="Two jobs collided, and one lost."
    endLine="It was retrieval, not memory."
    endSignature="It arrives later, which is how you know it was in there."
    send="Send this to whoever thinks you forgot their name."
  />
);
