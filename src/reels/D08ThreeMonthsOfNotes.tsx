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

const WEEKS = 12;
const DAYS = 7;
const GX = 132;
const GY = 1132;
const CW = 69;
const CH = 58;

/** Deterministic jitter, so the scatter is stable across renders. */
const wob = (i: number, salt: number) => {
  const h = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return (h - Math.floor(h)) * 2 - 1;
};

/**
 * The bad days. In truth they cluster in the last week of each four-week block
 * — that is the pattern the reel is about — but they only look like that once
 * they are lined up.
 */
const BAD: number[] = [];
for (let w = 0; w < WEEKS; w++) {
  for (let d = 0; d < DAYS; d++) {
    const inLastWeek = w % 4 === 3;
    const keep = inLastWeek ? d !== 2 : d === 1 || d === 5;
    if (keep) BAD.push(w * DAYS + d);
  }
}

/** Scene one. The quiz you already took, and what it was actually worth. */
const TheQuiz: React.FC = () => {
  const frame = useReelFrame();
  const tip = smooth((frame - 152) / 46);

  return (
    <AbsoluteFill name="The quiz" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g
          transform={`translate(${tip * 190} ${1330 + tip * 190}) rotate(${tip * 13} 540 0)`}
          opacity={1 - smooth((tip - 0.5) / 0.5)}
        >
          <rect
            x={180}
            y={-220}
            width={720}
            height={440}
            rx={28}
            fill="#FFFDF8"
            opacity={smooth((frame - 8) / 24)}
          />
          <text
            x={540}
            y={-120}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={38}
            fill="#7137B4"
            opacity={smooth((frame - 20) / 24)}
          >
            your score
          </text>
          <text
            x={540}
            y={16}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={150}
            letterSpacing={-6}
            fill="#2B193D"
            opacity={smooth((frame - 30) / 24)}
          >
            41 / 54
          </text>
          <text
            x={540}
            y={120}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={38}
            fill="#4F3076"
            opacity={smooth((frame - 44) / 24)}
          >
            &ldquo;high likelihood&rdquo;
          </text>
        </g>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 246,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 94,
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
        Three months of notes beats any online quiz.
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
          color: "#4F3076",
          opacity: IN(frame, 118, 26),
        }}
      >
        A number tells a clinician almost nothing.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene two. Twelve weeks of marks, landing where they actually landed. */
const TheNotes: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="The notes" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The empty grid it all lands on */}
        {Array.from({ length: WEEKS * DAYS }, (_, i) => (
          <circle
            key={`g${i}`}
            cx={GX + Math.floor(i / DAYS) * CW}
            cy={GY + (i % DAYS) * CH}
            r={5}
            fill="#47325C"
            opacity={smooth((frame - 6) / 22)}
          />
        ))}

        {BAD.map((cell, i) => {
          const week = Math.floor(cell / DAYS);
          const day = cell % DAYS;
          const x = GX + week * CW + wob(i, 1) * 22;
          const y = GY + day * CH + wob(i, 2) * 18;
          return (
            <circle
              key={cell}
              cx={x}
              cy={y}
              r={17}
              fill="#D4BCFF"
              opacity={smooth((frame - 26 - i * 2.4) / 20)}
            />
          );
        })}

        <text
          x={GX - 6}
          y={GY + DAYS * CH + 62}
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={32}
          fill="#8F829A"
          opacity={smooth((frame - 40) / 24)}
        >
          week one
        </text>
        <text
          x={GX + (WEEKS - 1) * CW + 6}
          y={GY + DAYS * CH + 62}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={32}
          fill="#8F829A"
          opacity={smooth((frame - 54) / 24)}
        >
          week twelve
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
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Write down the bad days.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 500,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 62,
          lineHeight: 1.14,
          color: "#D4BCFF",
          opacity: IN(frame, 96, 26),
          translate: interpolate(frame, [96, 128], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        And where you were in your cycle.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/**
 * Scene three. The payoff: the same marks, unjittered. Nothing is added and
 * nothing is taken away — they simply line up, and the shape appears.
 */
const ThePattern: React.FC = () => {
  const frame = useReelFrame();
  const snap = smooth((frame - 18) / 44);

  return (
    <AbsoluteFill name="The pattern" style={{ backgroundColor: "#D4BCFF" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The three luteal weeks, lit once the marks have settled into them */}
        {[3, 7, 11].map((w) => (
          <rect
            key={w}
            x={GX + w * CW - 34}
            y={GY - 42}
            width={68}
            height={DAYS * CH + 32}
            rx={16}
            fill="#2B193D"
            opacity={0.2 * smooth((frame - 62) / 30)}
          />
        ))}

        {BAD.map((cell, i) => {
          const week = Math.floor(cell / DAYS);
          const day = cell % DAYS;
          const tx = GX + week * CW;
          const ty = GY + day * CH;
          return (
            <circle
              key={cell}
              cx={tx + wob(i, 1) * 22 * (1 - snap)}
              cy={ty + wob(i, 2) * 18 * (1 - snap)}
              r={17}
              fill="#2B193D"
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
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 98,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#2B193D",
          opacity: IN(frame, 60, 24),
          scale: interpolate(frame, [60, 94], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        Bring the pattern, not the theory.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const D08ThreeMonthsOfNotes: React.FC = () => (
  <AbsoluteFill
    name="D08 Three months of notes"
    style={{ backgroundColor: "#FFF0B5" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={150} name="The quiz">
        <TheQuiz />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={196} name="The notes">
        <TheNotes />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="The pattern">
        <ThePattern />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="D08"
          line="A clinician can work with a pattern."
          signature="Start tonight. Three months goes faster than the waitlist."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
