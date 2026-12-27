import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../fonts";
import { Kid } from "../graphics/Kid";
import { smooth } from "../graphics/motion";

export const CardMovement: React.FC = () => {
  const frame = useCurrentFrame();
  const wig = Math.sin(frame * 0.24) * smooth(frame / 20);

  return (
    <AbsoluteFill
      name="Section card: movement"
      style={{
        backgroundColor: "#D4BCFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
      }}
    >
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g transform={`translate(760 ${1568 + Math.abs(wig) * 14}) scale(3.4)`}>
          <Kid
            color="#2B193D"
            armL={24 + wig * 30}
            armR={-24 - wig * 30}
            legL={10 - wig * 14}
            legR={-10 + wig * 14}
            headTilt={wig * 7}
          />
        </g>
      </svg>

      <Interactive.Div
        name="Numeral"
        style={{
          fontFamily: slab,
          fontWeight: 700,
          fontSize: 300,
          lineHeight: 0.9,
          color: "#4F3076",
          opacity: interpolate(frame, [0, 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 24], ["-70px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        02
      </Interactive.Div>

      <Interactive.Div
        name="Section name"
        style={{
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 84,
          lineHeight: 1,
          letterSpacing: -3,
          color: "#2B193D",
          opacity: interpolate(frame, [10, 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [10, 34], ["-70px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Movement &amp; impulse
      </Interactive.Div>
    </AbsoluteFill>
  );
};
