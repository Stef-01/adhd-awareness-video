import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";

const CENTRE = 1180;
const LEFT = 92;
const SPAN = 896;

// As `m` goes 0 -> 1 the two curves collapse onto each other and become the
// flat centre line: the whole point of the scene.
const above = (x: number, m: number) =>
  CENTRE - 200 * (1 - m) - 118 * (1 - m) * Math.sin((x - LEFT) / 86);
const below = (x: number, m: number) =>
  CENTRE + 200 * (1 - m) + 118 * (1 - m) * Math.sin((x - LEFT) / 86);

const trace = (f: (x: number, m: number) => number, m: number, draw: number) => {
  const end = LEFT + SPAN * draw;
  const pts: string[] = [];
  for (let x = LEFT; x <= end; x += 8) pts.push(`${x},${f(x, m)}`);
  if (pts.length < 2) return "";
  return pts.join(" ");
};

export const Cancelling: React.FC = () => {
  const frame = useCurrentFrame();
  const drawA = smooth((frame - 10) / 46);
  const drawB = smooth((frame - 58) / 46);
  const m = smooth((frame - 116) / 54);

  return (
    <AbsoluteFill name="The two cancel out" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={1 - smooth((m - 0.72) / 0.28)}>
          <polyline
            points={trace(above, m, drawA)}
            fill="none"
            stroke="#9660D8"
            strokeWidth={14}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points={trace(below, m, drawB)}
            fill="none"
            stroke="#FFF0B5"
            strokeWidth={14}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <line
          x1={LEFT}
          y1={CENTRE}
          x2={LEFT + SPAN}
          y2={CENTRE}
          stroke="#FFFDF8"
          strokeWidth={14}
          strokeLinecap="round"
          opacity={smooth((m - 0.68) / 0.32)}
        />

        <g opacity={(1 - m) * smooth((frame - 34) / 20)}>
          <text
            x={LEFT}
            y={above(LEFT, m) - 44}
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={44}
            fill="#9660D8"
          >
            Ability
          </text>
        </g>
        <g opacity={(1 - m) * smooth((frame - 82) / 20)}>
          <text
            x={LEFT}
            y={below(LEFT, m) + 74}
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={44}
            fill="#FFF0B5"
          >
            Executive function
          </text>
        </g>
        <g opacity={smooth((frame - 158) / 22)}>
          <text
            x={LEFT}
            y={CENTRE - 46}
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={44}
            fill="#FFFDF8"
          >
            What everyone else sees
          </text>
        </g>
      </svg>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 920,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 108,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#FFFDF8",
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 32], ["0px 32px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        So the two cancel out.
      </Interactive.Div>

      <Interactive.Div
        name="Payoff"
        style={{
          position: "absolute",
          left: 90,
          top: 1560,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#FFF0B5",
          opacity: interpolate(frame, [162, 184], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [162, 192], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        You come out looking average. Average gets no help, and no questions.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
