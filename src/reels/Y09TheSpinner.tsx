import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN = (frame: number, at: number, over = 20) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

const SWEEP_AT = 190;

/** A three-lobed spinner, centred on its own bearing. */
const Spinner: React.FC<{ spin: number; ink: string }> = ({ spin, ink }) => (
  <g transform={`rotate(${spin})`}>
    {[0, 120, 240].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <circle cx={0} cy={-126} r={72} fill={ink} />
        <circle cx={0} cy={-126} r={30} fill={T.stone} />
      </g>
    ))}
    <circle r={62} fill={ink} />
    <circle r={30} fill={T.stone} />
  </g>
);

/**
 * Y09 — the spinner is the villain.
 *
 * The brief's animation: the spinner slows and stops, and as it does a counter
 * beside it climbs. Then a hand sweeps it out of frame and the counter halves.
 * The counter going the wrong way while the spinner is still going is the
 * surprise.
 */
const TheSpinner: React.FC = () => {
  const frame = useReelFrame();
  // It never actually stops before the sweep — the point is that it is working
  // exactly as intended while the number gets worse.
  const spin = frame * 7.5;
  const violations = Math.min(18, Math.floor(smooth((frame - 40) / 120) * 18));
  const swept = smooth((frame - SWEEP_AT) / 16);
  const after = Math.round(18 - swept * 10);

  return (
    <AbsoluteFill name="The spinner" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g
          transform={`translate(${380 + swept * 900} 1330)`}
          opacity={IN(frame, 6, 20) * (1 - smooth((swept - 0.7) / 0.3))}
        >
          <Spinner spin={spin} ink={T.ink} />
        </g>

        {/* The number that goes the wrong way. */}
        <text
          x={860}
          y={1300}
          textAnchor="end"
          fontFamily={slab}
          fontWeight={700}
          fontSize={168}
          fill={swept > 0.5 ? T.bronze : T.ember}
          opacity={IN(frame, 34, 20)}
        >
          {swept > 0.4 ? after : violations}
        </text>
        <text
          x={860}
          y={1364}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={32}
          fill={T.muted}
          opacity={IN(frame, 44, 20)}
        >
          attention violations
        </text>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 100,
          lineHeight: 1.0,
          letterSpacing: -4,
          color: T.ink,
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Fidget toys make it worse.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 660,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.16,
          color: T.ember,
          opacity: IN(frame, SWEEP_AT + 18, 24),
        }}
      >
        More than double their own baseline.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** The reversal: movement helps this group and hurts the other one. */
const TheReversal: React.FC = () => {
  const frame = useReelFrame();
  const grow = smooth((frame - 30) / 44);
  const MID = 1360;
  return (
    <AbsoluteFill name="The reversal" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <line x1={110} y1={MID} x2={970} y2={MID} stroke={T.grey} strokeWidth={5} />
        {/* Same intervention. Opposite directions. */}
        {[
          { x: 250, up: true, label: "with ADHD", c: T.band },
          { x: 760, up: false, label: "without", c: T.grey },
        ].map((b) => {
          const h = 190 * grow;
          return (
            <g key={b.label}>
              <rect
                x={b.x - 110}
                y={b.up ? MID - h : MID}
                width={220}
                height={h}
                rx={10}
                fill={b.c}
              />
              <text
                x={b.x}
                y={b.up ? MID + 58 : MID - 26}
                textAnchor="middle"
                fontFamily={grotesk}
                fontWeight={700}
                fontSize={36}
                fill={T.tint}
                opacity={grow}
              >
                {b.label}
              </text>
            </g>
          );
        })}
        <text
          x={540}
          y={1740}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={34}
          fill={T.grey}
          opacity={smooth((frame - 86) / 26)}
        >
          effect of more movement on working memory
        </text>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.paper,
          opacity: IN(frame, 0, 18),
        }}
      >
        Actual movement does the opposite.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 640,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 50,
          lineHeight: 1.26,
          color: T.tint,
          opacity: IN(frame, 100, 26),
        }}
      >
        The same thing that helps one group makes the other slightly worse.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** The instruction, which is easy and free. */
const WholeBody: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Whole body"
      style={{
        backgroundColor: T.ember,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 34,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: T.ink,
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        Whole body. Nothing in your hands.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.18,
          color: T.paper,
          opacity: IN(frame, 30, 22),
        }}
      >
        Take the call walking. Read it standing at the bench.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const Y09TheSpinner: React.FC = () => (
  <AbsoluteFill name="Y09 Movement helps, the spinner doesn't" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={224} name="The spinner">
        <TheSpinner />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={152} name="The reversal">
        <TheReversal />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={118} name="Whole body">
        <WholeBody />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="Y09"
          line="Suppressing the movement is not free."
          signature="If a school is confiscating spinners, they may be right for the wrong reason."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
