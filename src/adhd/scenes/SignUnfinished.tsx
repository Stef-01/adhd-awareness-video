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

const TASKS = [
  { label: "Homework", stop: 0.34, start: 14, y: 1120 },
  { label: "Home reader", stop: 0.61, start: 30, y: 1330 },
  { label: "Tidy your room", stop: 0.16, start: 46, y: 1540 },
];

export const SignUnfinished: React.FC = () => {
  const frame = useCurrentFrame();
  const walk = smooth((frame - 6) / 104);
  const stride = Math.sin(frame * 0.28) * (1 - smooth((frame - 66) / 48));

  return (
    <AbsoluteFill name="Sign: never finishes" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {TASKS.map((t) => {
          const p = smooth((frame - t.start) / 30) * t.stop;
          return (
            <g key={t.label}>
              <text
                x={92}
                y={t.y - 26}
                fontFamily={grotesk}
                fontWeight={700}
                fontSize={44}
                fill="#191A17"
              >
                {t.label}
              </text>
              <rect
                x={92}
                y={t.y}
                width={896}
                height={54}
                rx={27}
                fill="none"
                stroke="#191A17"
                strokeWidth={6}
                strokeDasharray="4 22"
              />
              <rect
                x={92}
                y={t.y}
                width={Math.max(54, 896 * p)}
                height={54}
                rx={27}
                fill="#B0632C"
              />
            </g>
          );
        })}
        <g transform={`translate(${250 + walk * 600} 1760) scale(2.2)`}>
          <Kid
            color="#191A17"
            armL={36 + stride * 26}
            armR={-36 - stride * 26}
            legL={-22 * stride}
            legR={22 * stride}
            lean={6}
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
          color: "#8A5A16",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Sign 03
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
          color: "#191A17",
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
        Starts everything. Finishes almost nothing.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 830,
          maxWidth: 860,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 50,
          lineHeight: 1.3,
          color: "#6D3F1F",
          opacity: interpolate(frame, [30, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Every task begins with a burst, then quietly stalls.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
