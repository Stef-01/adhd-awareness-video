import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";

export const SharedCare: React.FC = () => {
  const frame = useCurrentFrame();
  const road = smooth((frame - 44) / 62);

  return (
    <AbsoluteFill name="Shared care" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <line
          x1={140}
          y1={1360}
          x2={940}
          y2={1360}
          stroke="#47325C"
          strokeWidth={16}
          strokeLinecap="round"
        />
        <line
          x1={140}
          y1={1360}
          x2={140 + 800 * road}
          y2={1360}
          stroke="#FFF0B5"
          strokeWidth={16}
          strokeLinecap="round"
        />

        <g opacity={smooth((frame - 24) / 20)}>
          <circle cx={200} cy={1360} r={40} fill="#9660D8" />
          <text
            x={200}
            y={1284}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={36}
            fill="#9660D8"
          >
            specialist
          </text>
          <text
            x={200}
            y={1450}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={30}
            fill="#9385A0"
          >
            diagnosis
          </text>
        </g>

        <g opacity={smooth((frame - 96) / 24)}>
          <text
            x={620}
            y={1284}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={36}
            fill="#FFF0B5"
          >
            your GP, from here on
          </text>
          <text
            x={620}
            y={1450}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={30}
            fill="#9385A0"
          >
            reviews, adjustments, the long haul
          </text>
        </g>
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
          color: "#FFFDF8",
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
        And they can carry it afterwards.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 640,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#FFF0B5",
          opacity: interpolate(frame, [26, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [26, 58], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Diagnosis is one appointment. Living with it is the next thirty years,
        and a GP who understands it can share that care.
      </Interactive.Div>

      <Interactive.Div
        name="Caveat"
        style={{
          position: "absolute",
          left: 90,
          top: 1620,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 32,
          lineHeight: 1.35,
          color: "#8F829A",
          opacity: interpolate(frame, [120, 144], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        What a GP can prescribe and review varies by state and is changing. Ask
        yours what applies where you live.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
