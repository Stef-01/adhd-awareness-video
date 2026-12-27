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

/** Scene one. Tuesday goes past. The bin does not. */
const BinNight: React.FC = () => {
  const frame = useReelFrame();
  const swayA = Math.sin(frame * 0.1);
  const swayB = Math.sin(frame * 0.12 + 1.9);
  const past = smooth((frame - 92) / 34);

  return (
    <AbsoluteFill name="Bin night" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The kitchen window, and the kerb beyond it */}
        <rect x={120} y={1140} width={840} height={430} rx={18} fill="#FFFDF8" stroke="#2B193D" strokeWidth={7} />
        <line x1={540} y1={1140} x2={540} y2={1570} stroke="#2B193D" strokeWidth={7} />
        <line x1={140} y1={1700} x2={940} y2={1700} stroke="#2B193D" strokeWidth={7} />

        {/* Two of them, inside, not thinking about it */}
        <g transform={`translate(330 ${1500 + swayA * 4}) scale(1.9)`} opacity={smooth((frame - 12) / 26)}>
          <Adult color="#2B193D" armL={14} armR={-14} legL={5} legR={-5} lean={swayA} />
        </g>
        <g transform={`translate(748 ${1500 + swayB * 4}) scale(1.9)`} opacity={smooth((frame - 26) / 26)}>
          <Adult color="#2B193D" armL={-12} armR={12} legL={-5} legR={5} lean={swayB} />
        </g>

        {/* The bin. Still by the house. */}
        <g transform="translate(880 1640)" opacity={smooth((frame - 44) / 26)}>
          <rect x={-42} y={-96} width={84} height={96} rx={10} fill="#9660D8" />
          <rect x={-50} y={-110} width={100} height={20} rx={9} fill="#9660D8" />
        </g>

        <text
          x={140}
          y={1770}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={38}
          fill={past > 0.5 ? "#8F829A" : "#2B193D"}
          opacity={smooth((frame - 60) / 26)}
        >
          {past > 0.5 ? "Wednesday" : "Tuesday"}
        </text>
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
          fontSize: 104,
          lineHeight: 1.0,
          letterSpacing: -4,
          color: "#2B193D",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Two ADHD adults, one kitchen.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 604,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 62,
          lineHeight: 1.14,
          color: "#9660D8",
          opacity: IN(frame, 96, 26),
        }}
      >
        Nobody remembers bin night.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const HALVES = [
  "so anyway the thing about—",
  "oh that reminds me, did you—",
  "wait, what were we—",
  "no you go, you were saying—",
];

/** Scene two. Four half-sentences, none of which arrive anywhere. */
const NeverFinished: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="Never finished" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {HALVES.map((h, i) => {
          const left = i % 2 === 0;
          const on = smooth((frame - 20 - i * 26) / 24);
          const y = 1150 + i * 132;
          return (
            <g key={h} opacity={on}>
              <rect
                x={left ? 130 : 330}
                y={y}
                width={620}
                height={104}
                rx={44}
                fill={left ? "#3C2854" : "none"}
                stroke={left ? "#47325C" : "#D4BCFF"}
                strokeWidth={4}
              />
              <text
                x={left ? 168 : 368}
                y={y + 64}
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={34}
                fill={left ? "#FFF0B5" : "#D4BCFF"}
              >
                {h}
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
          color: "#FFFDF8",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Nobody has ever finished a conversation.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. The turn. This one ends kind, because the trade-off is real. */
const NobodyBroken: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Nobody broken"
      style={{
        backgroundColor: "#D4BCFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 36,
      }}
    >
      <Interactive.Div
        name="Setup"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.18,
          color: "#4F3076",
          opacity: IN(frame, 0, 18),
        }}
      >
        There is a trade-off here, and it is not all bad.
      </Interactive.Div>

      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 98,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#2B193D",
          opacity: IN(frame, 26, 20),
          scale: interpolate(frame, [26, 60], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        Nobody in this house is being made to feel broken.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const K05TwoOfYou: React.FC = () => (
  <AbsoluteFill
    name="K05 Two of you in one house"
    style={{ backgroundColor: "#FFF0B5" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={166} name="Bin night">
        <BinNight />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={158} name="Never finished">
        <NeverFinished />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={124} name="Nobody broken">
        <NobodyBroken />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="K05"
          line="Two people who never have to explain the same thing twice."
          signature="Put the bins on both phones. Keep the rest."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
