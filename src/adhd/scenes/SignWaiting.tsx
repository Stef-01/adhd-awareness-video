import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../fonts";
import { Kid } from "../graphics/Kid";
import { loopFade, smooth } from "../graphics/motion";

export const SignWaiting: React.FC = () => {
  const frame = useCurrentFrame();
  const cycle = ((frame * 1.05) % 132) / 132;
  const dart = smooth(cycle);
  const gait = Math.sin(frame * 0.46);
  const idle = Math.sin(frame * 0.16);

  return (
    <AbsoluteFill name="Sign: cannot wait" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={0} y={1782} width={1080} height={12} fill="#FFF0B5" />
        {/* Slide */}
        <g>
          <rect x={862} y={1220} width={20} height={562} fill="#FFF0B5" />
          <rect x={962} y={1220} width={20} height={562} fill="#FFF0B5" />
          <rect x={862} y={1300} width={120} height={12} fill="#FFF0B5" />
          <rect x={862} y={1400} width={120} height={12} fill="#FFF0B5" />
          <rect x={862} y={1500} width={120} height={12} fill="#FFF0B5" />
          <rect x={840} y={1196} width={164} height={20} rx={10} fill="#FFF0B5" />
          <path
            d="M 846 1216 L 596 1770 L 660 1782 L 900 1230 Z"
            fill="#FFF0B5"
          />
        </g>
        {/* Kids waiting their turn */}
        {[170, 330, 490].map((x, i) => (
          <g key={x} transform={`translate(${x} ${1663 + Math.sin(frame * 0.14 + i) * 4}) scale(2.2)`}>
            <Kid
              color="#FFF0B5"
              armL={16}
              armR={-16}
              legL={5}
              legR={-5}
              headTilt={idle * 2}
            />
          </g>
        ))}
        {/* The one who cuts in */}
        <g
          transform={`translate(${40 + dart * 660} ${
            1663 - Math.sin(dart * Math.PI) * 92
          }) scale(2.2)`}
          opacity={loopFade(cycle, 0.12)}
        >
          <Kid
            color="#D4BCFF"
            armL={58 + gait * 32}
            armR={-58 - gait * 32}
            legL={-30 * gait}
            legR={30 * gait}
            lean={12}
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
          color: "#FFF0B5",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Sign 05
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
          color: "#FFFDF8",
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
        Blurts it out. Can&rsquo;t wait a turn.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 730,
          maxWidth: 860,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 50,
          lineHeight: 1.3,
          color: "#FFF0B5",
          opacity: interpolate(frame, [30, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        The impulse arrives before the brake does.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
