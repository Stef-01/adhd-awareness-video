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

// The actual tally from the December 2024 government response: one supported,
// nine in principle, five noted, none rejected.
const VERDICTS = [
  "in principle", "in principle", "in principle", "in principle",
  "SUPPORTED",
  "in principle", "in principle", "noted", "noted", "in principle",
  "noted", "in principle", "noted", "noted", "in principle",
];
const SUPPORTED = 4; // recommendation 5, zero-indexed

const STAMP_AT = 26;
const STAMP_STEP = 8;
const DIM_AT = 172;
const SECOND_AT = 218;

/**
 * Z02 — fifteen recommendations, one verdict each.
 *
 * The brief's animation: fifteen stamps land in sequence, fourteen grey and one
 * amber. Then the greys desaturate to almost nothing, the amber row stays lit,
 * and a second stamp lands on top of it — state responsibility. The one thing
 * that survived, immediately qualified.
 */
const Fifteen: React.FC = () => {
  const frame = useReelFrame();
  const dim = smooth((frame - DIM_AT) / 30);
  const second = smooth((frame - SECOND_AT) / 14);

  return (
    <AbsoluteFill name="Fifteen" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {VERDICTS.map((v, i) => {
          const at = STAMP_AT + i * STAMP_STEP;
          const land = smooth((frame - at) / 9);
          const win = i === SUPPORTED;
          const y = 1030 + i * 56;
          // Everything that is not the survivor fades back once the tally lands.
          const alive = win ? 1 : 1 - dim * 0.82;
          return (
            <g key={i} opacity={land * alive}>
              <text
                x={140}
                y={y}
                fontFamily={grotesk}
                fontWeight={700}
                fontSize={34}
                fill={T.muted}
              >
                {i + 1}
              </text>
              <line
                x1={192}
                y1={y - 11}
                x2={640}
                y2={y - 11}
                stroke={T.sLine}
                strokeWidth={3}
              />
              {/* The stamp: rotated, overshooting slightly as it lands. */}
              <g
                transform={`translate(820 ${y - 12}) rotate(${-7 + (1 - land) * 10}) scale(${1 + (1 - land) * 0.22})`}
              >
                <rect
                  x={-152}
                  y={-26}
                  width={304}
                  height={52}
                  rx={7}
                  fill="none"
                  stroke={win ? T.ember : T.muted}
                  strokeWidth={win ? 6 : 3}
                />
                <text
                  x={0}
                  y={12}
                  textAnchor="middle"
                  fontFamily={grotesk}
                  fontWeight={win ? 800 : 600}
                  fontSize={win ? 30 : 26}
                  letterSpacing={win ? 2 : 0}
                  fill={win ? T.ember : T.muted}
                >
                  {v}
                </text>
              </g>
            </g>
          );
        })}

        {/* The qualification, landing on top of the only survivor. */}
        <g
          transform={`translate(820 ${1030 + SUPPORTED * 56 + 34}) rotate(${-4 + (1 - second) * 8}) scale(${1 + (1 - second) * 0.2})`}
          opacity={second}
        >
          <rect x={-176} y={-24} width={352} height={48} rx={7} fill={T.ember} />
          <text
            x={0}
            y={11}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={26}
            letterSpacing={1}
            fill={T.paper}
          >
            a matter for the states
          </text>
        </g>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 244,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 88,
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
        A Senate inquiry made fifteen recommendations.
      </Interactive.Div>

      <Interactive.Div
        name="Turn"
        style={{
          position: "absolute",
          left: 90,
          top: 600,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 74,
          lineHeight: 1.06,
          letterSpacing: -2,
          color: T.ember,
          opacity: IN(frame, 178, 24),
        }}
      >
        The government fully supported one.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 780,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 44,
          lineHeight: 1.24,
          color: T.deep,
          opacity: IN(frame, 236, 24),
        }}
      >
        And it was the one the Commonwealth cannot implement itself.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** The irony, which is the reason the reel exists. */
const TheIrony: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="The irony"
      style={{
        backgroundColor: T.ink,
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
        name="Setup"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.18,
          color: T.grey,
          opacity: IN(frame, 0, 18),
        }}
      >
        Recommendation 5: harmonise prescribing rules across the states.
      </Interactive.Div>

      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.paper,
          opacity: IN(frame, 28, 20),
          scale: interpolate(frame, [28, 62], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        The states then went ahead separately.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 54,
          lineHeight: 1.18,
          color: T.band,
          opacity: IN(frame, 58, 22),
        }}
      >
        Which is exactly what that recommendation existed to prevent.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** The count, stated once, plainly. */
const Tally: React.FC = () => {
  const frame = useReelFrame();
  const rows: [string, string][] = [
    ["supported", "1"],
    ["supported in principle", "9"],
    ["noted", "5"],
    ["rejected", "0"],
  ];
  return (
    <AbsoluteFill name="Tally" style={{ backgroundColor: T.sInk }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {rows.map(([label, n], i) => (
          <g key={label} opacity={smooth((frame - 16 - i * 22) / 24)}>
            <text
              x={130}
              y={1180 + i * 150}
              fontFamily={grotesk}
              fontWeight={600}
              fontSize={48}
              fill={i === 0 ? T.band : T.grey}
            >
              {label}
            </text>
            <text
              x={950}
              y={1180 + i * 150}
              textAnchor="end"
              fontFamily={slab}
              fontWeight={700}
              fontSize={104}
              fill={i === 0 ? T.paper : T.grey}
            >
              {n}
            </text>
          </g>
        ))}
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 260,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 84,
          lineHeight: 1.02,
          letterSpacing: -3,
          color: T.paper,
          opacity: IN(frame, 0, 18),
        }}
      >
        Thirteen months later, the response.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const Z02OneOfFifteen: React.FC = () => (
  <AbsoluteFill name="Z02 One out of fifteen" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={222} name="Fifteen">
        <Fifteen />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={128} name="Tally">
        <Tally />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={136} name="The irony">
        <TheIrony />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="Z02"
          line="Nobody is coming to fix this quickly."
          signature="Which is the entire reason a vetted list has to exist."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
