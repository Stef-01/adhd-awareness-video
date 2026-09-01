import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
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

const X0 = 96;
const X1 = 984;
const TOP = 1180;
const BOT = 1516;

/**
 * One cycle, as a 0..1 height: level for three weeks, then a hard fall through
 * the last one and a snap back at the bleed. `shift` slides the fall earlier,
 * which is how the two curves in scene two are shown tracking each other.
 */
const cycle = (t: number, shift = 0, depth = 0.86) => {
  const u = (t + shift) % 1;
  if (u < 0.68) return 1;
  if (u < 0.92) return 1 - smooth((u - 0.68) / 0.24) * depth;
  return 1 - depth + smooth((u - 0.92) / 0.08) * depth;
};

/** Polyline points for `cycles` months, drawn left to right up to `progress`. */
const line = (progress: number, cycles: number, shift = 0, depth = 0.86) => {
  const n = 260;
  const last = Math.max(1, Math.floor(n * Math.max(0, Math.min(1, progress))));
  const pts: string[] = [];
  for (let i = 0; i <= last; i++) {
    const t = i / n;
    const x = X0 + t * (X1 - X0);
    const y = BOT - cycle(t * cycles, shift, depth) * (BOT - TOP);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
};

/** Scene one. Three months of the same shape, so the dip reads as a pattern. */
const TheDip: React.FC = () => {
  const frame = useReelFrame();
  const draw = smooth((frame - 24) / 96);

  return (
    <AbsoluteFill name="The dip" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <line
          x1={X0}
          y1={BOT}
          x2={X1}
          y2={BOT}
          stroke="#8A5A16"
          strokeWidth={5}
          opacity={0.5}
        />

        {/* The last week of each month, shaded, so the eye has somewhere to go */}
        {[0, 1, 2].map((m) => {
          const w = (X1 - X0) / 3;
          const x = X0 + m * w + w * 0.74;
          return (
            <rect
              key={m}
              x={x}
              y={TOP - 44}
              width={w * 0.26}
              height={BOT - TOP + 44}
              fill="#B0632C"
              opacity={0.16 * smooth((frame - 60 - m * 16) / 26)}
            />
          );
        })}

        <polyline
          points={line(draw, 3)}
          fill="none"
          stroke="#191A17"
          strokeWidth={11}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {[0, 1, 2].map((m) => (
          <text
            key={m}
            x={X0 + ((X1 - X0) / 3) * (m + 0.5)}
            y={BOT + 62}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={34}
            fill="#6D3F1F"
            opacity={smooth((frame - 40 - m * 20) / 24)}
          >
            {["month one", "month two", "month three"][m]}
          </text>
        ))}
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 236,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 94,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#191A17",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Worse the week before your period.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 640,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.2,
          color: "#B0632C",
          opacity: IN(frame, 96, 26),
        }}
      >
        You are not imagining it.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/**
 * Scene two. The mechanism. Two curves fall together — that co-movement is the
 * whole point, so they are drawn at the same time rather than in sequence.
 */
const TheMechanism: React.FC = () => {
  const frame = useReelFrame();
  const draw = smooth((frame - 30) / 90);

  return (
    <AbsoluteFill name="The mechanism" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <line
          x1={X0}
          y1={BOT}
          x2={X1}
          y2={BOT}
          stroke="#898781"
          strokeWidth={5}
        />

        {/* Oestrogen, and dopamine a beat behind it */}
        <polyline
          points={line(draw, 1.6)}
          fill="none"
          stroke="#E9D6B4"
          strokeWidth={11}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points={line(draw, 1.6, 0.11, 0.7)}
          fill="none"
          stroke="#E0A458"
          strokeWidth={11}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="20 16"
        />

        <text
          x={X1}
          y={TOP - 96}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={38}
          fill="#E9D6B4"
          opacity={smooth((frame - 84) / 26)}
        >
          oestrogen
        </text>
        <text
          x={X1}
          y={TOP - 46}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={38}
          fill="#E0A458"
          opacity={smooth((frame - 98) / 26)}
        >
          dopamine
        </text>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 240,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#FBFAF7",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Oestrogen falls. Dopamine goes with it.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 700,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#E9D6B4",
          opacity: IN(frame, 104, 26),
          translate: interpolate(frame, [104, 138], ["0px 22px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        The strategies that worked all month stop touching the sides.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/**
 * Scene three. The Tier 2 move from the slate: state the reports with
 * conviction, name the gap, and put the blame where it belongs.
 */
const TheGap: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="The gap"
      style={{
        backgroundColor: "#B0632C",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 40,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 98,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#191A17",
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        Women have reported this for decades.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.26,
          color: "#FBFAF7",
          opacity: IN(frame, 34, 24),
          translate: interpolate(frame, [34, 68], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        It is barely studied. That is a funding problem, not a you problem.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const D03LutealWeek: React.FC = () => (
  <AbsoluteFill
    name="D03 The week before your period"
    style={{ backgroundColor: "#E9D6B4" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={168} name="The dip">
        <TheDip />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={186} name="The mechanism">
        <TheMechanism />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={122} name="The gap">
        <TheGap />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={196} name="End card">
        <ReelEnd
          code="D03"
          line="Bring the pattern to your assessment."
          signature="Track it for three months. It is the strongest thing you can walk in with."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
