import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN = (frame: number, at: number, over = 20) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

const ITEMS = [
  "car rego",
  "the insurance renewal",
  "the tax thing",
  "the form with the number",
];

/** Scene one. Four envelopes arrive, sit there, and go red one by one. */
const TheStack: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="The stack" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {ITEMS.map((t, i) => {
          const arrive = smooth((frame - 16 - i * 18) / 26);
          const overdue = smooth((frame - 86 - i * 14) / 24);
          const y = 1152 + i * 128;
          return (
            <g key={t} opacity={arrive}>
              <rect
                x={140}
                y={y}
                width={800}
                height={104}
                rx={14}
                fill="#FFFDF8"
                stroke={overdue > 0.5 ? "#9660D8" : "#EBE4D4"}
                strokeWidth={overdue > 0.5 ? 6 : 4}
              />
              {/* the envelope flap */}
              <path
                d={`M 140 ${y} L 540 ${y + 52} L 940 ${y}`}
                fill="none"
                stroke="#EBE4D4"
                strokeWidth={4}
              />
              <text
                x={180}
                y={y + 66}
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={40}
                fill="#2B193D"
              >
                {t}
              </text>
              <text
                x={900}
                y={y + 66}
                textAnchor="end"
                fontFamily={grotesk}
                fontWeight={700}
                fontSize={34}
                fill="#9660D8"
                opacity={overdue}
              >
                overdue
              </text>
            </g>
          );
        })}
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 244,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#2B193D",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Everything is fine until it needs renewing.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/**
 * Scene two. The gap the whole reel turns on: difficulty is near zero and
 * startability is near zero too. Two bars, deliberately not the same bar.
 */
const NotHardUnstartable: React.FC = () => {
  const frame = useReelFrame();
  const a = smooth((frame - 26) / 40);
  const b = smooth((frame - 74) / 40);
  const X = 150;
  const W = 780;

  return (
    <AbsoluteFill name="Not hard, unstartable" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <text
          x={X}
          y={1218}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={36}
          fill="#8F829A"
          opacity={a}
        >
          how hard it is
        </text>
        <rect x={X} y={1244} width={W} height={72} rx={14} fill="#3C2854" />
        <rect x={X} y={1244} width={W * 0.08 * a} height={72} rx={14} fill="#FFF0B5" />

        <text
          x={X}
          y={1418}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={36}
          fill="#D4BCFF"
          opacity={b}
        >
          how startable it is
        </text>
        <rect x={X} y={1444} width={W} height={72} rx={14} fill="#3C2854" />
        <rect x={X} y={1444} width={W * 0.05 * b} height={72} rx={14} fill="#D4BCFF" />
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#FFFDF8",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        None of it is hard. All of it is unstartable.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 640,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#FFF0B5",
          opacity: IN(frame, 110, 26),
        }}
      >
        Those are not the same measurement, and only one of them gets you in
        trouble.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. The arithmetic of leaving it. */
const ThePenalty: React.FC = () => {
  const frame = useReelFrame();
  const grow = smooth((frame - 24) / 44);

  return (
    <AbsoluteFill name="The penalty" style={{ backgroundColor: "#D4BCFF" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <text
          x={150}
          y={1280}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={38}
          fill="#2B193D"
          opacity={smooth((frame - 16) / 24)}
        >
          the task
        </text>
        <text
          x={150}
          y={1382}
          fontFamily={slab}
          fontWeight={700}
          fontSize={92}
          fill="#2B193D"
          opacity={smooth((frame - 22) / 24)}
        >
          11 minutes
        </text>

        <text
          x={150}
          y={1520}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={38}
          fill="#4F3076"
          opacity={grow}
        >
          the late fee
        </text>
        <text
          x={150}
          y={1636}
          fontFamily={slab}
          fontWeight={700}
          fontSize={112}
          fill="#4F3076"
          opacity={grow}
        >
          every time
        </text>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#2B193D",
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        The penalty always costs more than the task.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const O03AdminCliff: React.FC = () => (
  <AbsoluteFill name="O03 The admin cliff" style={{ backgroundColor: "#FFF0B5" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={170} name="The stack">
        <TheStack />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={162} name="Not hard, unstartable">
        <NotHardUnstartable />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={124} name="The penalty">
        <ThePenalty />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="O03"
          line="You are not paying for laziness. You are paying for activation."
          signature="It is one of the most expensive parts of this."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
