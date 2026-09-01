import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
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

const BX = 260;
const BY = 1140;
const BW = 560;
const BH = 560;

const BUILD_AT = 26;
const BUILD_OVER = 110;
const STRIP_AT = 196;

/**
 * I05 — scaffolding sold as a cure.
 *
 * The brief's animation: scaffolding assembles pole by pole until the building
 * is encased and looks finished, then it comes off in one pass — and the
 * building underneath is identical to the first frame. Twenty seconds of
 * impressive activity and nothing built.
 */
const TheScaffold: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - BUILD_AT) / BUILD_OVER);
  const strip = smooth((frame - STRIP_AT) / 26);
  const on = Math.max(0, up - strip);

  const uprights = 6;
  const lifts = 5;

  return (
    <AbsoluteFill name="The scaffold" style={{ backgroundColor: T.ember }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The building. It does not change in any frame of this reel. */}
        <rect x={BX} y={BY} width={BW} height={BH} rx={6} fill={T.ink} />
        {Array.from({ length: 12 }, (_, i) => (
          <rect
            key={i}
            x={BX + 52 + (i % 3) * 168}
            y={BY + 60 + Math.floor(i / 3) * 130}
            width={100}
            height={78}
            rx={5}
            fill={T.deep}
          />
        ))}
        <line
          x1={140}
          y1={BY + BH}
          x2={940}
          y2={BY + BH}
          stroke={T.ink}
          strokeWidth={8}
        />

        {/* The scaffolding. Everything that moves. */}
        {Array.from({ length: uprights }, (_, i) => {
          const t = Math.max(0, Math.min(1, on * uprights - i));
          const x = BX - 34 + i * ((BW + 68) / (uprights - 1));
          return (
            <rect
              key={`u${i}`}
              x={x - 6}
              y={BY + BH - (BH + 70) * t}
              width={12}
              height={(BH + 70) * t}
              fill={T.soft}
            />
          );
        })}
        {Array.from({ length: lifts }, (_, i) => {
          const t = Math.max(0, Math.min(1, on * lifts - i * 0.8));
          const y = BY - 60 + i * ((BH + 70) / (lifts - 1));
          return (
            <rect
              key={`l${i}`}
              x={BX - 40}
              y={y - 5}
              width={(BW + 80) * t}
              height={10}
              fill={T.soft}
            />
          );
        })}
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
          color: T.ink,
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        The wellness industry sells you scaffolding and calls it a cure.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 700,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 54,
          lineHeight: 1.16,
          color: T.paper,
          opacity: IN(frame, STRIP_AT + 24, 24),
        }}
      >
        Take it off. The building has not changed.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const SOLD = ["an app", "a journal", "cold water", "a supplement", "a course"];

/** What it is and is not — stated fairly, because some of it does help. */
const SomeOfItHelps: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Some of it helps" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {SOLD.map((item, i) => (
          <g key={item} opacity={smooth((frame - 18 - i * 16) / 22)}>
            <rect
              x={140}
              y={1120 + i * 108}
              width={800}
              height={84}
              rx={42}
              fill={T.paper}
              stroke={T.bronze}
              strokeWidth={3}
            />
            <text
              x={186}
              y={1174 + i * 108}
              fontFamily={grotesk}
              fontWeight={600}
              fontSize={42}
              fill={T.ink}
            >
              {item}
            </text>
            <text
              x={894}
              y={1174 + i * 108}
              textAnchor="end"
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={34}
              fill={T.bronze}
              opacity={smooth((frame - 108 - i * 10) / 22)}
            >
              not an assessment
            </text>
          </g>
        ))}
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
          color: T.ink,
          opacity: IN(frame, 0, 18),
        }}
      >
        Some of it genuinely helps.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 620,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 48,
          lineHeight: 1.26,
          color: T.deep,
          opacity: IN(frame, 120, 26),
        }}
      >
        And none of it has any reason to tell you what it is not.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const I05Scaffolding: React.FC = () => (
  <AbsoluteFill name="I05 Scaffolding sold as a cure" style={{ backgroundColor: T.ember }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={232} name="The scaffold">
        <TheScaffold />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={164} name="Some of it helps">
        <SomeOfItHelps />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="I05"
          line="Scaffolding is useful. It is not the building."
          signature="Comment what you have spent money on. The totals are going to be grim."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
