import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC22 — "awareness month again." Send cut, Block A, October.
 *
 * NO MARK. The exhaustion is legitimate and the reel agrees with it. The turn
 * is that the month was never addressed to people who already know, which is a
 * reframe rather than a correction — hence no rule through anything.
 *
 * Card opens at 14 to carry S2.
 *
 * DO NOT SAY that people who are tired of it are ungrateful. The reel's whole
 * posture is that they have earned the fatigue and are simply not the audience.
 */

export const SC22NotAimedAtYou: React.FC = () => (
  <SendCut
    name="SC22 Not aimed at you"
    claim={["“Awareness", "month again.”"]}
    mark="none"
    counter="It isn’t aimed at you."
    turn={["You already know.", "Somebody doesn’t yet."]}
    send="Send this to whoever is sick of it."
    source="Written for the person who has not worked it out · adhdme.au"
    artefact={
      <SendCard y={880} height={400} at={14}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          WHO IT IS FOR
        </text>
        <text x={140} y={1036} fontFamily={grotesk} fontWeight={500} fontSize={38} fill={T.paper}>
          the person who has not
        </text>
        <text x={140} y={1090} fontFamily={grotesk} fontWeight={500} fontSize={38} fill={T.paper}>
          put it together yet
        </text>
        <rect x={140} y={1136} width={800} height={2} fill={T.slate} />
        <text x={140} y={1210} fontFamily={grotesk} fontWeight={700} fontSize={36} fill={T.band}>
          You were that person once.
        </text>
      </SendCard>
    }
  />
);
