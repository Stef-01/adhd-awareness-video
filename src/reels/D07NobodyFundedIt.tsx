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
 * Scene one. Two bars. The point is the ratio, so they are drawn to the same
 * baseline and the small one is left deliberately, awkwardly small.
 */
const TheShelf: React.FC = () => {
  const frame = useReelFrame();
  const BOT = 1620;
  const bars = [
    { label: "ADHD in boys", h: 470, color: "#FFF0B5", at: 26 },
    { label: "ADHD and hormones", h: 34, color: "#D4BCFF", at: 62 },
  ];

  return (
    <AbsoluteFill name="The shelf" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <line x1={96} y1={BOT} x2={984} y2={BOT} stroke="#8F829A" strokeWidth={5} />

        {bars.map((b, i) => {
          const g = smooth((frame - b.at) / 40);
          const x = 176 + i * 452;
          return (
            <g key={b.label}>
              <rect
                x={x}
                y={BOT - b.h * g}
                width={296}
                height={b.h * g}
                rx={12}
                fill={b.color}
              />
              <text
                x={x + 148}
                y={BOT + 60}
                textAnchor="middle"
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={34}
                fill="#8F829A"
                opacity={g}
              >
                {b.label}
              </text>
            </g>
          );
        })}

        <text
          x={776}
          y={BOT - 74}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={38}
          fill="#D4BCFF"
          opacity={smooth((frame - 104) / 26)}
        >
          almost nothing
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
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#FFFDF8",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Ask why there is no research on ADHD and hormones.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/**
 * Scene two. Decade columns of trial participants. The women's row stays empty
 * for most of the run and only starts filling at the right-hand end — the shape
 * of the exclusion is the argument, so nothing else moves.
 */
const TheExclusion: React.FC = () => {
  const frame = useReelFrame();
  const decades = ["50s", "60s", "70s", "80s", "90s", "00s", "10s"];
  // Women's participation stays near zero until the last three columns.
  const womenPerDecade = [0, 0, 0, 1, 3, 5, 6];

  return (
    <AbsoluteFill name="The exclusion" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {decades.map((d, c) => {
          const x = 148 + c * 130;
          return (
            <g key={d}>
              {[0, 1, 2, 3, 4, 5].map((r) => (
                <circle
                  key={`m${r}`}
                  cx={x}
                  cy={1190 + r * 54}
                  r={17}
                  fill="#2B193D"
                  opacity={smooth((frame - 16 - c * 9 - r * 3) / 22)}
                />
              ))}
              {[0, 1, 2, 3, 4, 5].map((r) => {
                const filled = r < womenPerDecade[c];
                return (
                  <circle
                    key={`w${r}`}
                    cx={x + 46}
                    cy={1190 + r * 54}
                    r={17}
                    fill={filled ? "#9660D8" : "none"}
                    stroke="#9660D8"
                    strokeWidth={4}
                    opacity={
                      (filled ? 1 : 0.34) *
                      smooth((frame - 58 - c * 9 - r * 3) / 22)
                    }
                  />
                );
              })}
              <text
                x={x + 23}
                y={1560}
                textAnchor="middle"
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={32}
                fill="#4F3076"
                opacity={smooth((frame - 26 - c * 9) / 22)}
              >
                {d}
              </text>
            </g>
          );
        })}

        <text
          x={148}
          y={1112}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={34}
          fill="#2B193D"
          opacity={smooth((frame - 30) / 24)}
        >
          men
        </text>
        <text
          x={330}
          y={1112}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={34}
          fill="#9660D8"
          opacity={smooth((frame - 70) / 24)}
        >
          women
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
          fontSize: 92,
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
        Women were left out of drug trials for most of the last century.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 780,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#4F3076",
          opacity: IN(frame, 118, 26),
        }}
      >
        And ADHD research was built on boys.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/**
 * Scene three. The swap. One sentence is struck out and the honest one takes
 * its place in the same spot — the whole reel turns on this single exchange,
 * so nothing else is on screen while it happens.
 */
const TheSwap: React.FC = () => {
  const frame = useReelFrame();
  const strike = smooth((frame - 44) / 32);
  const out = smooth((frame - 84) / 26);

  return (
    <AbsoluteFill name="The swap" style={{ backgroundColor: "#D4BCFF" }}>
      <div
        style={{
          position: "absolute",
          left: 90,
          right: 90,
          top: 700,
        }}
      >
        <Interactive.Div
          name="The excuse"
          style={{
            position: "relative",
            display: "inline-block",
            fontFamily: grotesk,
            fontWeight: 800,
            fontSize: 96,
            lineHeight: 1.0,
            letterSpacing: -4,
            color: "#2B193D",
            opacity: IN(frame, 0, 18) * (1 - out),
          }}
        >
          &ldquo;There is no evidence.&rdquo;
          <div
            style={{
              position: "absolute",
              left: 0,
              top: "50%",
              height: 12,
              borderRadius: 6,
              width: `${strike * 100}%`,
              backgroundColor: "#2B193D",
            }}
          />
        </Interactive.Div>

        <Interactive.Div
          name="The truth"
          style={{
            marginTop: 34,
            maxWidth: 820,
            fontFamily: grotesk,
            fontWeight: 800,
            fontSize: 100,
            lineHeight: 0.99,
            letterSpacing: -4,
            color: "#4F3076",
            opacity: out,
            translate: interpolate(frame, [84, 116], ["0px 26px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE,
            }),
          }}
        >
          Nobody funded the question.
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};

export const D07NobodyFundedIt: React.FC = () => (
  <AbsoluteFill
    name="D07 Why nobody has studied this"
    style={{ backgroundColor: "#2B193D" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={180} name="The shelf">
        <TheShelf />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={210} name="The exclusion">
        <TheExclusion />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="The swap">
        <TheSwap />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="D07"
          line="Absence of research is not absence of the thing."
          signature="Say it to anyone who tells you the evidence is not there."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
