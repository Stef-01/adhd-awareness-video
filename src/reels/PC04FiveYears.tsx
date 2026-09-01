import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * PC04 — five years of the quirky sidekick. Series PC, on screen.
 *
 * ⚠ WHAT THIS REEL WILL NOT DO. The original brief asked for a five-year audit
 * of ADHD depiction. Nobody has done that audit, we have not done it either,
 * and a reel that implied otherwise would be exactly the thing Series TR spends
 * fourteen reels objecting to. So the reel is built the other way round: three
 * things we can point at, and then the honest admission that three examples are
 * not a trend.
 *
 * The three are all sourced elsewhere in this series — The Pitt and Taylor
 * Dearden (PC01), the casting shift reported by Hollywood Reporter on 19 August
 * 2026 (PC02), and Channel 4 broadcasting a sceptical documentary in the same
 * month (PC05). That last one matters: it is evidence against a simple
 * improvement story, and leaving it out would make this a puff piece.
 *
 * DO NOT SAY that representation has improved. We do not know that. We know
 * three things happened in one year.
 */

const ROWS = [
  { t: "A lead who is not a lesson", s: "competence and neurodivergence, unexplained" },
  { t: "A casting conversation", s: "reported across the industry press, August 2026" },
  { t: "A sceptical documentary", s: "in the same month, on a national broadcaster" },
];

const AT = 70;
const STEP = 54;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="Three things" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={506} rx={10} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={152} y={1092} fontFamily={slab} fontWeight={700} fontSize={42} fill={T.ink}>
            What we can point at
          </text>
          <text x={152} y={1134} fontFamily={grotesk} fontWeight={500} fontSize={25} fill={T.muted}>
            one year, three data points
          </text>
          <rect x={152} y={1164} width={776} height={2} fill={T.line} />
        </g>

        {ROWS.map((r, i) => {
          const on = smooth((frame - AT - i * STEP) / 24);
          const y = 1240 + i * 112;
          return (
            <g key={r.t} opacity={on}>
              <rect x={152} y={y - 26} width={14} height={14} rx={4} fill={T.ember} />
              <text x={196} y={y} fontFamily={grotesk} fontWeight={700} fontSize={36} fill={T.ink}>
                {r.t}
              </text>
              <text x={196} y={y + 42} fontFamily={grotesk} fontWeight={500} fontSize={27} fill={T.slate}>
                {r.s}
              </text>
            </g>
          );
        })}
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={82}>
          Has ADHD on screen actually got better in five years?
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const Turn: React.FC = () => (
  <AbsoluteFill name="Three is not a trend" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        Three examples in one year is not a trend.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Nobody has audited this properly, including us. If someone does, we will make the reel about their numbers instead of our impressions.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const PC04FiveYears: React.FC = () => (
  <AbsoluteFill name="PC04 reel" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="Artefact">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Three is not a trend">
        <Turn />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="PC04"
          line="We do not know whether it got better."
          signature="And an account that tells you it did, without an audit, is guessing at you. See TR14."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
