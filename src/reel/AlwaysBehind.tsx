import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";

export const AlwaysBehind: React.FC = () => {
  const frame = useCurrentFrame();
  const settle = smooth(frame / 26);
  const gait = Math.sin(frame * 0.42) * settle;
  // Identical tread marks on a modulo loop: seamless, no wrap to hide.
  const tread = (frame * 5.2) % 92;

  return (
    <AbsoluteFill name="Always behind" style={{ backgroundColor: "#B0632C" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          <clipPath id="behind-belt">
            <rect x={150} y={1610} width={780} height={62} rx={31} />
          </clipPath>
        </defs>

        <g transform={`translate(540 1449) scale(2.3)`}>
          <Adult
            color="#191A17"
            armL={54 + gait * 30}
            armR={-54 - gait * 30}
            legL={-28 * gait}
            legR={28 * gait}
            lean={9}
            headTilt={-4}
          />
        </g>

        <rect x={150} y={1610} width={780} height={62} rx={31} fill="#191A17" />
        <g clipPath="url(#behind-belt)">
          {Array.from({ length: 11 }, (_, i) => (
            <rect
              key={i}
              x={150 + i * 92 - tread}
              y={1610}
              width={30}
              height={62}
              fill="#B0632C"
              opacity={0.32}
            />
          ))}
        </g>
        <rect x={168} y={1672} width={44} height={112} rx={14} fill="#191A17" />
        <rect x={868} y={1672} width={44} height={112} rx={14} fill="#191A17" />
        <rect x={868} y={1370} width={30} height={250} rx={12} fill="#191A17" />
        <rect x={806} y={1352} width={154} height={28} rx={14} fill="#191A17" />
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
          color: "#191A17",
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
        Behind. Even on a good day.
      </Interactive.Div>

      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 560,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.28,
          color: "#F7EFE3",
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
        Cross one thing off and two appear. You have been catching up since
        roughly 2014.
      </Interactive.Div>

      <Interactive.Div
        name="Punchline"
        style={{
          position: "absolute",
          left: 90,
          top: 900,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 76,
          lineHeight: 1.06,
          letterSpacing: -2,
          color: "#191A17",
          opacity: interpolate(frame, [112, 136], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [112, 144], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Sprinting, and the floor moves with you.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
