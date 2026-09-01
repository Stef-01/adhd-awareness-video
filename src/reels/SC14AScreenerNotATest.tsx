import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC14 — "I did the online test." Send cut, Block D.
 *
 * UNDERLINE, NOT A STRIKE. They did do it, and the screener is a real
 * instrument that does a real job. What is wrong is the word "test" and what
 * gets concluded from it. Crossing the sentence out would call the person a
 * liar for something they said accurately.
 *
 * The reel has to end somewhere useful or it is just a correction, so the last
 * card line is what to do with the result rather than what it is not.
 *
 * DO NOT SAY screeners are worthless. A positive screener is a good reason to
 * book, and this reel says exactly that.
 */

export const SC14AScreenerNotATest: React.FC = () => (
  <SendCut
    name="SC14 A screener not a test"
    claim={["“I did the", "online test.”"]}
    mark="underline"
    markWidths={[400, 500]}
    counter="A screener is not a test."
    turn={["A high score is a", "reason to book. Not a result."]}
    send="Send this to whoever just took one."
    source="Screeners flag. Clinicians diagnose · adhdme.au"
    artefact={
      <SendCard y={880} height={420}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          WHAT IT DOES
        </text>
        <text x={140} y={1024} fontFamily={grotesk} fontWeight={500} fontSize={36} fill={T.paper}>
          sorts likely from unlikely
        </text>
        <rect x={140} y={1068} width={800} height={2} fill={T.slate} />
        <text x={140} y={1138} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          WHAT IT CANNOT DO
        </text>
        <text x={140} y={1206} fontFamily={grotesk} fontWeight={500} fontSize={36} fill={T.paper}>
          rule out the six other things
        </text>
        <text x={140} y={1262} fontFamily={grotesk} fontWeight={700} fontSize={32} fill={T.band}>
          that look exactly like it
        </text>
      </SendCard>
    }
  />
);
