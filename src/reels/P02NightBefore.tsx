import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * P02 — only the night before.
 *
 * Device: single-shot. One continuous pan across a twelve-week term planner.
 * Eleven weeks of empty boxes go past, slowly, and it is genuinely boring —
 * the boredom is load-bearing, because the last box only lands if you have sat
 * through the eleven that did not.
 *
 * The pan is close to linear on purpose. Easing it would make the empty weeks
 * feel like build-up, and they are not build-up; they are nothing happening.
 */

const WEEKS = 12;
const BOX = { w: 300, h: 520, y: 1160 };
const PITCH = 340;
const LEFT = 90;

/** Where the pan starts and where it stops, with the last box centred. */
const PAN_TO = LEFT + (WEEKS - 1) * PITCH - 390;

/** Deterministic scribble, so the crammed week is stable across renders. */
const jitter = (i: number) => {
  const h = Math.sin(i * 17.13) * 8123.7;
  return h - Math.floor(h);
};

const CrammedWeek: React.FC<{ x: number }> = ({ x }) => (
  <g>
    {Array.from({ length: 28 }, (_, i) => {
      // The last few run past the box edge and into the margin.
      const over = i > 20;
      const w = 60 + jitter(i) * (over ? 230 : 210);
      return (
        <rect
          key={i}
          x={x + 18 + jitter(i + 40) * (over ? 150 : 40)}
          y={BOX.y + 20 + i * 17}
          width={w}
          height={9}
          rx={4}
          fill={over ? T.ember : T.deep}
        />
      );
    })}
  </g>
);

const ThePlanner: React.FC = () => {
  const frame = useReelFrame();

  const pan = interpolate(frame, [30, 400], [0, PAN_TO], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.35, 0, 0.65, 1),
  });

  return (
    <AbsoluteFill name="The planner" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g transform={`translate(${-pan} 0)`} opacity={smooth((frame - 12) / 26)}>
          {Array.from({ length: WEEKS }, (_, i) => {
            const x = LEFT + i * PITCH;
            return (
              <g key={i}>
                <text
                  x={x}
                  y={BOX.y - 26}
                  fontFamily={grotesk}
                  fontWeight={700}
                  fontSize={30}
                  fill={T.deep}
                >
                  {`WEEK ${i + 1}`}
                </text>
                <rect
                  x={x}
                  y={BOX.y}
                  width={BOX.w}
                  height={BOX.h}
                  rx={12}
                  fill={T.soft}
                  stroke={T.bronze}
                  strokeWidth={3}
                />
                {i === WEEKS - 1 && <CrammedWeek x={x} />}
              </g>
            );
          })}
        </g>

        <Mug x={100} y={1866} color={T.deep} scale={0.6} />
      </svg>

      <Copy>
        <Beat color={T.ink}>You never once studied more than a day ahead.</Beat>
        <Sub at={340} color={T.deep}>
          Urgency was the only thing that switched the engine on.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const BiggerThanOneNight: React.FC = () => (
  <AbsoluteFill name="Bigger than one night" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink} size={84}>
        It worked, right up until the workload got bigger than one night could
        hold.
      </Beat>
      <Sub at={52} color={T.paper} size={56}>
        Not because you did not care.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const P02NightBefore: React.FC = () => (
  <AbsoluteFill name="P02 Only the night before" style={{ backgroundColor: T.tint }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={306} name="The planner">
        <ThePlanner />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={142} name="Bigger than one night">
        <BiggerThanOneNight />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="P02"
          line="Eleven empty boxes and one that would not fit."
          signature="That is a mechanism, not a study-skills problem."
          send="Send this to the parent who says she should start earlier."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
