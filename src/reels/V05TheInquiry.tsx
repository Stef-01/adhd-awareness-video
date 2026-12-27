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

/**
 * Scene one. The report itself, named the way the Adult film already cites it,
 * so the two pieces agree if anyone checks.
 */
const TheReport: React.FC = () => {
  const frame = useReelFrame();
  const lift = smooth((frame - 16) / 40);

  return (
    <AbsoluteFill name="The report" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g transform={`translate(0 ${(1 - lift) * 60}) rotate(${-2.5 * lift} 540 1420)`}>
          <rect
            x={252}
            y={1120}
            width={576}
            height={614}
            rx={16}
            fill="#FFFDF8"
            stroke="#7137B4"
            strokeWidth={5}
            opacity={lift}
          />
          <rect x={252} y={1120} width={576} height={20} rx={10} fill="#9660D8" opacity={lift} />
          <text
            x={540}
            y={1300}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={40}
            fill="#2B193D"
            opacity={smooth((frame - 40) / 26)}
          >
            Senate inquiry
          </text>
          <text
            x={540}
            y={1352}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={32}
            fill="#7137B4"
            opacity={smooth((frame - 52) / 26)}
          >
            into ADHD assessment and support
          </text>
          <text
            x={540}
            y={1520}
            textAnchor="middle"
            fontFamily={slab}
            fontWeight={700}
            fontSize={128}
            fill="#2B193D"
            opacity={smooth((frame - 64) / 26)}
          >
            2023
          </text>
          <text
            x={540}
            y={1650}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={26}
            fill="#7137B4"
            opacity={smooth((frame - 86) / 26)}
          >
            Community Affairs References Committee
          </text>
        </g>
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
          color: "#2B193D",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        In 2023 the Senate looked into ADHD in Australia.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const FINDINGS = ["hard to access", "expensive", "inconsistent"];

/** Scene two. What it found, in its own three words. */
const WhatItFound: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="What it found" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {FINDINGS.map((f, i) => {
          const y = 1180 + i * 148;
          const on = smooth((frame - 24 - i * 26) / 28);
          return (
            <g key={f} opacity={on}>
              <rect x={150} y={y} width={16} height={104} rx={8} fill="#D4BCFF" />
              <text
                x={210}
                y={y + 76}
                fontFamily={grotesk}
                fontWeight={800}
                fontSize={72}
                letterSpacing={-2}
                fill="#FFFDF8"
              >
                {f}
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
          top: 250,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 94,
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
        It found assessment was three things.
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
          color: "#D4BCFF",
          opacity: IN(frame, 120, 26),
        }}
      >
        And it recommended better training for clinicians.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. Why a list exists in the meantime. */
const NotThisYear: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Not this year"
      style={{
        backgroundColor: "#D4BCFF",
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
          color: "#2B193D",
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        None of that gets fixed this year.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 62,
          lineHeight: 1.16,
          color: "#4F3076",
          opacity: IN(frame, 32, 24),
          translate: interpolate(frame, [32, 64], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        So we built the list in the meantime.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const V05TheInquiry: React.FC = () => (
  <AbsoluteFill
    name="V05 What the inquiry found"
    style={{ backgroundColor: "#FFF0B5" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={158} name="The report">
        <TheReport />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={162} name="What it found">
        <WhatItFound />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={116} name="Not this year">
        <NotThisYear />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="V05"
          line="A parliament already said this system is not working."
          signature="You are not being difficult. You are being accurate."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
