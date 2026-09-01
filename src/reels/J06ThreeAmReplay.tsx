import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { loopFade, smooth } from "../adhd/graphics/motion";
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
 * Scene one. The same sentence, arriving again, and again. Each copy fades in
 * and out on its own cycle so the loop never visibly wraps.
 */
const ThreeAm: React.FC = () => {
  const frame = useReelFrame();
  const period = 42;

  return (
    <AbsoluteFill name="Three am" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <text
          x={540}
          y={1156}
          textAnchor="middle"
          fontFamily={slab}
          fontWeight={700}
          fontSize={128}
          fill="#E9D6B4"
          opacity={smooth((frame - 8) / 26)}
        >
          3:04 am
        </text>

        {[0, 1, 2, 3].map((i) => {
          const t = (((frame - 40 - i * period) % (period * 4)) + period * 4) %
            (period * 4);
          const p = t / (period * 4);
          const alive = frame > 40 + i * period ? loopFade(p, 0.2) : 0;
          return (
            <g key={i} opacity={alive * 0.9}>
              <rect
                x={148}
                y={1290 + p * 240}
                width={784}
                height={104}
                rx={44}
                fill="none"
                stroke="#E0A458"
                strokeWidth={4}
              />
              <text
                x={540}
                y={1356 + p * 240}
                textAnchor="middle"
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={42}
                fill="#E0A458"
              >
                that thing you said in 2011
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
          color: "#FBFAF7",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        It is 3am and you are relitigating 2011.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 596,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#E9D6B4",
          opacity: IN(frame, 112, 26),
        }}
      >
        Not because it mattered.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/**
 * Scene two. The tray marked "unfinished". The card goes in, comes straight
 * back out, and goes in again — nothing ever clears.
 */
const Unfinished: React.FC = () => {
  const frame = useReelFrame();
  const cycle = ((frame - 24) % 76) / 76;
  const going = frame > 24 ? cycle : 0;
  // Out of the tray, up and over, back into the tray.
  const lift = Math.sin(Math.max(0, going) * Math.PI) * 300;
  const drift = Math.max(0, going) * 40;

  return (
    <AbsoluteFill name="Unfinished" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {["done", "let it go", "unfinished"].map((label, i) => {
          const y = 1250 + i * 190;
          const isLast = i === 2;
          return (
            <g key={label} opacity={smooth((frame - 6 - i * 14) / 24)}>
              <rect
                x={220}
                y={y}
                width={640}
                height={120}
                rx={16}
                fill="none"
                stroke="#191A17"
                strokeWidth={7}
              />
              <text
                x={250}
                y={y + 78}
                fontFamily={grotesk}
                fontWeight={700}
                fontSize={40}
                fill={isLast ? "#B0632C" : "#8A5A16"}
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* The one card, on its loop back into the bottom tray */}
        <g
          transform={`translate(${640 + drift} ${1694 - lift})`}
          opacity={smooth((frame - 24) / 20)}
        >
          <rect x={-96} y={-38} width={192} height={76} rx={12} fill="#191A17" />
          <rect x={-72} y={-16} width={122} height={11} rx={6} fill="#E9D6B4" />
          <rect x={-72} y={8} width={82} height={11} rx={6} fill="#8A5A16" />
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
          fontSize: 94,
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
        Your brain filed it under unfinished.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 640,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#6D3F1F",
          opacity: IN(frame, 92, 26),
        }}
      >
        And nothing in there ever gets closed.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. Naming it, which is most of what helps at 3am. */
const ItHasAName: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="It has a name"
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
          fontSize: 104,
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
        Rumination is part of this for a lot of people.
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
          opacity: IN(frame, 36, 24),
          translate: interpolate(frame, [36, 68], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        It is not you being dramatic at three in the morning.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const J06ThreeAmReplay: React.FC = () => (
  <AbsoluteFill name="J06 The 3am replay" style={{ backgroundColor: "#191A17" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={168} name="Three am">
        <ThreeAm />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={162} name="Unfinished">
        <Unfinished />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={122} name="It has a name">
        <ItHasAName />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="J06"
          line="The replay is a symptom, not a verdict."
          signature="Worth raising with someone who knows what to do with it."
          send="Send this to whoever says you overthink it."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
