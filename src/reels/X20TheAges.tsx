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

// Every age belongs to someone in Series X who told their own story publicly.
const AGES = [9, 13, 26, 28, 40, 42, 56, 61];
const COLS = 4;
const GX = 250;
const GY = 900;
const CW = 220;
const CH = 300;

/**
 * X20 — the series closer.
 *
 * The brief: numbers only. No names, no faces, no illustration at any point.
 * Each age lands and *stays*, accumulating rather than replacing, so by the end
 * all eight are on screen at once. Then the gap between the first and the last
 * draws itself and sums.
 */
const Ages: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="The ages" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {AGES.map((age, i) => {
          const at = 18 + i * 26;
          const on = smooth((frame - at) / 16);
          const c = i % COLS;
          const r = Math.floor(i / COLS);
          const first = i === 0;
          const last = i === AGES.length - 1;
          return (
            <text
              key={age}
              x={GX + c * CW}
              y={GY + r * CH}
              textAnchor="middle"
              fontFamily={slab}
              fontWeight={700}
              fontSize={150}
              fill={first || last ? T.band : T.tint}
              opacity={on}
              // A small settle as each lands, then nothing. They do not leave.
              transform={`translate(0 ${(1 - on) * 26})`}
            >
              {age}
            </text>
          );
        })}

        {/* The gap between the youngest and the oldest, drawn as one line. */}
        {(() => {
          const draw = smooth((frame - 236) / 40);
          const BY = GY + CH + 150;
          return (
            <>
              {/* A bracket under the whole grid rather than a line across it. */}
              <path
                d={`M ${GX} ${BY - 34} L ${GX} ${BY} L ${GX + (COLS - 1) * CW * draw} ${BY} L ${GX + (COLS - 1) * CW * draw} ${BY - 34}`}
                fill="none"
                stroke={T.band}
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x={540}
                y={BY + 150}
                textAnchor="middle"
                fontFamily={slab}
                fontWeight={700}
                fontSize={128}
                fill={T.paper}
                opacity={smooth((frame - 286) / 24)}
              >
                52
              </text>
              <text
                x={540}
                y={BY + 212}
                textAnchor="middle"
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={38}
                fill={T.grey}
                opacity={smooth((frame - 302) / 24)}
              >
                years between the first and the last
              </text>
            </>
          );
        })()}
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
          fontSize: 90,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.paper,
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Every one of these is someone, and the age they found out.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** The only thing all of them have in common. */
const OneThing: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="One thing"
      style={{
        backgroundColor: T.blueDeep,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 36,
      }}
    >
      <Interactive.Div
        name="Setup"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.18,
          color: T.tint,
          opacity: IN(frame, 0, 18),
        }}
      >
        Different decades. Different countries. Different lives.
      </Interactive.Div>

      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: T.paper,
          opacity: IN(frame, 26, 20),
          scale: interpolate(frame, [26, 60], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        One thing in common. Nobody was checking.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const X20TheAges: React.FC = () => (
  <AbsoluteFill name="X20 The ages" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={352} name="The ages">
        <Ages />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={124} name="One thing">
        <OneThing />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="X20"
          line="Comment the age you found out."
          signature="Or the age you are now, still wondering."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
