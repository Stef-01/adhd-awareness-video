import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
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

const PROPS = ["alarms", "lists", "panic", "other people"];
const DECK = 1268;
const FLOOR = 1690;

/** Scene one. The props go in one at a time, and the deck rests on them. */
const TheScaffold: React.FC = () => {
  const frame = useReelFrame();
  const sway = Math.sin(frame * 0.09);

  return (
    <AbsoluteFill name="The scaffold" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <line x1={70} y1={FLOOR} x2={1010} y2={FLOOR} stroke="#191A17" strokeWidth={7} />

        {PROPS.map((label, i) => {
          const up = smooth((frame - 20 - i * 18) / 30);
          const x = 210 + i * 210;
          return (
            <g key={label} opacity={up}>
              <rect
                x={x - 15}
                y={FLOOR - (FLOOR - DECK) * up}
                width={30}
                height={(FLOOR - DECK) * up}
                rx={8}
                fill="#8A5A16"
              />
              <text
                x={x}
                y={FLOOR + 58}
                textAnchor="middle"
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={32}
                fill="#6D3F1F"
              >
                {label}
              </text>
            </g>
          );
        })}

        <rect
          x={140}
          y={DECK - 24}
          width={790}
          height={24}
          rx={10}
          fill="#191A17"
          opacity={smooth((frame - 70) / 26)}
        />

        <g
          transform={`translate(540 ${DECK - 30 + sway * 3}) scale(2.4)`}
          opacity={smooth((frame - 84) / 28)}
        >
          <Adult
            color="#191A17"
            armL={10}
            armR={-10}
            legL={5}
            legR={-5}
            lean={sway * 2}
          />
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
          fontSize: 96,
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
        You did not grow out of it.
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
          fontSize: 66,
          lineHeight: 1.12,
          color: "#B0632C",
          opacity: IN(frame, 74, 26),
          translate: interpolate(frame, [74, 106], ["0px 22px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        You built scaffolding.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const LOAD = ["a mortgage", "a job with reports", "a kid", "a parent who needs you"];

/**
 * Scene two. Weight stacks on the deck, the props bow, and they go one at a
 * time from the outside in — the collapse is gradual, which is the honest
 * version of how this actually happens.
 */
const TheLoad: React.FC = () => {
  const frame = useReelFrame();
  // Each prop fails on its own beat; the deck tilts as they go.
  const gone = (i: number) => smooth((frame - 96 - i * 26) / 18);
  const bow = smooth((frame - 40) / 60);
  const sag = bow * 16 + gone(0) * 30 + gone(1) * 40;

  return (
    <AbsoluteFill name="The load" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <line x1={70} y1={FLOOR} x2={1010} y2={FLOOR} stroke="#898781" strokeWidth={7} />

        {PROPS.map((label, i) => {
          const g = gone(i);
          const lean = bow * (i - 1.5) * 7 + g * (i - 1.5) * 26;
          const x = 210 + i * 210;
          return (
            <g key={label} opacity={1 - g * 0.55}>
              <rect
                x={x - 15}
                y={DECK}
                width={30}
                height={FLOOR - DECK}
                rx={8}
                fill={g > 0.5 ? "#63381A" : "#E0A458"}
                transform={`rotate(${lean} ${x} ${FLOOR})`}
              />
            </g>
          );
        })}

        <rect
          x={140}
          y={DECK - 24 + sag}
          width={790}
          height={24}
          rx={10}
          fill="#FBFAF7"
        />

        {LOAD.map((label, i) => {
          const on = smooth((frame - 26 - i * 24) / 22);
          const h = 62;
          return (
            <g key={label} opacity={on}>
              <rect
                x={158 + (i % 2) * 386}
                y={DECK - 46 - h - Math.floor(i / 2) * (h + 12) + sag}
                width={372}
                height={h}
                rx={12}
                fill="#24251F"
                stroke="#898781"
                strokeWidth={3}
              />
              <text
                x={344 + (i % 2) * 386}
                y={DECK - 46 - h / 2 - Math.floor(i / 2) * (h + 12) + sag + 12}
                textAnchor="middle"
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={30}
                fill="#E9D6B4"
              >
                {label}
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
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#FBFAF7",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        It holds until life gets heavier.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 620,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#E0A458",
          opacity: IN(frame, 132, 26),
        }}
      >
        Then it fails, and everyone asks what changed.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. The answer to the question everyone just asked. */
const NothingChanged: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Nothing changed"
      style={{
        backgroundColor: "#B0632C",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 40,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 108,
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
        Nothing changed.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 66,
          lineHeight: 1.12,
          color: "#FBFAF7",
          opacity: IN(frame, 32, 24),
          translate: interpolate(frame, [32, 64], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        The scaffolding ran out.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const B02Scaffolding: React.FC = () => (
  <AbsoluteFill
    name="B02 You didn't grow out of it"
    style={{ backgroundColor: "#E9D6B4" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={158} name="The scaffold">
        <TheScaffold />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={196} name="The load">
        <TheLoad />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={118} name="Nothing changed">
        <NothingChanged />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="B02"
          line="Late diagnosis is not late onset."
          signature="You were holding it up the whole time."
          send="Send this to the parent who says you grew out of it."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
