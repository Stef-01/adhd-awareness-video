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

const Explainer: React.FC = () => {
  const frame = useReelFrame();
  const pR = smooth((frame - 20) / 44);
  const pL = smooth((frame - 190) / 44);
  const both = smooth((frame - 348) / 44);
  // Both ropes taut, so the pull cancels and nothing actually moves.
  const drift = pR * 22 - pL * 22 + both * Math.sin((frame - 348) * 0.12) * 26;
  const cx = 540 + drift;

  return (
    <AbsoluteFill name="Tug of war" style={{ backgroundColor: "#191A17" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <rect x={0} y={1748} width={1080} height={10} fill="#35342E" />

        <g opacity={pL}>
          <rect x={70} y={1216} width={54} height={210} rx={10} fill="#E9D6B4" />
          <line x1={124} y1={1301} x2={cx - 182} y2={1301} stroke="#E9D6B4" strokeWidth={14} strokeLinecap="round" />
        </g>
        <g opacity={pR}>
          <rect x={956} y={1216} width={54} height={210} rx={10} fill="#B0632C" />
          <line x1={cx + 182} y1={1301} x2={956} y2={1301} stroke="#B0632C" strokeWidth={14} strokeLinecap="round" />
        </g>

        <g transform={`translate(${cx} 1400) scale(2.6)`}>
          <Adult
            color="#FBFAF7"
            armL={92}
            armR={-92}
            legL={5 + drift * 0.2}
            legR={-5 + drift * 0.2}
            lean={drift * 0.16}
          />
        </g>

        <text x={97} y={1178} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={40} fill="#E9D6B4" opacity={pL}>
          sameness
        </text>
        <text x={983} y={1178} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={40} fill="#E0A458" opacity={pR}>
          novelty
        </text>
      </svg>

      <Interactive.Div
        name="Beat one"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 104, lineHeight: 0.98,
          letterSpacing: -4, color: "#FBFAF7",
          opacity: interpolate(frame, [0, 16, 166, 186], [0, 1, 1, 0], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
            easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear, Easing.bezier(0.16, 1, 0.3, 1)],
          }),
        }}
      >
        Half of you needs everything to change.
      </Interactive.Div>

      <Interactive.Div
        name="Beat two"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 104, lineHeight: 0.98,
          letterSpacing: -4, color: "#FBFAF7",
          opacity: interpolate(frame, [190, 210, 326, 346], [0, 1, 1, 0], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
            easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear, Easing.bezier(0.16, 1, 0.3, 1)],
          }),
        }}
      >
        The other half needs it all to stay exactly the same.
      </Interactive.Div>

      <Interactive.Div
        name="Beat three"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 104, lineHeight: 0.98,
          letterSpacing: -4, color: "#FBFAF7",
          opacity: interpolate(frame, [350, 372], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Same person. Same day.
      </Interactive.Div>

      <Interactive.Div
        name="Payoff"
        style={{
          position: "absolute", left: 90, top: 500, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 500, fontSize: 54, lineHeight: 1.26,
          color: "#E9D6B4",
          opacity: interpolate(frame, [400, 424], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [400, 432], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        That is not indecision. That is two systems pulling opposite ways at
        once. It has a name: AuDHD.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const M02TugOfWar: React.FC = () => (
  <AbsoluteFill name="M02 AuDHD tug of war" style={{ backgroundColor: "#191A17" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={392} name="Tug of war">
        <Explainer />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={226} name="End card">
        <ReelEnd code="M02" line="Assessed for one and never the other? Worth another look." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
