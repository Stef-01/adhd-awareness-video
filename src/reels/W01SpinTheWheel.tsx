import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "W01";
const CX = 540, CY = 1392, R = 366;
const WEDGES = [
  "parking fine",
  "rego expired",
  "mouldy fridge",
  "gas cut off",
  "library fine",
  "missed dentist",
  "late fee",
  "the form",
];
const STEP = 360 / WEDGES.length;
const LANDS = 3; // gas cut off
// Where the wheel actually comes to rest, so labels can be flipped to read the
// right way up at the end rather than in their unrotated positions.
const FINAL = ((360 * 4 - (LANDS * STEP + STEP / 2)) % 360 + 360) % 360;

// Four full turns, easing hard into the wedge that was always going to win.
const angleAt = (t: number) => {
  const e = 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 5);
  const target = 360 * 4 - (LANDS * STEP + STEP / 2);
  return e * target;
};

const arc = (i: number) => {
  const a0 = ((i * STEP - 90) * Math.PI) / 180;
  const a1 = (((i + 1) * STEP - 90) * Math.PI) / 180;
  return `M ${CX} ${CY} L ${CX + R * Math.cos(a0)} ${CY + R * Math.sin(a0)} A ${R} ${R} 0 0 1 ${
    CX + R * Math.cos(a1)
  } ${CY + R * Math.sin(a1)} Z`;
};

const Wheel: React.FC<{ spin: number; won: number; scene: number }> = ({
  spin,
  won,
  scene,
}) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <g transform={`rotate(${angleAt(spin)} ${CX} ${CY})`}>
        {WEDGES.map((label, i) => {
          const midDeg = (i + 0.5) * STEP - 90;
          const mid = midDeg * (Math.PI / 180);
          const hit = i === LANDS && won > 0;
          const eff = (FINAL + midDeg + 360) % 360;
          const flip = eff > 90 && eff < 270;
          const dark = i % 2 === 0;
          return (
            <g key={label}>
              <path
                d={arc(i)}
                fill={hit ? w.accent : dark ? "#191A17" : "#FBFAF7"}
                stroke={w.accent}
                strokeWidth={5}
              />
              <text
                x={CX + Math.cos(mid) * R * 0.62}
                y={CY + Math.sin(mid) * R * 0.62 + 12}
                textAnchor="middle"
                fontFamily={grotesk}
                fontWeight={700}
                fontSize={30}
                fill={hit || !dark ? "#191A17" : "#FBFAF7"}
                transform={
                  hit
                    ? `rotate(${-angleAt(spin)} ${
                        CX + Math.cos(mid) * R * 0.62
                      } ${CY + Math.sin(mid) * R * 0.62})`
                    : `rotate(${midDeg + (flip ? 180 : 0)} ${
                        CX + Math.cos(mid) * R * 0.62
                      } ${CY + Math.sin(mid) * R * 0.62})`
                }
              >
                {label}
              </text>
            </g>
          );
        })}
      </g>
      <circle cx={CX} cy={CY} r={R + 16} fill="none" stroke={w.accent} strokeWidth={12} />
      <circle cx={CX} cy={CY} r={54} fill={w.base} stroke={w.accent} strokeWidth={10} />
      <path
        d={`M ${CX - 34} ${CY - R - 44} L ${CX + 34} ${CY - R - 44} L ${CX} ${CY - R + 26} Z`}
        fill={w.accent}
        stroke={w.ink}
        strokeWidth={6}
      />
    </g>
  );
};

const Spinning: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Spinning" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Wheel spin={smooth((frame - 16) / 150)} won={0} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>Let us find out what today&rsquo;s one is.</Headline>
    </AbsoluteFill>
  );
};

const Landed: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Landed" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Wheel spin={1} won={smooth((frame - 14) / 24)} scene={1} />
      </svg>
      <Headline color={w.ink} size={104}>Gas. Disconnected this morning.</Headline>
      <Whisper color={w.soft} at={56} top={600} size={48}>
        You had the money. You have had the money the whole time.
      </Whisper>
    </AbsoluteFill>
  );
};

const NeverNothing: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Never nothing" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={112} top={410}>There is always one.</Headline>
      <Sub color={w.soft} at={34} top={690} size={58}>
        Some weeks it is the fridge. Some weeks it is a fine in the mail. It is
        never actually nothing, and it is never actually about money.
      </Sub>
    </AbsoluteFill>
  );
};

export const W01SpinTheWheel: React.FC = () => (
  <AbsoluteFill name="W01 Spin the wheel" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={182} name="Spinning"><Spinning /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={168} name="Landed"><Landed /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={150} name="Never nothing"><NeverNothing /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="It is a tax, not a personality." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
