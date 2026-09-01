import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../fonts";
import { Kid } from "../graphics/Kid";
import { smooth } from "../graphics/motion";

export const Playground: React.FC = () => {
  const frame = useCurrentFrame();
  const settle = smooth(frame / 30);
  const swing = Math.sin(frame * 0.1) * 30 * settle;
  const hang = Math.sin(frame * 0.12) * settle;
  const run = -250 + frame * 5.4;
  const stride = Math.sin(frame * 0.34);

  return (
    <AbsoluteFill name="Playground scene" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={0} y={1740} width={1080} height={14} fill="#191A17" />

        {/* Swing set */}
        <g>
          <rect x={112} y={1080} width={18} height={664} fill="#191A17" />
          <rect x={452} y={1080} width={18} height={664} fill="#191A17" />
          <rect x={98} y={1064} width={386} height={20} rx={10} fill="#191A17" />
          <g transform={`rotate(${swing} 291 1078)`}>
            <rect x={286} y={1078} width={11} height={352} fill="#191A17" />
            <rect x={222} y={1430} width={138} height={20} rx={8} fill="#191A17" />
            <g transform="translate(291 1396) scale(2.1)">
              <Kid
                color="#B0632C"
                armL={158}
                armR={-158}
                legL={-82 + swing * 0.6}
                legR={-62 + swing * 0.6}
                headTilt={-swing * 0.3}
              />
            </g>
          </g>
        </g>

        {/* Monkey bars */}
        <g>
          <rect x={636} y={1110} width={18} height={634} fill="#191A17" />
          <rect x={982} y={1110} width={18} height={634} fill="#191A17" />
          <rect x={624} y={1094} width={388} height={20} rx={10} fill="#191A17" />
          <rect x={706} y={1114} width={16} height={16} rx={8} fill="#191A17" />
          <rect x={810} y={1114} width={16} height={16} rx={8} fill="#191A17" />
          <rect x={914} y={1114} width={16} height={16} rx={8} fill="#191A17" />
          <g transform={`translate(${812 + hang * 30} 1266) scale(2.1)`}>
            <Kid
              color="#191A17"
              armL={170}
              armR={-138}
              legL={-46 + hang * 54}
              legR={22 - hang * 54}
              lean={hang * 5}
            />
          </g>
        </g>

        {/* Kid running with a footy */}
        <g transform={`translate(${run} ${1612 + Math.abs(stride) * 10}) scale(2.4)`}>
          <Kid
            color="#191A17"
            armL={48 + stride * 34}
            armR={-48 - stride * 34}
            legL={-30 * stride}
            legR={30 * stride}
            lean={9}
          />
          <ellipse
            cx={54}
            cy={-4}
            rx={26}
            ry={17}
            fill="#B0632C"
            transform={`rotate(${-24 + stride * 30} 54 -4)`}
          />
        </g>
      </svg>

      <Interactive.Div
        name="Quote one"
        style={{
          position: "absolute",
          left: 84,
          top: 250,
          maxWidth: 720,
          backgroundColor: "#191A17",
          color: "#E9D6B4",
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.18,
          paddingTop: 32,
          paddingBottom: 32,
          paddingLeft: 40,
          paddingRight: 40,
          borderRadius: 44,
          borderBottomLeftRadius: 4,
          opacity: interpolate(frame, [6, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [6, 28], [0.7, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            output: "perceptual-scale",
          }),
          rotate: interpolate(frame, [6, 28], ["-6deg", "-2deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        &ldquo;He never stops. Ever.&rdquo;
      </Interactive.Div>

      <Interactive.Div
        name="Quote two"
        style={{
          position: "absolute",
          right: 84,
          top: 468,
          maxWidth: 760,
          backgroundColor: "#B0632C",
          color: "#FBFAF7",
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.18,
          paddingTop: 32,
          paddingBottom: 32,
          paddingLeft: 40,
          paddingRight: 40,
          borderRadius: 44,
          borderBottomRightRadius: 4,
          opacity: interpolate(frame, [40, 54], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [40, 62], [0.7, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            output: "perceptual-scale",
          }),
          rotate: interpolate(frame, [40, 62], ["7deg", "2.5deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        &ldquo;She&rsquo;s away with the fairies.&rdquo;
      </Interactive.Div>

      <Interactive.Div
        name="Quote three"
        style={{
          position: "absolute",
          left: 84,
          top: 730,
          maxWidth: 700,
          backgroundColor: "#191A17",
          color: "#E9D6B4",
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.18,
          paddingTop: 32,
          paddingBottom: 32,
          paddingLeft: 40,
          paddingRight: 40,
          borderRadius: 44,
          borderBottomLeftRadius: 4,
          opacity: interpolate(frame, [76, 90], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [76, 98], [0.7, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            output: "perceptual-scale",
          }),
          rotate: interpolate(frame, [76, 98], ["-8deg", "-3deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        &ldquo;Just sit still, please!&rdquo;
      </Interactive.Div>
    </AbsoluteFill>
  );
};
