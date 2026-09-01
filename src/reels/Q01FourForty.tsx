import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "Q01";

// 4:40pm. The kitchen. Everything is annoying and you do not know why.
const Kitchen: React.FC<{ tense: number; scene: number; label: string }> = ({
  tense,
  scene,
  label,
}) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={0} y={1716} width={1080} height={9} fill={w.ink} opacity={0.35} />
      <rect x={120} y={1520} width={840} height={22} rx={11} fill={w.ink} opacity={0.5} />
      <g transform={`translate(560 1608) scale(2.5)`}>
        <Adult
          color={w.ink}
          armL={14 + tense * 26}
          armR={-14 - tense * 26}
          legL={5}
          legR={-5}
          headTilt={-tense * 8}
          lean={tense * 3}
        />
      </g>
      {/* the little spikes of irritation */}
      {[0, 1, 2, 3, 4].map((i) => {
        const a = -1.5 + i * 0.44;
        const r = 190 + tense * 66;
        return (
          <line
            key={i}
            x1={560 + Math.cos(a) * (r - 46)}
            y1={1430 + Math.sin(a) * (r - 46)}
            x2={560 + Math.cos(a) * r}
            y2={1430 + Math.sin(a) * r}
            stroke={w.accent}
            strokeWidth={11}
            strokeLinecap="round"
            opacity={tense}
          />
        );
      })}
      <text x={130} y={1258} fontFamily={slab} fontWeight={700} fontSize={88} fill={w.accent}>
        {label}
      </text>
      <text x={130} y={1310} fontFamily={grotesk} fontWeight={600} fontSize={34} fill={w.dim}>
        last ate: yesterday
      </text>
    </g>
  );
};

const Furious: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Furious" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Kitchen tense={smooth((frame - 30) / 70)} scene={0} label="4:40 pm" />
      </svg>
      <Headline color={w.ink} size={104}>It is 4:40 and everything is annoying you.</Headline>
    </AbsoluteFill>
  );
};

const NotHungry: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Not hungry" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Kitchen tense={1} scene={1} label="4:41 pm" />
      </svg>
      <Headline color={w.ink} size={94}>You are not hungry. You have not been hungry all day.</Headline>
      <Whisper color={w.soft} at={70} top={700} size={52}>
        You snapped at someone for nothing about an hour ago.
      </Whisper>
    </AbsoluteFill>
  );
};

const NotABadPerson: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Not a bad person" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={100} top={410}>You are not a bad person at five o&rsquo;clock.</Headline>
      <Sub color={w.soft} at={38} top={760} size={56}>
        You are someone whose body never sent the signal. It is one of the most
        common things people describe, and one of the least often asked about.
      </Sub>
    </AbsoluteFill>
  );
};

export const Q01FourForty: React.FC = () => (
  <AbsoluteFill name="Q01 Four forty" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={154} name="Furious"><Furious /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={162} name="Not hungry"><NotHungry /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={150} name="Not a bad person"><NotABadPerson /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={208} name="End card">
        <ReelEnd code={C} line="Tell them the unglamorous parts too." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
