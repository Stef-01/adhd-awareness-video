import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { Kid } from "../adhd/graphics/Kid";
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

/** Scene one. The cohort. Nearly all of it one kind of kid, and all of it loud. */
const TheSample: React.FC = () => {
  const frame = useReelFrame();
  const cols = 7;
  const rows = 5;
  // 33 of 35 are the boys the early samples were built from.
  const quiet = [16, 30];

  return (
    <AbsoluteFill name="The sample" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {Array.from({ length: cols * rows }, (_, i) => {
          const c = i % cols;
          const r = Math.floor(i / cols);
          const isQuiet = quiet.includes(i);
          const beat = Math.sin(frame * 0.2 + i * 0.9);
          const up = isQuiet ? 0 : Math.abs(beat) * 12;
          return (
            <g
              key={i}
              transform={`translate(${132 + c * 136} ${1096 + r * 152 - up}) scale(1.02)`}
              opacity={smooth((frame - 8 - i * 2.2) / 20)}
            >
              <Kid
                color={isQuiet ? "#7137B4" : "#2B193D"}
                armL={isQuiet ? -4 : 40 + beat * 26}
                armR={isQuiet ? 4 : -40 - beat * 26}
                legL={isQuiet ? -5 : -22 * beat}
                legR={isQuiet ? 5 : 22 * beat}
                headTilt={isQuiet ? -8 : 0}
              />
            </g>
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
          fontSize: 96,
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
        The criteria were written by watching boys.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 740,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#4F3076",
          opacity: IN(frame, 80, 26),
        }}
      >
        The early samples were overwhelmingly male, and overwhelmingly the loud
        kind.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const ITEMS = [
  "runs and climbs",
  "cannot stay seated",
  "blurts the answer",
  "will not wait a turn",
  "always on the go",
];

/**
 * Scene two. The transform: each boy walks left, flattens, and becomes a line
 * on the checklist. The criteria are not a description of ADHD — they are a
 * description of these particular children.
 */
const TheList: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="The list" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect
          x={110}
          y={1046}
          width={860}
          height={618}
          rx={26}
          fill="#3C2854"
          opacity={smooth((frame - 10) / 24)}
        />

        {ITEMS.map((item, i) => {
          const y = 1136 + i * 112;
          // Each figure sets off on a stagger, then hands over to its row.
          const t = smooth((frame - 24 - i * 20) / 46);
          const beat = Math.sin(frame * 0.2 + i * 1.4);
          const x = 830 - t * 620;
          return (
            <g key={item}>
              <g
                transform={`translate(${x} ${y + 22 - Math.abs(beat) * 10 * (1 - t)}) scale(${1.05 - t * 0.25})`}
                opacity={1 - smooth((t - 0.55) / 0.4)}
              >
                <Kid
                  color="#FFF0B5"
                  armL={38 + beat * 22}
                  armR={-38 - beat * 22}
                  legL={-20 * beat}
                  legR={20 * beat}
                />
              </g>
              <g opacity={smooth((t - 0.6) / 0.4)}>
                <rect
                  x={166}
                  y={y - 24}
                  width={46}
                  height={46}
                  rx={8}
                  fill="none"
                  stroke="#D4BCFF"
                  strokeWidth={6}
                />
                <path
                  d={`M ${175} ${y} L ${186} ${y + 12} L ${205} ${y - 14}`}
                  stroke="#D4BCFF"
                  strokeWidth={8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <text
                  x={242}
                  y={y + 14}
                  fontFamily={grotesk}
                  fontWeight={600}
                  fontSize={44}
                  fill="#FFFDF8"
                >
                  {item}
                </text>
              </g>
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
          color: "#FFFDF8",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        So the list describes what that looked like.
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
          opacity: IN(frame, 128, 26),
        }}
      >
        Every line of it is a boy someone was watching.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. Her, held against the list, ticking none of it. */
const DidntCount: React.FC = () => {
  const frame = useReelFrame();
  const sway = Math.sin(frame * 0.1);

  return (
    <AbsoluteFill name="Did not count" style={{ backgroundColor: "#D4BCFF" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {[0, 1, 2, 3, 4].map((i) => {
          const y = 1180 + i * 108;
          return (
            <g key={i} opacity={smooth((frame - 14 - i * 12) / 24)}>
              <rect
                x={140}
                y={y - 24}
                width={44}
                height={44}
                rx={8}
                fill="none"
                stroke="#2B193D"
                strokeWidth={6}
              />
              <rect
                x={214}
                y={y - 12}
                width={330 - ((i * 47) % 110)}
                height={20}
                rx={10}
                fill="#2B193D"
                opacity={0.34}
              />
            </g>
          );
        })}

        <g
          transform={`translate(830 ${1420 + sway * 5}) scale(2.5)`}
          opacity={smooth((frame - 34) / 28)}
        >
          <Kid
            color="#2B193D"
            armL={-4 + sway * 3}
            armR={4 - sway * 3}
            legL={-5}
            legR={5}
            headTilt={-9 + sway * 3}
            lean={sway * 2}
          />
        </g>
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
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        If you did not look like that, you did not count.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const D06WrittenWatchingBoys: React.FC = () => (
  <AbsoluteFill
    name="D06 The checklist was written watching boys"
    style={{ backgroundColor: "#FFF0B5" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={152} name="The sample">
        <TheSample />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={192} name="The list">
        <TheList />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={124} name="Did not count">
        <DidntCount />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="D06"
          line="It was never a neutral list."
          signature="It just looked like one."
          send="Send this to the woman who was told she was fine."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
