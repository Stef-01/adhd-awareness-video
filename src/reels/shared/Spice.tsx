import { Easing, interpolate, useCurrentFrame } from "remotion";
import { grotesk, slab } from "../../adhd/fonts";
import { SPEED } from "./tempo";

/**
 * The mug from A01, hidden somewhere in every single reel. Small, low
 * contrast, never explained. People who watch a few will start looking for it.
 */
export const Mug: React.FC<{ x: number; y: number; color: string; scale?: number }> = ({
  x,
  y,
  color,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={0.22}>
    <rect x={-26} y={-30} width={52} height={58} rx={7} fill={color} />
    <rect x={-26} y={-30} width={52} height={11} rx={5} fill={color} />
    <path d="M 26 -16 A 15 15 0 0 1 26 12" stroke={color} strokeWidth={7} fill="none" />
  </g>
);

/** One of the logo's letters, drifting through the background. */
export const DriftLetter: React.FC<{
  letter: string;
  x: number;
  y: number;
  color: string;
  size?: number;
}> = ({ letter, x, y, color, size = 150 }) => {
  const frame = useCurrentFrame() * SPEED;
  return (
    <text
      x={x}
      y={y}
      fontFamily={slab}
      fontWeight={700}
      fontSize={size}
      fill={color}
      opacity={0.1}
      transform={`rotate(${Math.sin(frame * 0.06) * 7} ${x} ${y})`}
    >
      {letter}
    </text>
  );
};

/**
 * A word that lands harder than the rest of the line: overshoots in, with a
 * highlight bar swiping under it.
 */
export const Punch: React.FC<{
  children: React.ReactNode;
  at: number;
  color: string;
  bar: string;
  size?: number;
}> = ({ children, at, color, bar, size = 104 }) => {
  const frame = useCurrentFrame() * SPEED;
  return (
    <span style={{ position: "relative", display: "inline-block", color }}>
      <span
        style={{
          display: "inline-block",
          fontSize: size,
          scale: `${interpolate(frame, [at, at + 26], [0.78, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.7, 0.5, 1),
          })}`,
        }}
      >
        {children}
      </span>
      <span
        style={{
          position: "absolute",
          left: 0,
          bottom: size * 0.08,
          height: size * 0.13,
          backgroundColor: bar,
          zIndex: -1,
          width: interpolate(frame, [at + 12, at + 34], ["0%", "104%"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      />
    </span>
  );
};

/** Small app-style chrome used by the format-parody reels. */
export const Badge: React.FC<{ x: number; y: number; n: number; fill: string; text: string }> = ({
  x,
  y,
  n,
  fill,
  text,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={0} cy={0} r={34} fill={fill} />
    <text
      x={0}
      y={13}
      textAnchor="middle"
      fontFamily={grotesk}
      fontWeight={800}
      fontSize={34}
      fill={text}
    >
      {n}
    </text>
  </g>
);
