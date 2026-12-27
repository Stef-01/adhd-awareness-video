import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../fonts";
import { loopFade } from "../graphics/motion";

const GEAR = [
  { x: 150, speed: 4.2, offset: 0, spin: 0.7, kind: "hat" },
  { x: 380, speed: 3.4, offset: 320, spin: -0.55, kind: "lunchbox" },
  { x: 610, speed: 4.7, offset: 140, spin: 0.9, kind: "bottle" },
  { x: 840, speed: 3.8, offset: 480, spin: -0.8, kind: "jumper" },
  { x: 990, speed: 4.5, offset: 620, spin: 1.05, kind: "reader" },
];

export const SignLoses: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Sign: loses everything" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {GEAR.map((g) => {
          const t = ((frame * g.speed + g.offset) % 1000) / 1000;
          return (
            <g
              key={g.kind}
              transform={`translate(${g.x} ${1040 + t * 990}) rotate(${
                frame * g.spin
              }) scale(1.7)`}
              opacity={loopFade(t, 0.16)}
            >
              {g.kind === "hat" ? (
                <g>
                  <ellipse cx={0} cy={16} rx={68} ry={20} fill="#FFF0B5" />
                  <path d="M -38 16 A 38 40 0 0 1 38 16 Z" fill="#FFF0B5" />
                  <rect x={-38} y={4} width={76} height={12} fill="#9660D8" />
                </g>
              ) : null}
              {g.kind === "lunchbox" ? (
                <g>
                  <rect x={-52} y={-34} width={104} height={72} rx={12} fill="#FFF0B5" />
                  <rect x={-18} y={-52} width={36} height={20} rx={9} fill="#FFF0B5" />
                  <rect x={-52} y={-6} width={104} height={10} fill="#9660D8" />
                </g>
              ) : null}
              {g.kind === "bottle" ? (
                <g>
                  <rect x={-24} y={-40} width={48} height={92} rx={14} fill="#FFF0B5" />
                  <rect x={-14} y={-58} width={28} height={22} rx={7} fill="#9660D8" />
                </g>
              ) : null}
              {g.kind === "jumper" ? (
                <g>
                  <rect x={-40} y={-32} width={80} height={78} rx={14} fill="#9660D8" />
                  <rect x={-72} y={-30} width={34} height={26} rx={12} fill="#9660D8" />
                  <rect x={38} y={-30} width={34} height={26} rx={12} fill="#9660D8" />
                </g>
              ) : null}
              {g.kind === "reader" ? (
                <g>
                  <rect x={-46} y={-32} width={92} height={68} rx={8} fill="#FFF0B5" />
                  <rect x={-6} y={-32} width={10} height={68} fill="#2B193D" />
                </g>
              ) : null}
            </g>
          );
        })}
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
          color: "#FFF0B5",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Sign 02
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
          color: "#FFFDF8",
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
        Hat. Jumper. Lunchbox. Gone by Friday.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 800,
          maxWidth: 860,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 50,
          lineHeight: 1.3,
          color: "#FFF0B5",
          opacity: interpolate(frame, [30, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Not carelessness. Their working memory keeps dropping things.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
