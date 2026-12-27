import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../../adhd/fonts";
import { smooth } from "../../adhd/graphics/motion";
import { wayFor } from "./colorway";
import { ReelEnd } from "./ReelEnd";
import { useReelFrame } from "./tempo";
import { Headline, Sub, Whisper } from "./Type";

const CX = 540, CY = 1392, R = 366;

export type WheelSpec = {
  code: string;
  wedges: string[];
  lands: number;
  hook: string;
  landed: string;
  whisper: string;
  closeHead: string;
  closeSub: string;
  endLine: string;
};

/**
 * One prize wheel, many reels. Swap the wedge list and the copy and it is a
 * different piece with no new design work.
 */
export const WheelReel: React.FC<{ spec: WheelSpec }> = ({ spec }) => {
  const { code, wedges, lands } = spec;
  const STEP = 360 / wedges.length;
  const FINAL = ((360 * 4 - (lands * STEP + STEP / 2)) % 360 + 360) % 360;
  const angleAt = (t: number) =>
    (1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 5)) *
    (360 * 4 - (lands * STEP + STEP / 2));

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
    const w = wayFor(code, scene);
    return (
      <g>
        <g transform={`rotate(${angleAt(spin)} ${CX} ${CY})`}>
          {wedges.map((label, i) => {
            const midDeg = (i + 0.5) * STEP - 90;
            const mid = (midDeg * Math.PI) / 180;
            const hit = i === lands && won > 0;
            const eff = (FINAL + midDeg + 360) % 360;
            const flip = eff > 90 && eff < 270;
            const dark = i % 2 === 0;
            return (
              <g key={label}>
                <path
                  d={arc(i)}
                  fill={hit ? w.accent : dark ? "#2B193D" : "#FFFDF8"}
                  stroke={w.accent}
                  strokeWidth={5}
                />
                <text
                  x={CX + Math.cos(mid) * R * 0.62}
                  y={CY + Math.sin(mid) * R * 0.62 + 11}
                  textAnchor="middle"
                  fontFamily={grotesk}
                  fontWeight={700}
                  fontSize={wedges.length > 8 ? 26 : 30}
                  fill={hit || !dark ? "#2B193D" : "#FFFDF8"}
                  transform={
                    // The winner is the one word that has to be legible, so it
                    // counter-rotates and stays level under the pointer.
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
    const w = wayFor(code, 0);
    return (
      <AbsoluteFill name="Spinning" style={{ backgroundColor: w.base }}>
        <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <Wheel spin={smooth((frame - 16) / 150)} won={0} scene={0} />
        </svg>
        <Headline color={w.ink} size={104}>{spec.hook}</Headline>
      </AbsoluteFill>
    );
  };

  const Landed: React.FC = () => {
    const frame = useReelFrame();
    const w = wayFor(code, 1);
    return (
      <AbsoluteFill name="Landed" style={{ backgroundColor: w.base }}>
        <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <Wheel spin={1} won={smooth((frame - 14) / 24)} scene={1} />
        </svg>
        <Headline color={w.ink} size={100}>{spec.landed}</Headline>
        <Whisper color={w.soft} at={56} top={600} size={48}>
          {spec.whisper}
        </Whisper>
      </AbsoluteFill>
    );
  };

  const Close: React.FC = () => {
    const w = wayFor(code, 2);
    return (
      <AbsoluteFill name="Close" style={{ backgroundColor: w.base }}>
        <Headline color={w.ink} size={106} top={410}>{spec.closeHead}</Headline>
        <Sub color={w.soft} at={34} top={720} size={58}>
          {spec.closeSub}
        </Sub>
      </AbsoluteFill>
    );
  };

  return (
    <AbsoluteFill name={`Wheel ${code}`} style={{ backgroundColor: wayFor(code, 0).base }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={182} name="Spinning"><Spinning /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
        <TransitionSeries.Sequence durationInFrames={168} name="Landed"><Landed /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
        <TransitionSeries.Sequence durationInFrames={150} name="Close"><Close /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
        <TransitionSeries.Sequence durationInFrames={214} name="End card">
          <ReelEnd code={code} line={spec.endLine} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

export const WHEEL_TOTAL = 182 + 168 + 150 + 214 - 18;
