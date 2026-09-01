import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../adhd/fonts";

const PITCH = 200;
const SLOTS = 6;
const TOP = 796;
// Five variants cycled by index, so the feed can scroll forever without the
// wrap point ever being visible.
const VARIANTS = [
  { accent: "#B0632C", bar: 250 },
  { accent: "#E9D6B4", bar: 190 },
  { accent: "#46453F", bar: 268 },
  { accent: "#B0632C", bar: 168 },
  { accent: "#E9D6B4", bar: 232 },
];

export const Doomscroll: React.FC = () => {
  const frame = useCurrentFrame();
  const scroll = frame * 3.4;
  const shift = scroll % PITCH;
  const base = Math.floor(scroll / PITCH);
  const mins = 107 + Math.floor(frame / 3.4);

  return (
    <AbsoluteFill name="Doomscroll" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          <clipPath id="doomscroll-screen">
            <rect x={348} y={TOP} width={384} height={928} rx={16} />
          </clipPath>
        </defs>

        <rect x={320} y={760} width={440} height={1000} rx={48} fill="#E9D6B4" />
        <rect x={348} y={TOP} width={384} height={928} rx={16} fill="#100C09" />

        <g clipPath="url(#doomscroll-screen)">
          {Array.from({ length: SLOTS + 1 }, (_, j) => {
            const v = VARIANTS[(j + base) % VARIANTS.length];
            const y = TOP + j * PITCH - shift;
            return (
              <g key={j} transform={`translate(0 ${y})`}>
                <circle cx={412} cy={44} r={22} fill={v.accent} />
                <rect x={448} y={30} width={v.bar} height={14} rx={7} fill="#35342E" />
                <rect x={448} y={54} width={140} height={14} rx={7} fill="#232620" />
                <rect x={380} y={84} width={320} height={82} rx={10} fill="#1F221C" />
              </g>
            );
          })}
        </g>

        {/* The phone's own clock, quietly getting later */}
        <text
          x={716}
          y={1688}
          textAnchor="end"
          fontFamily={slab}
          fontWeight={700}
          fontSize={34}
          fill="#63665D"
        >
          {`${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, "0")} am`}
        </text>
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
          fontSize: 92,
          lineHeight: 0.99,
          letterSpacing: -3,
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
        You stopped enjoying this an hour ago.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 600,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#E9D6B4",
          opacity: interpolate(frame, [42, 66], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [42, 74], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        You&rsquo;re still here because stopping takes a decision.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
