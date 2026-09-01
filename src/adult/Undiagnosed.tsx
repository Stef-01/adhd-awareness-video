import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";

const CROWD = Array.from({ length: 20 }, (_, i) => ({
  i,
  x: 132 + (i % 5) * 204,
  y: 1180 + Math.floor(i / 5) * 190,
  found: i === 7,
}));

export const Undiagnosed: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Undiagnosed adults" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {CROWD.map((p) => {
          const pop = smooth((frame - (18 + p.i * 2.2)) / 16);
          const lit = p.found ? smooth((frame - 84) / 22) : 0;
          return (
            <g
              key={p.i}
              transform={`translate(${p.x} ${p.y}) scale(${0.72 * pop})`}
              opacity={pop}
            >
              {p.found ? <circle cx={0} cy={-14} r={132 * lit} fill="#B0632C" /> : null}
              <Adult color={p.found ? "#191A17" : "#35342E"} />
            </g>
          );
        })}
      </svg>

      <Interactive.Div
        name="Eyebrow"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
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
        Adult ADHD in Australia
      </Interactive.Div>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 322,
          maxWidth: 920,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 106,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#FBFAF7",
          opacity: interpolate(frame, [6, 26], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [6, 38], ["0px 34px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        1 in 20 Australians has ADHD.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 566,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#E9D6B4",
          opacity: interpolate(frame, [40, 64], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [40, 72], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Most adults only find out decades in &mdash; if they find out at all.
      </Interactive.Div>

      <Interactive.Div
        name="Source"
        style={{
          position: "absolute",
          left: 90,
          top: 800,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 34,
          lineHeight: 1.35,
          color: "#8F8D86",
          opacity: interpolate(frame, [88, 110], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        An estimated 1 in 20 Australians live with ADHD &mdash; Senate Community
        Affairs References Committee, 2023
      </Interactive.Div>
    </AbsoluteFill>
  );
};
