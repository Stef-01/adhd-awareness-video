import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";

export const HookDesk: React.FC = () => {
  const frame = useCurrentFrame();
  const settle = smooth(frame / 30);
  const rock = Math.sin(frame * 0.13) * settle;
  const tap = Math.sin(frame * 0.42) * settle;

  return (
    <AbsoluteFill name="Hook: the capable adult" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* Drawn first so the desk in front of them cuts them off at the waist */}
        <g transform={`translate(452 ${1500 + rock * 4}) scale(2.1)`}>
          <Adult
            color="#2B193D"
            armL={158 + tap * 4}
            armR={-158 - tap * 4}
            legL={-76}
            legR={-66}
            headTilt={rock * 3}
            lean={rock * 1.5}
          />
        </g>

        {/* Desk */}
        <rect x={150} y={1560} width={780} height={28} rx={8} fill="#2B193D" />
        <rect x={196} y={1588} width={32} height={216} rx={10} fill="#2B193D" />
        <rect x={852} y={1588} width={32} height={216} rx={10} fill="#2B193D" />

        {/* Laptop */}
        <rect x={646} y={1462} width={198} height={100} rx={8} fill="#2B193D" />
        <rect x={664} y={1480} width={162} height={64} rx={4} fill="#FFF0B5" />

        {/* The pile that never gets smaller */}
        <g transform={`rotate(${-4 + tap * 1.5} 296 1526)`}>
          <rect x={228} y={1496} width={136} height={18} rx={4} fill="#9660D8" />
          <rect x={238} y={1518} width={136} height={18} rx={4} fill="#9660D8" />
          <rect x={230} y={1540} width={136} height={20} rx={4} fill="#9660D8" />
        </g>
      </svg>

      <Interactive.Div
        name="Quote one"
        style={{
          position: "absolute",
          left: 84,
          top: 250,
          maxWidth: 740,
          backgroundColor: "#2B193D",
          color: "#FFF0B5",
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.18,
          paddingTop: 32,
          paddingBottom: 32,
          paddingLeft: 40,
          paddingRight: 40,
          borderRadius: 44,
          borderBottomLeftRadius: 4,
          opacity: interpolate(frame, [6, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [6, 30], [0.74, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.42, 0.64, 1),
            output: "perceptual-scale",
          }),
          rotate: interpolate(frame, [6, 30], ["-5deg", "-2deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        &ldquo;You&rsquo;ve got so much potential.&rdquo;
      </Interactive.Div>

      <Interactive.Div
        name="Quote two"
        style={{
          position: "absolute",
          right: 84,
          top: 500,
          maxWidth: 780,
          backgroundColor: "#9660D8",
          color: "#FFFDF8",
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.18,
          paddingTop: 32,
          paddingBottom: 32,
          paddingLeft: 40,
          paddingRight: 40,
          borderRadius: 44,
          borderBottomRightRadius: 4,
          opacity: interpolate(frame, [44, 60], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [44, 68], [0.74, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.42, 0.64, 1),
            output: "perceptual-scale",
          }),
          rotate: interpolate(frame, [44, 68], ["6deg", "2.5deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        &ldquo;You just need to apply yourself.&rdquo;
      </Interactive.Div>

      <Interactive.Div
        name="Narration"
        style={{
          position: "absolute",
          left: 90,
          top: 830,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.02,
          letterSpacing: -3,
          color: "#2B193D",
          opacity: interpolate(frame, [96, 118], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [96, 130], ["0px 34px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        You&rsquo;ve heard it your whole life.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
