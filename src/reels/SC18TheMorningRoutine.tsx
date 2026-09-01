import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC18 — "just build a morning routine." Send cut, Block D.
 *
 * The advice is circular and nobody says so: every step of it requires the
 * capacity it is meant to produce. The card walks the first four minutes of the
 * routine and marks what each one already assumes.
 *
 * DO NOT SAY routines do not help. They help enormously once they exist —
 * N05 and Y02 are the library's answer to how you get one, and the send line
 * points at the person giving the advice, not the person failing it.
 */

const ASSUMES = [
  { step: "wake at five", needs: "a sleep phase that cooperates" },
  { step: "get straight up", needs: "an intact starter" },
  { step: "follow the sequence", needs: "the sequence held in mind" },
];

export const SC18TheMorningRoutine: React.FC = () => (
  <SendCut
    name="SC18 The morning routine"
    claim={["“Just build a", "morning routine.”"]}
    mark="strike"
    markWidths={[540, 640]}
    counter="It assumes you have one."
    turn={["A routine is the outcome.", "Not the method."]}
    send="Send this to whoever posted their 5am."
    source="Every step needs the thing the routine is meant to build · adhdme.au"
    artefact={
      <SendCard y={880} height={430}>
        {ASSUMES.map((a, i) => (
          <g key={a.step}>
            <text x={140} y={968 + i * 118} fontFamily={grotesk} fontWeight={700} fontSize={38} fill={T.paper}>
              {a.step}
            </text>
            <text x={140} y={1016 + i * 118} fontFamily={grotesk} fontWeight={500} fontSize={28} fill={T.band}>
              needs {a.needs}
            </text>
          </g>
        ))}
      </SendCard>
    }
  />
);
