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

const SX = 130;
const SW = 820;
const SPINE = 17;
const CAP = Math.floor(SW / SPINE);

/** Deterministic spine widths and tones, so the shelf is stable per render. */
const jitter = (i: number, salt: number) => {
  const h = Math.sin(i * 31.7 + salt * 12.3) * 4712.19;
  return h - Math.floor(h);
};

/**
 * S14 — the empty shelf.
 *
 * The brief's animation: the first shelf fills with spines while a counter runs
 * past four thousand. Cut to the second shelf — it is empty, the counter reads
 * zero, and it holds for ninety frames with no text and nothing else on screen.
 * The silence is the reel.
 */
const FullShelf: React.FC = () => {
  const frame = useReelFrame();
  const fill = smooth((frame - 26) / 120);
  const shown = Math.floor(fill * CAP);
  const count = Math.floor(fill * 4180);

  return (
    <AbsoluteFill name="Full shelf" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {Array.from({ length: shown }, (_, i) => {
          const w = SPINE - 3 - jitter(i, 1) * 4;
          const h = 250 - jitter(i, 2) * 46;
          const tone = [T.tint, T.grey, T.band, T.soft][Math.floor(jitter(i, 3) * 4)];
          return (
            <rect
              key={i}
              x={SX + i * SPINE}
              y={1420 - h}
              width={w}
              height={h}
              fill={tone}
              opacity={0.9}
            />
          );
        })}
        <rect x={SX - 14} y={1420} width={SW + 28} height={14} rx={5} fill={T.grey} />

        <text
          x={950}
          y={1560}
          textAnchor="end"
          fontFamily={slab}
          fontWeight={700}
          fontSize={104}
          fill={T.paper}
          opacity={IN(frame, 30, 20)}
        >
          {count.toLocaleString("en-AU")}
        </text>
        <text
          x={950}
          y={1614}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={32}
          fill={T.grey}
          opacity={IN(frame, 40, 20)}
        >
          studies on ADHD in boys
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
 * The second shelf. Nothing arrives. There is no text on screen for the first
 * three seconds and no motion at any point — that is the entire scene, and it
 * is deliberately uncomfortable to sit through.
 */
const EmptyShelf: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Empty shelf" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={SX - 14} y={1420} width={SW + 28} height={14} rx={5} fill={T.grey} />
        <text
          x={950}
          y={1560}
          textAnchor="end"
          fontFamily={slab}
          fontWeight={700}
          fontSize={104}
          fill={T.band}
          opacity={IN(frame, 12, 16)}
        >
          0
        </text>
        {/* The label arrives ninety frames in. Until then the shelf is unexplained. */}
        <text
          x={950}
          y={1614}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={32}
          fill={T.grey}
          opacity={IN(frame, 96, 22)}
        >
          on how it presents across a hormonal cycle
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
          opacity: IN(frame, 130, 24),
        }}
      >
        Nobody funded the question.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** The heritability contrast, which is the sting. */
const AndYet: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="And yet"
      style={{
        backgroundColor: T.ember,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 32,
      }}
    >
      <Interactive.Div
        name="Setup"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 54,
          lineHeight: 1.18,
          color: T.soft,
          opacity: IN(frame, 0, 18),
        }}
      >
        ADHD is about as heritable as schizophrenia. Roughly double depression.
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
          color: T.ink,
          opacity: IN(frame, 28, 20),
          scale: interpolate(frame, [28, 62], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        One of the most heritable conditions in psychiatry.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 54,
          lineHeight: 1.18,
          color: T.paper,
          opacity: IN(frame, 60, 22),
        }}
      >
        And still argued about as a parenting failure.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const S14EmptyShelf: React.FC = () => (
  <AbsoluteFill name="S14 Nobody funded the question" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={186} name="Full shelf">
        <FullShelf />
      </TransitionSeries.Sequence>
      {/* A hard cut, not a wipe. The shelf has to change in one frame. */}
      <TransitionSeries.Sequence durationInFrames={196} name="Empty shelf">
        <EmptyShelf />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={144} name="And yet">
        <AndYet />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="S14"
          line="Absence of research is not absence of the thing."
          signature="Say it to anyone who tells you the evidence is not there."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
