import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC21 — "what can I even do?" Send cut, Block A, October.
 *
 * NO MARK. The question is sincere and the answer is a single sentence someone
 * can paste into an email, which is the only reason this reel exists. The card
 * holds the question verbatim so it can be screenshotted and used without
 * watching the rest.
 *
 * With no mark there is nothing animating before frame 20, so the card carries
 * S2 and opens at 14.
 *
 * DO NOT name a party, a minister or an electorate. The question works
 * regardless of who holds the seat, and naming anyone dates the reel and picks
 * a side we have no business picking.
 */

export const SC21OneQuestion: React.FC = () => (
  <SendCut
    name="SC21 One question"
    claim={["“What can", "I even do?”"]}
    mark="none"
    counter="Ask your MP one thing."
    turn={["It fits in an email.", "It takes two minutes."]}
    send="Send this to your electorate group chat."
    source="Works whoever holds the seat · adhdme.au"
    artefact={
      <SendCard y={880} height={400} at={14}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          PASTE THIS
        </text>
        <text x={140} y={1040} fontFamily={grotesk} fontWeight={700} fontSize={40} fill={T.band}>
          Which of the inquiry’s
        </text>
        <text x={140} y={1096} fontFamily={grotesk} fontWeight={700} fontSize={40} fill={T.band}>
          recommendations have
        </text>
        <text x={140} y={1152} fontFamily={grotesk} fontWeight={700} fontSize={40} fill={T.band}>
          been funded?
        </text>
        <text x={140} y={1228} fontFamily={grotesk} fontWeight={500} fontSize={28} fill={T.axis}>
          Then wait. The answer is the story.
        </text>
      </SendCard>
    }
  />
);
