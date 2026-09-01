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

/**
 * Scene one. The swap that the whole reel exists for: "a favour" struck out,
 * "a legal concept" put in its place. Nothing else on screen.
 */
const NotAFavour: React.FC = () => {
  const frame = useReelFrame();
  const strike = smooth((frame - 62) / 30);
  const out = smooth((frame - 100) / 26);

  return (
    <AbsoluteFill name="Not a favour" style={{ backgroundColor: "#191A17" }}>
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
          color: "#FBFAF7",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        In Australia this sits under disability discrimination law.
      </Interactive.Div>

      <div style={{ position: "absolute", left: 90, right: 90, top: 900 }}>
        <Interactive.Div
          name="The wrong word"
          style={{
            position: "relative",
            display: "inline-block",
            fontFamily: grotesk,
            fontWeight: 800,
            fontSize: 88,
            lineHeight: 1.0,
            letterSpacing: -3,
            color: "#898781",
            opacity: IN(frame, 44, 20) * (1 - out * 0.55),
          }}
        >
          a favour
          <div
            style={{
              position: "absolute",
              left: 0,
              top: "52%",
              height: 11,
              borderRadius: 6,
              width: `${strike * 100}%`,
              backgroundColor: "#E0A458",
            }}
          />
        </Interactive.Div>

        <Interactive.Div
          name="The right word"
          style={{
            marginTop: 26,
            maxWidth: 830,
            fontFamily: grotesk,
            fontWeight: 800,
            fontSize: 92,
            lineHeight: 1.0,
            letterSpacing: -3,
            color: "#E0A458",
            opacity: out,
            translate: interpolate(frame, [100, 132], ["0px 24px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE,
            }),
          }}
        >
          a legal concept
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};

const ADJUSTMENTS = [
  "written instructions",
  "a quieter desk",
  "deadlines in writing",
  "flexible start time",
];

/**
 * Scene two. Reasonable adjustments, listed plainly so they stop sounding like
 * something enormous you have to justify.
 */
const WhatItCovers: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="What it covers" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {ADJUSTMENTS.map((a, i) => {
          const y = 1178 + i * 116;
          const on = smooth((frame - 22 - i * 20) / 26);
          return (
            <g key={a} opacity={on}>
              <rect
                x={146}
                y={y}
                width={788}
                height={92}
                rx={46}
                fill="#FBFAF7"
                stroke="#8A5A16"
                strokeWidth={4}
              />
              <path
                d={`M ${200} ${y + 48} L ${216} ${y + 66} L ${248} ${y + 28}`}
                stroke="#B0632C"
                strokeWidth={9}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <text
                x={292}
                y={y + 60}
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={42}
                fill="#191A17"
              >
                {a}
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
          fontSize: 92,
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
        Reasonable adjustments are usually small.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 690,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#6D3F1F",
          opacity: IN(frame, 104, 26),
        }}
      >
        It applies to conditions that affect how you work. Diagnosed ones
        included.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. What documentation actually changes. */
const OnPaper: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="On paper"
      style={{
        backgroundColor: "#B0632C",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 38,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 100,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#191A17",
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        Get it documented.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 62,
          lineHeight: 1.16,
          color: "#FBFAF7",
          opacity: IN(frame, 32, 24),
          translate: interpolate(frame, [32, 64], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        The conversation changes shape once it is on paper.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const V04RightsAtWork: React.FC = () => (
  <AbsoluteFill
    name="V04 Your rights at work"
    style={{ backgroundColor: "#191A17" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={168} name="Not a favour">
        <NotAFavour />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={158} name="What it covers">
        <WhatItCovers />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={116} name="On paper">
        <OnPaper />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="V04"
          line="An adjustment is not a favour you have to earn."
          signature="Assessment is the step that puts it in writing."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
