import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { Kid } from "../adhd/graphics/Kid";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const WORDS = [
  { t: "sensitive", x: 210, y: 1010, r: -7, start: 16 },
  { t: "dreamy", x: 800, y: 1090, r: 6, start: 46 },
  { t: "chatty", x: 250, y: 1250, r: 5, start: 76 },
  { t: "away with the fairies", x: 640, y: 1400, r: -5, start: 106 },
  { t: "too much", x: 214, y: 1560, r: 7, start: 136 },
  { t: "difficult", x: 830, y: 1650, r: -6, start: 166 },
];

const Explainer: React.FC = () => {
  const frame = useReelFrame();
  const collapse = smooth((frame - 300) / 56);
  const settle = smooth(frame / 26);

  return (
    <AbsoluteFill name="The words" style={{ backgroundColor: "#191A17" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <g transform={`translate(540 ${1400 + Math.sin(frame * 0.1) * 6 * settle}) scale(2.4)`}>
          <Kid color="#46453F" armL={16} armR={-16} legL={6} legR={-6} headTilt={-6} />
        </g>
        {WORDS.map((w) => {
          const inn = smooth((frame - w.start) / 22);
          // Every wrong word falls back into the middle, where the right one lands.
          const x = w.x + (540 - w.x) * collapse;
          const y = w.y + (1230 - w.y) * collapse;
          return (
            <text
              key={w.t}
              x={x}
              y={y}
              textAnchor="middle"
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={62 - collapse * 40}
              fill="#E9D6B4"
              opacity={inn * (1 - collapse)}
              transform={`rotate(${w.r * (1 - collapse)} ${x} ${y})`}
            >
              {w.t}
            </text>
          );
        })}
        <text
          x={540}
          y={1252}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={800}
          fontSize={150}
          letterSpacing={-4}
          fill="#E0A458"
          opacity={smooth((frame - 336) / 30)}
        >
          ADHD
        </text>
      </svg>

      <Interactive.Div
        name="Beat one"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#FBFAF7",
          opacity: interpolate(frame, [0, 16, 196, 216], [0, 1, 1, 0], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
            easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear, Easing.bezier(0.16, 1, 0.3, 1)],
          }),
        }}
      >
        Nobody ever said hyperactive.
      </Interactive.Div>

      <Interactive.Div
        name="Beat two"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#FBFAF7",
          opacity: interpolate(frame, [220, 242, 286, 306], [0, 1, 1, 0], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
            easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear, Easing.bezier(0.16, 1, 0.3, 1)],
          }),
        }}
      >
        They described you for twenty years.
      </Interactive.Div>

      <Interactive.Div
        name="Beat three"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#FBFAF7",
          opacity: interpolate(frame, [312, 334], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Never once with the word that would have helped.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const D02Words: React.FC = () => (
  <AbsoluteFill name="D02 The words they used" style={{ backgroundColor: "#191A17" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={294} name="The words">
        <Explainer />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={193} name="End card">
        <ReelEnd code="D02" line="What word did they use for you?" />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
