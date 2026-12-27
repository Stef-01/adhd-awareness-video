import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../adhd/fonts";

export const NightHook: React.FC = () => {
  const frame = useCurrentFrame();
  const glow = 0.5 + 0.5 * Math.sin(frame * 0.16);

  return (
    <AbsoluteFill name="1:47am" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={-60} y={1616} width={1200} height={360} rx={72} fill="#33204A" />
        <ellipse
          cx={540}
          cy={1470}
          rx={330}
          ry={228}
          fill="#FFF0B5"
          opacity={0.06 + glow * 0.05}
        />
        <ellipse
          cx={540}
          cy={1470}
          rx={196}
          ry={140}
          fill="#FFF0B5"
          opacity={0.09 + glow * 0.06}
        />
        <rect x={430} y={1596} width={48} height={78} rx={22} fill="#47325C" />
        <rect x={602} y={1596} width={48} height={78} rx={22} fill="#47325C" />
        <rect
          x={452}
          y={1332}
          width={176}
          height={312}
          rx={24}
          fill="#FFF0B5"
          opacity={0.86 + glow * 0.14}
        />
        <rect x={472} y={1364} width={136} height={14} rx={7} fill="#A678DE" />
        <rect x={472} y={1396} width={96} height={14} rx={7} fill="#A678DE" />
        <rect
          x={472}
          y={1428}
          width={136}
          height={80}
          rx={8}
          fill="#A678DE"
          opacity={0.7}
        />
      </svg>

      <Interactive.Div
        name="Clock"
        style={{
          position: "absolute",
          left: 90,
          top: 350,
          fontFamily: slab,
          fontWeight: 700,
          fontSize: 240,
          lineHeight: 0.9,
          color: "#FFF0B5",
          opacity: interpolate(frame, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 30], ["0px 30px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        1:47 am
      </Interactive.Div>

      <Interactive.Div
        name="Line one"
        style={{
          position: "absolute",
          left: 90,
          top: 640,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 1.0,
          letterSpacing: -4,
          color: "#FFFDF8",
          opacity: interpolate(frame, [24, 44], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [24, 56], ["0px 32px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Work in five hours.
      </Interactive.Div>

      <Interactive.Div
        name="Line two"
        style={{
          position: "absolute",
          left: 90,
          top: 790,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 1.0,
          letterSpacing: -4,
          color: "#D4BCFF",
          opacity: interpolate(frame, [70, 92], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [70, 104], ["0px 32px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Still scrolling.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
