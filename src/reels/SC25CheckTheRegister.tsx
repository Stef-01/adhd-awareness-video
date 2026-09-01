import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC25 — "they said they're a specialist." Send cut, Block G, credibility.
 *
 * NO MARK. They may well be one. The point is that it is checkable in about a
 * minute and almost nobody checks, which is a gap between two facts rather than
 * a false statement.
 *
 * Card opens at 14 to carry S2.
 *
 * DO NOT IMPLY that most private providers are unregistered. There is no reason
 * to think that and we have no data on it. The reel is about a habit worth
 * having, not an accusation.
 */

const STEPS = ["search the national register", "match the name and the profession", "look for conditions on it"];

export const SC25CheckTheRegister: React.FC = () => (
  <SendCut
    name="SC25 Check the register"
    claim={["“They said they’re", "a specialist.”"]}
    mark="none"
    counter="That is checkable."
    turn={["Ninety seconds, and", "nobody ever does it."]}
    send="Send this to anyone booking privately."
    source="Registration is public. Checking it is not rude · adhdme.au"
    artefact={
      <SendCard y={880} height={400} at={14}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          BEFORE YOU PAY
        </text>
        {STEPS.map((s, i) => (
          <g key={s}>
            <rect x={140} y={1006 + i * 78} width={8} height={40} rx={4} fill={T.ember} />
            <text x={186} y={1040 + i * 78} fontFamily={grotesk} fontWeight={500} fontSize={34} fill={T.paper}>
              {s}
            </text>
          </g>
        ))}
      </SendCard>
    }
  />
);
