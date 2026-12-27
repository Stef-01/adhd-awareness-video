import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const LEFT = ["impulsive", "restless", "interrupts"];
const RIGHT = ["needs routine", "sensory overload", "scripts every chat"];

const Columns: React.FC<{ show: number; coverL: number; coverR: number }> = ({
  show,
  coverL,
  coverR,
}) => (
  <g>
    <text x={286} y={1074} textAnchor="middle" fontFamily={grotesk} fontWeight={800} fontSize={52} fill="#9660D8" opacity={show}>
      ADHD
    </text>
    <text x={794} y={1074} textAnchor="middle" fontFamily={grotesk} fontWeight={800} fontSize={52} fill="#FFF0B5" opacity={show}>
      autism
    </text>
    {LEFT.map((t, i) => (
      <g key={t} opacity={smooth((show * 200 - i * 26) / 30)}>
        <rect x={96} y={1122 + i * 118} width={380} height={92} rx={16} fill="#3C2854" />
        <text x={286} y={1180 + i * 118} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={38} fill="#9660D8">
          {t}
        </text>
      </g>
    ))}
    {RIGHT.map((t, i) => (
      <g key={t} opacity={smooth((show * 200 - 70 - i * 26) / 30)}>
        <rect x={604} y={1122 + i * 118} width={380} height={92} rx={16} fill="#3C2854" />
        <text x={794} y={1180 + i * 118} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={34} fill="#FFF0B5">
          {t}
        </text>
      </g>
    ))}
    {/* Each condition's public face slides over the other's evidence */}
    <g transform={`translate(${-556 * (1 - coverR)} 0)`} opacity={coverR}>
      <rect x={604} y={1104} width={380} height={374} rx={18} fill="#9660D8" />
      <text x={794} y={1272} textAnchor="middle" fontFamily={grotesk} fontWeight={800} fontSize={44} fill="#2B193D">
        looks
      </text>
      <text x={794} y={1326} textAnchor="middle" fontFamily={grotesk} fontWeight={800} fontSize={44} fill="#2B193D">
        sociable
      </text>
    </g>
    <g transform={`translate(${556 * (1 - coverL)} 0)`} opacity={coverL}>
      <rect x={96} y={1104} width={380} height={374} rx={18} fill="#FFF0B5" />
      <text x={286} y={1272} textAnchor="middle" fontFamily={grotesk} fontWeight={800} fontSize={44} fill="#2B193D">
        looks
      </text>
      <text x={286} y={1326} textAnchor="middle" fontFamily={grotesk} fontWeight={800} fontSize={44} fill="#2B193D">
        controlled
      </text>
    </g>
  </g>
);

const TheTells: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="The tells" style={{ backgroundColor: "#2B193D" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Columns show={smooth((frame - 14) / 30)} coverL={0} coverR={0} />
      </svg>
      <Interactive.Div
        name="Hook"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 104, lineHeight: 0.98,
          letterSpacing: -4, color: "#FFFDF8",
          opacity: interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 28], ["0px 28px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Some people are both. It has tells either way.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const TheCover: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="The cover" style={{ backgroundColor: "#2B193D" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Columns show={1} coverR={smooth((frame - 26) / 50)} coverL={smooth((frame - 86) / 50)} />
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 104, lineHeight: 0.98,
          letterSpacing: -4, color: "#FFFDF8",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Then each one covers the other.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute", left: 90, top: 1300, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 500, fontSize: 54, lineHeight: 1.26, color: "#FFF0B5",
          opacity: interpolate(frame, [140, 164], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Nothing left on the surface for anyone to notice.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const SameAsTwiceE: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Same as 2e"
      style={{
        backgroundColor: "#D4BCFF", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "flex-start", paddingLeft: 90, paddingRight: 90, gap: 46,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 800, fontSize: 106,
          lineHeight: 0.98, letterSpacing: -4, color: "#2B193D",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          scale: interpolate(frame, [0, 34], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1), output: "perceptual-scale" }),
        }}
      >
        Which is why AuDHD gets missed.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 500, fontSize: 56,
          lineHeight: 1.26, color: "#4F3076",
          opacity: interpolate(frame, [30, 54], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [30, 62], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Same mechanism as twice exceptional. Two things average each other out,
        and you get overlooked.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const M05Masking: React.FC = () => (
  <AbsoluteFill name="M05 Why AuDHD gets missed" style={{ backgroundColor: "#2B193D" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={126} name="The tells"><TheTells /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={169} name="The cover"><TheCover /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={105} name="Same as 2e"><SameAsTwiceE /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={174} name="End card">
        <ReelEnd code="M05" line="Masking is why the second one gets missed." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
