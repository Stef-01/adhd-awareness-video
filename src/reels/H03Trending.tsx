import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const MARKS = [
  ["1902", "first clinical description"],
  ["1968", "named in the DSM"],
  ["1980", "becomes Attention Deficit Disorder"],
  ["1987", "renamed ADHD"],
  ["2013", "adult criteria clarified"],
];

const Timeline: React.FC<{
  shown: number;
  ink: string;
  muted: string;
  tick: number;
}> = ({ shown, ink, muted, tick }) => (
  <g>
    <rect
      x={150}
      y={1030}
      width={9}
      height={580 * Math.min(1, shown / 5)}
      fill={muted}
      opacity={0.5}
    />
    {MARKS.map(([year, note], i) => {
      const on = Math.min(1, Math.max(0, shown - i));
      return (
        <g key={year} opacity={on}>
          <circle cx={154} cy={1040 + i * 140} r={22} fill={ink} />
          <text
            x={210}
            y={1030 + i * 140}
            fontFamily={slab}
            fontWeight={700}
            fontSize={58}
            fill={ink}
          >
            {year}
          </text>
          <text
            x={210}
            y={1080 + i * 140}
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={34}
            fill={muted}
          >
            {note}
          </text>
        </g>
      );
    })}
    <g opacity={tick}>
      <circle cx={154} cy={1740} r={22} fill="#B0632C" />
      <text
        x={210}
        y={1730}
        fontFamily={slab}
        fontWeight={700}
        fontSize={58}
        fill="#B0632C"
      >
        2020s
      </text>
      <text
        x={210}
        y={1780}
        fontFamily={grotesk}
        fontWeight={500}
        fontSize={34}
        fill={muted}
      >
        you finally heard about it
      </text>
    </g>
  </g>
);

const NotInvented: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Not invented" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="-135 20 1350 2400"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <Timeline
          shown={smooth((frame - 20) / 110) * 5}
          ink="#191A17"
          muted="#8A5A16"
          tick={0}
        />
      </svg>
      <Interactive.Div
        name="Hook"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 112,
          lineHeight: 0.97,
          letterSpacing: -4,
          color: "#191A17",
          opacity: interpolate(frame, [0, 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 28], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        TikTok did not invent ADHD.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const TheLatecomer: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="The latecomer" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="-135 20 1350 2400"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <Timeline
          shown={5}
          ink="#E9D6B4"
          muted="#898781"
          tick={smooth((frame - 26) / 34)}
        />
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 100,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#FBFAF7",
          opacity: interpolate(frame, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        It has been in the medical literature for over a century.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const Vocabulary: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Vocabulary"
      style={{
        backgroundColor: "#B0632C",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 44,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 106,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#191A17",
          opacity: interpolate(frame, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [0, 34], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        What spread was the vocabulary.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 58,
          lineHeight: 1.26,
          color: "#FBFAF7",
          opacity: interpolate(frame, [30, 54], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [30, 62], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        People getting the words for something is not the same as the thing
        being new.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const H03Trending: React.FC = () => (
  <AbsoluteFill
    name="H03 ADHD is trending"
    style={{ backgroundColor: "#E9D6B4" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140} name="Not invented">
        <NotInvented />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={129} name="The latecomer">
        <TheLatecomer />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={113} name="Vocabulary">
        <Vocabulary />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="H03"
          line="Late to hearing it is not late to having it."
          send="Send this to whoever called it a trend."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
