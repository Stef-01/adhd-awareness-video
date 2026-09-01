import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";

const TABS = [
  "cardio",
  "resp",
  "derm",
  "endo",
  "renal",
  "onc",
  "ADHD",
  "msk",
  "gastro",
  "neuro",
];

export const NotTrained: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Training gap" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {TABS.map((t, i) => {
          const isAdhd = t === "ADHD";
          const grow = smooth((frame - (20 + i * 4)) / 20);
          const h = (isAdhd ? 84 : 300 + ((i * 37) % 130)) * grow;
          return (
            <g key={t}>
              <rect
                x={96 + i * 90}
                y={1560 - h}
                width={70}
                height={h}
                rx={8}
                fill={isAdhd ? "#B0632C" : "#35342E"}
              />
              <text
                x={131 + i * 90}
                y={1600}
                textAnchor="middle"
                fontFamily={slab}
                fontWeight={700}
                fontSize={22}
                fill={isAdhd ? "#B0632C" : "#52514E"}
                opacity={grow}
              >
                {t}
              </text>
            </g>
          );
        })}
        <line
          x1={96}
          y1={1560}
          x2={984}
          y2={1560}
          stroke="#52514E"
          strokeWidth={6}
        />
      </svg>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 288,
          maxWidth: 920,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 106,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#FBFAF7",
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
        This is not about bad doctors.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 570,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#E9D6B4",
          opacity: interpolate(frame, [30, 54], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [30, 62], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        ADHD simply is not a consistent part of general medical training. Some
        GPs have gone and learned it. Most have not had to.
      </Interactive.Div>

      <Interactive.Div
        name="Source"
        style={{
          position: "absolute",
          left: 90,
          top: 1680,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 32,
          lineHeight: 1.35,
          color: "#898781",
          opacity: interpolate(frame, [100, 124], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        The 2023 Senate inquiry into ADHD recommended improved training for
        Australian health professionals.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
