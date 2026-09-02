import { OneLiner } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block five — the one-liner. The simplest thing this library can
 * make: one sentence contradicting something the viewer believes, legible
 * at frame 0, eight seconds, no artefact at all.
 *
 * IF IT NEEDS A SECOND SENTENCE IT IS A SEND CUT, and Series SC already
 * exists for that.
 *
 * SA43 — a screener is not a test.
 *
 * Draws SC14 and CX35. DO NOT SAY screeners are worthless — a high score is
 * a good reason to book.
 */

export const SA43AScreenerIsNotATest: React.FC = () => (
  <OneLiner
    name="SA43 a screener is not a test"
    sentence={["A screener is", "not a test."]}
    source="Screeners flag. Clinicians diagnose · adhdme.au"
    send="Send this to whoever scored high."
  />
);
