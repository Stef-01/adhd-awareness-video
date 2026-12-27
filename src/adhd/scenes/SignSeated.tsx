import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../fonts";
import { Kid } from "../graphics/Kid";
import { smooth } from "../graphics/motion";

export const SignSeated: React.FC = () => {
  const frame = useCurrentFrame();
  const hop = Math.abs(Math.sin(frame * 0.1)) * smooth(frame / 20);
  const wig = Math.sin(frame * 0.34) * smooth(frame / 20);

  return (
    <AbsoluteFill name="Sign: cannot stay seated" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={0} y={1740} width={1080} height={12} fill="#2B193D" />
        <g>
          <rect x={370} y={1452} width={390} height={44} rx={12} fill="#2B193D" />
          <rect x={716} y={1140} width={44} height={320} rx={12} fill="#2B193D" />
          <rect x={386} y={1496} width={34} height={250} rx={10} fill="#2B193D" />
          <rect x={710} y={1496} width={34} height={250} rx={10} fill="#2B193D" />
        </g>
        <g transform={`translate(${526 + wig * 13} ${1372 - hop * 214}) scale(2.7)`}>
          <Kid
            color="#9660D8"
            armL={22 + hop * 66 + wig * 14}
            armR={-22 - hop * 66 - wig * 14}
            legL={hop * 30 + wig * 8}
            legR={-hop * 22 - wig * 8}
            headTilt={wig * 6}
            lean={wig * 3}
          />
        </g>
      </svg>

      <Interactive.Div
        name="Eyebrow"
        style={{
          position: "absolute",
          left: 90,
          top: 268,
          fontFamily: slab,
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: 5,
          textTransform: "uppercase",
          color: "#7137B4",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Sign 04
      </Interactive.Div>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 340,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#2B193D",
          opacity: interpolate(frame, [4, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [4, 34], ["0px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Fidgets, climbs, can&rsquo;t stay seated
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 780,
          maxWidth: 860,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 50,
          lineHeight: 1.3,
          color: "#4F3076",
          opacity: interpolate(frame, [30, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Dinner, the classroom, the car. Sitting still costs them real effort.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
