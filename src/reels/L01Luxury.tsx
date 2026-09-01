import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

// A wall across the frame. Two people have something to stand on. The rest
// don't. In the last beat the wall opens.
const Wall: React.FC<{
  open: number;
  wallColor: string;
  figColor: string;
  accent: string;
}> = ({ open, wallColor, figColor, accent }) => {
  const h = 380 * (1 - open);
  return (
    <g>
      <rect x={0} y={1762} width={1080} height={10} fill={wallColor} />

      {[
        { x: 140, lift: 0 },
        { x: 300, lift: 172 },
        { x: 452, lift: 0 },
        { x: 600, lift: 214 },
      ].map((p, i) => {
        // As the wall comes down the blocks go with it: no more haves and
        // have-nots, everyone back on the same ground.
        const lift = p.lift * (1 - open);
        return (
          <g key={i}>
            {p.lift ? (
              <rect
                x={p.x - 56}
                y={1762 - lift}
                width={112}
                height={lift}
                rx={8}
                fill={figColor}
                opacity={0.26 * (1 - open)}
              />
            ) : null}
            <g transform={`translate(${p.x} ${1653 - lift}) scale(1.55)`}>
              <Adult
                color={p.lift ? accent : figColor}
                armL={p.lift ? 132 - 120 * open : 12}
                armR={p.lift ? -132 + 120 * open : -12}
                legL={5}
                legR={-5}
                headTilt={p.lift ? -8 + 8 * open : 0}
              />
            </g>
          </g>
        );
      })}

      <rect x={708} y={1762 - h} width={46} height={h} fill={wallColor} />
      <g transform="translate(910 1653) scale(1.55)">
        <Adult color={accent} armL={12} armR={-12} legL={5} legR={-5} />
      </g>
    </g>
  );
};

const TheWall: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="The wall" style={{ backgroundColor: "#E9D6B4" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Wall open={0} wallColor="#191A17" figColor="#191A17" accent="#B0632C" />
      </svg>
      <Interactive.Div
        name="Hook"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#191A17",
          opacity: interpolate(frame, [0, 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 28], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Who gets diagnosed still depends on what you can afford.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const NotClinical: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Not a clinical fact" style={{ backgroundColor: "#191A17" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Wall open={0} wallColor="#E9D6B4" figColor="#E9D6B4" accent="#B0632C" />
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#FBFAF7",
          opacity: interpolate(frame, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        That is not a clinical fact.
      </Interactive.Div>
      <Interactive.Div
        name="Turn"
        style={{
          position: "absolute",
          left: 90,
          top: 540,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 68,
          lineHeight: 1.14,
          color: "#E0A458",
          opacity: interpolate(frame, [58, 82], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [58, 90], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        It is a distribution failure.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const PublicGood: React.FC = () => {
  const frame = useReelFrame();
  const open = smooth((frame - 34) / 60);
  return (
    <AbsoluteFill name="Public good" style={{ backgroundColor: "#B0632C" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Wall open={open} wallColor="#191A17" figColor="#191A17" accent="#191A17" />
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 110,
          lineHeight: 0.97,
          letterSpacing: -4,
          color: "#191A17",
          opacity: interpolate(frame, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        So we are a public good. Not a business.
      </Interactive.Div>
      <Interactive.Div
        name="Support"
        style={{
          position: "absolute",
          left: 90,
          top: 660,
          maxWidth: 780,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 54,
          lineHeight: 1.26,
          color: "#F7EFE3",
          opacity: interpolate(frame, [52, 76], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        We find the doctors who will assess you, check the training, and publish
        the list.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const L01Luxury: React.FC = () => (
  <AbsoluteFill name="L01 Not a luxury" style={{ backgroundColor: "#E9D6B4" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140} name="The wall">
        <TheWall />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={153} name="Not clinical">
        <NotClinical />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={129} name="Public good">
        <PublicGood />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={198} name="End card">
        <ReelEnd code="L01" line="The list is free to use." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
