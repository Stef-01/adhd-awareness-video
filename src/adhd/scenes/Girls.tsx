import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../fonts";
import { Kid } from "../graphics/Kid";

export const Girls: React.FC = () => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.1);
  const kick = Math.sin(frame * 0.19);

  return (
    <AbsoluteFill name="Girls scene" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The loud ones, playing on, out of focus */}
        <g opacity={0.22}>
          {[160, 380, 900].map((x, i) => (
            <g
              key={x}
              transform={`translate(${x} ${
                1424 - Math.abs(Math.sin(frame * 0.24 + i * 2)) * 34
              }) scale(2.0)`}
            >
              <Kid
                color="#E9D6B4"
                armL={42 + Math.sin(frame * 0.24 + i * 2) * 34}
                armR={-42 - Math.sin(frame * 0.24 + i * 2) * 34}
                legL={-24 * Math.sin(frame * 0.24 + i * 2)}
                legR={24 * Math.sin(frame * 0.24 + i * 2)}
                lean={Math.sin(frame * 0.15 + i) * 6}
              />
            </g>
          ))}
        </g>

        {/* The quiet one, sitting it out */}
        <rect x={378} y={1650} width={390} height={52} rx={14} fill="#3A3A36" />
        <rect x={404} y={1702} width={34} height={118} rx={10} fill="#3A3A36" />
        <rect x={708} y={1702} width={34} height={118} rx={10} fill="#3A3A36" />
        <g transform="translate(556 1610) scale(2.4)">
          <Kid
            color="#E9D6B4"
            armL={-6 + sway * 4}
            armR={68}
            legL={-74 + kick * 8}
            legR={-84 - kick * 10}
            headTilt={-10 + sway * 4}
            lean={sway * 2}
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
          color: "#E0A458",
          opacity: interpolate(frame, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        The version that gets missed
      </Interactive.Div>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 344,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 116,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#FBFAF7",
          opacity: interpolate(frame, [8, 28], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [8, 40], ["0px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        In girls it&rsquo;s often quieter.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 700,
          maxWidth: 880,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.3,
          color: "#E9D6B4",
          opacity: interpolate(frame, [36, 58], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [36, 66], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Daydreaming instead of disrupting. Working twice as hard for half the
        result &mdash; which is exactly why she gets overlooked.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
