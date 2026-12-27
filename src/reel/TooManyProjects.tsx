import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";

const C = 2 * Math.PI * 74;
const PROJECTS = [
  { label: "guitar", stop: 0.22, start: 22 },
  { label: "gym", stop: 0.41, start: 44 },
  { label: "novel", stop: 0.14, start: 66 },
  { label: "business", stop: 0.34, start: 88 },
  { label: "garage", stop: 0.09, start: 110 },
];

export const TooManyProjects: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Too many projects" style={{ backgroundColor: "#FFF0B5" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {PROJECTS.map((p, i) => {
          const fill = smooth((frame - p.start) / 26) * p.stop;
          const inn = smooth((frame - p.start) / 18);
          return (
            <g
              key={p.label}
              transform={`translate(${164 + i * 188} 1210) scale(${inn})`}
              opacity={inn}
            >
              <circle
                cx={0}
                cy={0}
                r={74}
                fill="none"
                stroke="#2B193D"
                strokeWidth={16}
                opacity={0.22}
              />
              <circle
                cx={0}
                cy={0}
                r={74}
                fill="none"
                stroke="#9660D8"
                strokeWidth={16}
                strokeLinecap="round"
                strokeDasharray={`${C * fill} ${C}`}
                transform="rotate(-90)"
              />
              <text
                x={0}
                y={144}
                textAnchor="middle"
                fontFamily={grotesk}
                fontWeight={700}
                fontSize={32}
                fill="#4F3076"
              >
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 300,
          maxWidth: 920,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 112,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#2B193D",
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 32], ["0px 30px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        You start everything.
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
          color: "#4F3076",
          opacity: interpolate(frame, [24, 48], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [24, 56], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        The beginning is euphoric. The finishing is somebody else&rsquo;s
        superpower.
      </Interactive.Div>

      <Interactive.Div
        name="Punchline"
        style={{
          position: "absolute",
          left: 90,
          top: 1500,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 72,
          lineHeight: 1.06,
          letterSpacing: -2,
          color: "#2B193D",
          opacity: interpolate(frame, [138, 160], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [138, 168], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Five things on the go. Nothing done.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
