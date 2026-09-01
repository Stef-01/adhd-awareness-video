import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { Adult } from "../adhd/graphics/Adult";
import { grotesk, hand } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Y08 — at the point of performance.
 *
 * The same walk, twice. First across a room with a phone face up on a table:
 * the screen lights as the figure passes and goes dark again behind them,
 * unseen. Then the identical walk, at the identical speed, with a note on a
 * mirror in the path — and the figure stops.
 *
 * THE REPEAT IS THE ARGUMENT, so the two walks have to be mechanically the
 * same: one WALK_PX_PER_FRAME constant drives both, and the second one simply
 * runs out of distance at the mirror. If the second walk were slower or the
 * figure hesitated, the reel would be saying the person tried harder the second
 * time, which is exactly the opposite of the finding.
 *
 * THE PROPS SWAP BETWEEN WALKS RATHER THAN COEXISTING. With both in frame, the
 * first walk has to pass the mirror without stopping, which contradicts the
 * second walk. One room, two set-ups, no cut.
 *
 * DO NOT SAY, from the slate: that any particular product is better. Nothing is
 * named. The phone is a phone.
 *
 * FOR THE CAPTION: almost all of this evidence is children in schools with an
 * adult enforcing the system, and effects attenuated by 12-month follow-up. The
 * realistic message is not "build the perfect system" — it is "expect to
 * rebuild it three times a year, and that is normal, not failure." There is no
 * good evidence any app beats paper.
 */

const FLOOR = 1770;
const S = 2.4;
const HIPS = FLOOR - 72 * S;

const START_X = 40;
const PROP_X = 560;
const PX = 6;

const WALK1_AT = 40;
const WALK1_TO = 1060;
const WALK1_END = WALK1_AT + (WALK1_TO - START_X) / PX;
const SWAP_AT = WALK1_END + 6;
const WALK2_AT = SWAP_AT + 34;
/**
 * Stops at the mirror's edge, not in front of it. At PROP_X - 96 the figure
 * stood across the note and covered the thing it was supposed to have been
 * stopped by.
 */
const WALK2_TO = PROP_X - 196;
const WALK2_END = WALK2_AT + (WALK2_TO - START_X) / PX;

/** The screen lights exactly as the figure draws level, and not a frame before. */
const LIT_AT = WALK1_AT + (PROP_X - START_X) / PX;

const TheRoom: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 24);
  const second = smooth((frame - SWAP_AT) / 26);

  const walking = frame < WALK1_END || (frame >= WALK2_AT && frame < WALK2_END);
  const x =
    frame < SWAP_AT
      ? Math.min(WALK1_TO, START_X + (frame - WALK1_AT) * PX)
      : Math.min(WALK2_TO, START_X + Math.max(0, frame - WALK2_AT) * PX);
  const step = walking ? Math.sin(frame * 0.28) * 24 : 0;
  const lit = frame > LIT_AT && frame < LIT_AT + 34 ? 1 : 0;
  // Having stopped, it turns its head. The stop is the turn; this is the beat
  // that says the stop was caused by something rather than just running out.
  const notices = smooth((frame - WALK2_END - 8) / 22);

  return (
    <AbsoluteFill name="The room" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={0} y={FLOOR} width={1080} height={7} fill={T.line} opacity={up} />

        {/* Set-up one: a table, and a phone face up on it. */}
        <g opacity={up * (1 - second)}>
          <rect x={PROP_X - 190} y={1560} width={380} height={16} rx={8} fill={T.slate} />
          <rect x={PROP_X - 168} y={1576} width={14} height={194} fill={T.slate} />
          <rect x={PROP_X + 154} y={1576} width={14} height={194} fill={T.slate} />
          <rect x={PROP_X - 96} y={1524} width={192} height={38} rx={8} fill={T.ink} />
          <rect
            x={PROP_X - 86}
            y={1530}
            width={172}
            height={26}
            rx={5}
            fill={T.band}
            opacity={lit}
          />
          <text
            x={PROP_X}
            y={1660}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={28}
            fill={T.muted}
          >
            a notification
          </text>
        </g>

        {/* Set-up two: a mirror, in the path, with a note on it. */}
        <g opacity={up * second}>
          <rect
            x={PROP_X - 150}
            y={1140}
            width={300}
            height={480}
            rx={150}
            fill={T.sPaper}
            stroke={T.line}
            strokeWidth={6}
          />
          <rect
            x={PROP_X - 118}
            y={1300}
            width={236}
            height={190}
            rx={4}
            fill={T.glow}
            transform={`rotate(-3 ${PROP_X} 1395)`}
          />
          <g transform={`rotate(-3 ${PROP_X} 1395)`}>
            {["call the", "school", "back"].map((ln, i) => (
              <text
                key={ln}
                x={PROP_X - 94}
                y={1356 + i * 48}
                fontFamily={hand}
                fontWeight={700}
                fontSize={44}
                fill={T.deep}
              >
                {ln}
              </text>
            ))}
          </g>
          <text
            x={PROP_X}
            y={1690}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={28}
            fill={T.muted}
          >
            in the path
          </text>
        </g>

        <g transform={`translate(${x} ${HIPS}) scale(${S})`} opacity={up}>
          <Adult
            color={T.ink}
            legL={step}
            legR={-step}
            armL={-step * 0.5}
            armR={step * 0.5}
            lean={walking ? 3 : 0}
            headTilt={notices * 9}
          />
        </g>
      </svg>

      <Copy>
        <Beat color={T.ink} size={88}>
          Behind an unlock is not a reminder.
        </Beat>
        <Sub at={300} color={T.bronze}>
          The highest-effect ADHD intervention ever measured was a binder.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const ItWasTheObject: React.FC = () => (
  <AbsoluteFill name="It was the object" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        Improvement was predicted by adoption of the physical object.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Not by understanding it, and not by wanting to. d = 0.96 to 1.20 across
        22 schools.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Y08PointOfPerformance: React.FC = () => (
  <AbsoluteFill name="Y08 At the point of performance" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={320} name="The room">
        <TheRoom />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="It was the object">
        <ItWasTheObject />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Y08"
          line="Tomorrow's three items go on a surface you physically cannot avoid."
          signature="Expect to rebuild the system three times a year. That is normal, not failure."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
