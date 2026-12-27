import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const DRAINS = ["eye contact", "the right tone", "not interrupting", "reading the room", "seeming fine"];

const Battery: React.FC<{ level: number; shell: string; empty: string }> = ({
  level,
  shell,
  empty,
}) => (
  <g>
    <rect x={150} y={1180} width={740} height={230} rx={30} fill="none" stroke={shell} strokeWidth={16} />
    <rect x={898} y={1252} width={34} height={86} rx={10} fill={shell} />
    <rect x={182} y={1212} width={676} height={166} rx={14} fill={empty} opacity={0.22} />
    <rect
      x={182}
      y={1212}
      width={676 * level}
      height={166}
      rx={14}
      fill={level < 0.25 ? "#9660D8" : shell}
    />
  </g>
);

const FullTank: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Full tank" style={{ backgroundColor: "#FFF0B5" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Battery level={smooth((frame - 20) / 34)} shell="#2B193D" empty="#2B193D" />
        <text x={540} y={1520} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={44} fill="#4F3076" opacity={smooth((frame - 50) / 26)}>
          8:00 am
        </text>
      </svg>
      <Interactive.Div
        name="Hook"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 108, lineHeight: 0.98,
          letterSpacing: -4, color: "#2B193D",
          opacity: interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 28], ["0px 28px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Holding it together all day is the work.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const Draining: React.FC = () => {
  const frame = useReelFrame();
  const used = Math.min(5, Math.floor(Math.max(0, (frame - 14) / 30)));
  return (
    <AbsoluteFill name="Draining" style={{ backgroundColor: "#2B193D" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Battery level={Math.max(0.05, 1 - used * 0.19)} shell="#FFF0B5" empty="#FFF0B5" />
        {DRAINS.map((d, i) => {
          const on = smooth((frame - (14 + i * 30)) / 20);
          return (
            <g key={d} opacity={on} transform={`translate(0 ${(1 - on) * -20})`}>
              <rect x={150} y={1490 + i * 74} width={480} height={58} rx={29} fill="#3C2854" />
              <text x={186} y={1530 + i * 74} fontFamily={grotesk} fontWeight={700} fontSize={34} fill="#FFF0B5">
                {d}
              </text>
              <text x={666} y={1530 + i * 74} fontFamily={grotesk} fontWeight={700} fontSize={34} fill="#D4BCFF">
                &minus;19%
              </text>
            </g>
          );
        })}
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#FFFDF8",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        None of this shows up on anyone else&rsquo;s meter.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const NothingLeft: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Nothing left" style={{ backgroundColor: "#D4BCFF" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Battery level={0.05} shell="#2B193D" empty="#2B193D" />
        <text x={540} y={1520} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={44} fill="#25123A">
          5:30 pm
        </text>
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#2B193D",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Then you get home and get called lazy.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const J04Battery: React.FC = () => (
  <AbsoluteFill name="J04 The energy nobody sees" style={{ backgroundColor: "#FFF0B5" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={126} name="Full tank"><FullTank /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={161} name="Draining"><Draining /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={113} name="Nothing left"><NothingLeft /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code="J04" line="Masking is work. It should count." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
