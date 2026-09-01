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

const X0 = 100;
const X1 = 980;
const BASE = 1560;

/**
 * Scene one. A whole day of nothing, drawn honestly flat, and then the spike.
 * The flat run has to be long and boring or the spike does not land.
 */
const FlatDay: React.FC = () => {
  const frame = useReelFrame();
  const day = smooth((frame - 20) / 84);
  // 8am to midnight. The switch throws just before the right-hand edge.
  const spikeAt = 0.86;
  const spike = smooth((frame - 106) / 26);

  const pts: string[] = [];
  const n = 200;
  for (let i = 0; i <= Math.floor(n * day); i++) {
    const t = i / n;
    const x = X0 + t * (X1 - X0);
    const lift =
      t < spikeAt
        ? Math.sin(t * 22) * 5
        : Math.sin(t * 22) * 5 + smooth((t - spikeAt) / 0.1) * 330 * spike;
    pts.push(`${x.toFixed(1)},${(BASE - lift).toFixed(1)}`);
  }

  return (
    <AbsoluteFill name="Flat day" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <line x1={X0} y1={BASE} x2={X1} y2={BASE} stroke="#35342E" strokeWidth={5} />

        {["8am", "12pm", "4pm", "8pm", "11pm"].map((t, i) => {
          const x = X0 + (i / 4) * (X1 - X0);
          return (
            <text
              key={t}
              x={x}
              y={BASE + 62}
              textAnchor="middle"
              fontFamily={grotesk}
              fontWeight={600}
              fontSize={32}
              fill={i === 4 ? "#E0A458" : "#898781"}
              opacity={smooth((frame - 24 - i * 14) / 22)}
            >
              {t}
            </text>
          );
        })}

        <polyline
          points={pts.join(" ")}
          fill="none"
          stroke="#E9D6B4"
          strokeWidth={10}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <text
          x={X1}
          y={BASE - 372}
          textAnchor="end"
          fontFamily={slab}
          fontWeight={700}
          fontSize={64}
          fill="#E0A458"
          opacity={spike}
        >
          11:04 pm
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
          color: "#FBFAF7",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Nothing all day. Then your brain turns on.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const LINES = [
  "Suddenly you can think.",
  "Suddenly you want to work.",
  "You know you will pay for it tomorrow.",
];

/** Scene two. Three lines, landing on the beat, on the good ground. */
const TheSwitch: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill
      name="The switch"
      style={{
        backgroundColor: "#E9D6B4",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 46,
      }}
    >
      {LINES.map((line, i) => (
        <Interactive.Div
          key={line}
          name={`Line ${i + 1}`}
          style={{
            maxWidth: 820,
            fontFamily: grotesk,
            fontWeight: 800,
            fontSize: 84,
            lineHeight: 1.02,
            letterSpacing: -3,
            color: i === 2 ? "#B0632C" : "#191A17",
            opacity: IN(frame, i * 42, 22),
            translate: interpolate(
              frame,
              [i * 42, i * 42 + 32],
              ["0px 26px", "0px 0px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE,
              },
            ),
          }}
        >
          {line}
        </Interactive.Div>
      ))}
    </AbsoluteFill>
  );
};

/** Scene three. The line everyone recognises and nobody says out loud. */
const Anyway: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Anyway"
      style={{
        backgroundColor: "#B0632C",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        flexDirection: "column",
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
          fontSize: 116,
          lineHeight: 0.96,
          letterSpacing: -5,
          color: "#191A17",
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.9, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        You do it anyway.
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
          translate: interpolate(frame, [34, 66], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Because it is the only hour all day the engine started.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const A04ElevenPmSwitch: React.FC = () => (
  <AbsoluteFill
    name="A04 The 11pm switch"
    style={{ backgroundColor: "#191A17" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={172} name="Flat day">
        <FlatDay />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={148} name="The switch">
        <TheSwitch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={116} name="Anyway">
        <Anyway />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="A04"
          line="A delayed engine is a pattern, not a character flaw."
          signature="If your best hour is the one you cannot afford, that is worth saying out loud."
          send="Send this to whoever says you just need an earlier night."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
