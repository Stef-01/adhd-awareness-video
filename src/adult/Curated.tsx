import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";

const CARDS = [
  { y: 1010, label: "Understands adult ADHD", start: 28 },
  { y: 1210, label: "Understands twice exceptional", start: 58 },
  { y: 1410, label: "Will refer, not lecture", start: 88 },
  { y: 1610, label: "Listed by people who have been there", start: 118 },
];

export const Curated: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="The curated list" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {CARDS.map((c) => {
          const inn = smooth((frame - c.start) / 24);
          const tick = smooth((frame - (c.start + 16)) / 20);
          return (
            <g
              key={c.y}
              transform={`translate(${-60 + 60 * inn} ${c.y})`}
              opacity={inn}
            >
              <rect x={92} y={0} width={896} height={150} rx={20} fill="#24251F" />
              <circle cx={188} cy={75} r={44} fill="#E9D6B4" />
              <circle cx={188} cy={62} r={17} fill="#24251F" />
              <path
                d="M 160 100 A 30 30 0 0 1 216 100 Z"
                fill="#24251F"
              />
              <g transform={`translate(908 75) scale(${tick})`}>
                <circle cx={0} cy={0} r={38} fill="#B0632C" />
                <path
                  d="M -17 2 L -5 15 L 18 -13"
                  stroke="#191A17"
                  strokeWidth={9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
            </g>
          );
        })}
      </svg>

      {CARDS.map((c, i) => (
        <Interactive.Div
          key={c.y}
          name={`Card label ${i + 1}`}
          style={{
            position: "absolute",
            left: 356,
            top: c.y + 40,
            width: 470,
            fontFamily: grotesk,
            fontWeight: 700,
            fontSize: 40,
            lineHeight: 1.2,
            color: "#FBFAF7",
            opacity: interpolate(frame, [c.start + 20, c.start + 40], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {c.label}
        </Interactive.Div>
      ))}

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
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
          translate: interpolate(frame, [0, 32], ["0px 32px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        A curated list of doctors who get it.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 620,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.28,
          color: "#E9D6B4",
          opacity: interpolate(frame, [18, 42], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        GPs and specialists who understand adult ADHD &mdash; twice exceptional
        included.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
