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

const TILES = [
  "lost my keys again",
  "hyperfocus queen",
  "13 tabs lol",
  "ooh shiny",
  "lost my keys again",
  "13 tabs lol",
];

/**
 * Scene one. Six tiles, all the same size, all the same joke, scrolling past.
 * The sameness is the argument, so nothing here is allowed to vary.
 */
const TheFeed: React.FC = () => {
  const frame = useReelFrame();
  const scroll = Math.max(0, frame - 16) * 3.1;

  return (
    <AbsoluteFill name="The feed" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {TILES.map((t, i) => {
          const span = TILES.length * 178;
          const y = 1120 + ((i * 178 - scroll) % span + span) % span;
          return (
            <g key={i} opacity={smooth((frame - 10 - i * 4) / 20)}>
              <rect x={200} y={y} width={680} height={150} rx={18} fill="#24251F" />
              <rect x={228} y={y + 34} width={82} height={82} rx={41} fill="#35342E" />
              <text
                x={342}
                y={y + 90}
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={40}
                fill="#898781"
              >
                {t}
              </text>
            </g>
          );
        })}
        {/* Masks so the column reads as a scrolling window, not a list */}
        <rect x={0} y={980} width={1080} height={160} fill="#191A17" />
        <rect x={0} y={1660} width={1080} height={260} fill="#191A17" />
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
        Your ADHD will not look like the videos.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 632,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#E0A458",
          opacity: IN(frame, 92, 26),
        }}
      >
        Short form flattens it into quirks and forgetfulness.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Deterministic scatter, so the spread is the same on every render. */
const rnd = (i: number, salt: number) => {
  const h = Math.sin(i * 91.7 + salt * 31.4) * 9137.71;
  return h - Math.floor(h);
};

/**
 * Scene two. The transform: the identical tiles break formation and become a
 * field of dots at wildly different sizes. Same count, nothing added.
 */
const TheSpread: React.FC = () => {
  const frame = useReelFrame();
  const burst = smooth((frame - 20) / 54);

  return (
    <AbsoluteFill name="The spread" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {Array.from({ length: 44 }, (_, i) => {
          const cx = 150 + rnd(i, 1) * 780;
          const cy = 1090 + rnd(i, 2) * 560;
          const r = 9 + rnd(i, 3) * 46;
          // They all start stacked in the column the feed left behind.
          const sx = 540;
          const sy = 1370;
          return (
            <circle
              key={i}
              cx={sx + (cx - sx) * burst}
              cy={sy + (cy - sy) * burst}
              r={12 + (r - 12) * burst}
              fill={i % 5 === 0 ? "#B0632C" : "#191A17"}
              opacity={(0.42 + rnd(i, 4) * 0.58) * smooth((frame - 14 - i) / 22)}
            />
          );
        })}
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
          color: "#191A17",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Real presentations vary enormously.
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
          opacity: IN(frame, 88, 26),
        }}
      >
        Especially in women, and in AuDHD.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. Both halves of the instruction, held together. */
const UseBoth: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Use both"
      style={{
        backgroundColor: "#B0632C",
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
        name="Beat"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 0.99,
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
        Use the videos to get curious.
      </Interactive.Div>

      <Interactive.Div
        name="Turn"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#FBFAF7",
          opacity: IN(frame, 34, 22),
          translate: interpolate(frame, [34, 66], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Use a clinician to get answers.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const U02NotTheVideos: React.FC = () => (
  <AbsoluteFill
    name="U02 The internet's ADHD is not yours"
    style={{ backgroundColor: "#191A17" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={148} name="The feed">
        <TheFeed />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={146} name="The spread">
        <TheSpread />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={112} name="Use both">
        <UseBoth />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="U02"
          line="Curiosity is a good start. It is not an answer."
          signature="Nobody gets diagnosed by a feed."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
