import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

// Twelve doctors out there somewhere; four of them vetted. The keepers slide
// out of the scatter and into a list — the whole product in one transform.
const DOCS = [
  { x: 150, y: 1210, keep: false },
  { x: 386, y: 1082, keep: true, slot: 0 },
  { x: 622, y: 1236, keep: false },
  { x: 886, y: 1108, keep: true, slot: 1 },
  { x: 246, y: 1428, keep: false },
  { x: 508, y: 1358, keep: true, slot: 2 },
  { x: 764, y: 1452, keep: false },
  { x: 962, y: 1338, keep: false },
  { x: 172, y: 1648, keep: false },
  { x: 424, y: 1614, keep: true, slot: 3 },
  { x: 688, y: 1672, keep: false },
  { x: 928, y: 1596, keep: false },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const Explainer: React.FC = () => {
  const frame = useReelFrame();
  const appear = (i: number) => smooth((frame - (8 + i * 7)) / 18);
  const vet = smooth((frame - 300) / 40);
  const move = smooth((frame - 460) / 66);

  return (
    <AbsoluteFill name="What ADHDme does" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="-135 20 1350 2400"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {DOCS.map((d, i) => {
          const tx = d.keep ? lerp(d.x, 198 + (d.slot ?? 0) * 230, move) : d.x;
          const ty = d.keep ? lerp(d.y, 1330, move) : d.y;
          const dim = d.keep ? 1 : (1 - vet * 0.86) * (1 - move * 0.72);
          return (
            <g key={i} transform={`translate(${tx} ${ty})`} opacity={appear(i) * dim}>
              <g transform={`scale(${1.5 * appear(i)})`}>
                <Adult
                  color={d.keep && vet > 0 ? "#9660D8" : "#2B193D"}
                  armL={12}
                  armR={-12}
                  legL={5}
                  legR={-5}
                />
              </g>
              {d.keep ? (
                <g transform={`translate(46 -118) scale(${vet})`}>
                  <circle cx={0} cy={0} r={30} fill="#2B193D" />
                  <path
                    d="M -13 1 L -4 11 L 13 -10"
                    stroke="#FFF0B5"
                    strokeWidth={7}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </g>
              ) : null}
            </g>
          );
        })}

        {/* The standard, once they're in a row */}
        <g opacity={smooth((frame - 540) / 34)}>
          <rect x={150} y={1446} width={780} height={8} rx={4} fill="#2B193D" />
        </g>
      </svg>

      <Interactive.Div
        name="Beat one"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 110,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#2B193D",
          opacity: interpolate(frame, [0, 16, 276, 296], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: [
              Easing.bezier(0.16, 1, 0.3, 1),
              Easing.linear,
              Easing.bezier(0.16, 1, 0.3, 1),
            ],
          }),
        }}
      >
        The hard part isn&rsquo;t the ADHD.
      </Interactive.Div>

      <Interactive.Div
        name="Beat one sub"
        style={{
          position: "absolute",
          left: 90,
          top: 500,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 56,
          lineHeight: 1.26,
          color: "#4F3076",
          opacity: interpolate(frame, [40, 62, 276, 296], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: [
              Easing.bezier(0.16, 1, 0.3, 1),
              Easing.linear,
              Easing.bezier(0.16, 1, 0.3, 1),
            ],
          }),
        }}
      >
        It is working out which doctor will actually sit down and assess you.
      </Interactive.Div>

      <Interactive.Div
        name="Beat two"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 110,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#2B193D",
          opacity: interpolate(frame, [300, 320, 436, 456], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: [
              Easing.bezier(0.16, 1, 0.3, 1),
              Easing.linear,
              Easing.bezier(0.16, 1, 0.3, 1),
            ],
          }),
        }}
      >
        So we went and found them.
      </Interactive.Div>

      <Interactive.Div
        name="Beat two sub"
        style={{
          position: "absolute",
          left: 90,
          top: 470,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 56,
          lineHeight: 1.26,
          color: "#4F3076",
          opacity: interpolate(frame, [330, 352, 436, 456], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: [
              Easing.bezier(0.16, 1, 0.3, 1),
              Easing.linear,
              Easing.bezier(0.16, 1, 0.3, 1),
            ],
          }),
        }}
      >
        Trained in ADHD. Then interviewed, because training is not the same as
        how someone actually treats you.
      </Interactive.Div>

      <Interactive.Div
        name="Beat three"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 110,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#2B193D",
          opacity: interpolate(frame, [460, 482], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Then made them consistent.
      </Interactive.Div>

      <Interactive.Div
        name="Standard one"
        style={{
          position: "absolute",
          left: 90,
          top: 626,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 58,
          color: "#9660D8",
          opacity: interpolate(frame, [496, 518], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Two to three consults.
      </Interactive.Div>

      <Interactive.Div
        name="Standard two"
        style={{
          position: "absolute",
          left: 90,
          top: 712,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 58,
          color: "#9660D8",
          opacity: interpolate(frame, [524, 546], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        In person or online, your call.
      </Interactive.Div>

      <Interactive.Div
        name="Standard three"
        style={{
          position: "absolute",
          left: 90,
          top: 798,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 58,
          color: "#9660D8",
          opacity: interpolate(frame, [552, 574], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Costs shown before you book.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const E01WhatWeDo: React.FC = () => {
  return (
    <AbsoluteFill name="E01 What ADHDme does" style={{ backgroundColor: "#FFF0B5" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={462} name="Explainer">
          <Explainer />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 6 })}
        />
        <TransitionSeries.Sequence durationInFrames={290} name="End card">
          <ReelEnd code="E01" line="You book with them directly." />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
