import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Y12 — run the two-day test on yourself.
 *
 * The same desk twice, side by side, one in silence and one in headphones, with
 * a tally counter running under each. They tick asynchronously for the whole
 * reel and neither is highlighted. At the end both stop and the numbers sit
 * there. We do not say which is better.
 *
 * THE FINAL NUMBERS ARE ELEVEN AND TWELVE, and that is a decision, not a
 * default. Any clear gap would be a verdict — a low number under "headphones"
 * endorses headphones, and a low number under "silence" endorses silence, and
 * the whole finding is that the direction reverses by person. One apart says
 * nothing, and the caption under both says "one person, two days" so it cannot
 * be mistaken for a result either way.
 *
 * DO NOT SAY, from the slate: "everyone should try this." It made non-ADHD
 * controls measurably worse, and the end card says so rather than burying it.
 *
 * FOR THE CAPTION: the mechanism story is collapsing too — a plain pure tone
 * works as well as noise, which undercuts the stochastic-resonance explanation
 * everyone repeats.
 */

/** Irregular on purpose. Two counters on a shared clock would read as staged. */
const LEFT_TICKS = [70, 96, 138, 152, 194, 226, 240, 278, 300, 334, 356];
const RIGHT_TICKS = [62, 88, 104, 146, 168, 182, 216, 250, 268, 292, 320, 348];

const Panel: React.FC<{
  x: number;
  label: string;
  ticks: number[];
  phones: boolean;
}> = ({ x, label, ticks, phones }) => {
  const frame = useReelFrame();
  const n = ticks.filter((t) => frame >= t).length;
  const flash = ticks.some((t) => frame >= t && frame < t + 5) ? 1 : 0;

  return (
    <g>
      <rect x={x} y={1040} width={425} height={740} rx={16} fill={T.paper} stroke={T.line} strokeWidth={3} />
      <text
        x={x + 212}
        y={1104}
        textAnchor="middle"
        fontFamily={grotesk}
        fontWeight={600}
        fontSize={22}
        letterSpacing={5}
        fill={T.muted}
      >
        {label}
      </text>

      {/* Same desk, same person, same task. Only the headphones differ. */}
      <rect x={x + 92} y={1210} width={240} height={16} rx={8} fill={T.slate} />
      <rect x={x + 158} y={1146} width={108} height={70} rx={8} fill={T.ink} />
      <circle cx={x + 212} cy={1288} r={40} fill={T.ink} />
      {phones && (
        <path
          d={`M ${x + 164} 1288 A 48 48 0 0 1 ${x + 260} 1288`}
          fill="none"
          stroke={T.ember}
          strokeWidth={13}
          strokeLinecap="round"
        />
      )}

      <text
        x={x + 212}
        y={1470}
        textAnchor="middle"
        fontFamily={slab}
        fontWeight={700}
        fontSize={124}
        fill={flash ? T.ember : T.ink}
      >
        {n}
      </text>
      <text
        x={x + 212}
        y={1520}
        textAnchor="middle"
        fontFamily={grotesk}
        fontWeight={500}
        fontSize={24}
        fill={T.muted}
      >
        interruptions
      </text>

      {/* Gate tallies, four and a stroke through. */}
      {Array.from({ length: n }, (_, i) => {
        const g = Math.floor(i / 5);
        const k = i % 5;
        const gx = x + 56 + g * 108;
        const gy = 1600 + Math.floor(g / 3) * 90;
        return k === 4 ? (
          <line
            key={i}
            x1={gx - 8}
            y1={gy + 58}
            x2={gx + 76}
            y2={gy + 6}
            stroke={T.ink}
            strokeWidth={7}
            strokeLinecap="round"
          />
        ) : (
          <line
            key={i}
            x1={gx + k * 18}
            y1={gy}
            x2={gx + k * 18}
            y2={gy + 64}
            stroke={T.ink}
            strokeWidth={7}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};

const TheTest: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 24);

  return (
    <AbsoluteFill name="The test" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <Panel x={110} label="SILENCE" ticks={LEFT_TICKS} phones={false} />
          <Panel x={545} label="HEADPHONES" ticks={RIGHT_TICKS} phones />
          <text
            x={540}
            y={1846}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={28}
            fill={T.muted}
          >
            one person, two days
          </text>
        </g>
      </svg>

      <Copy>
        <Beat color={T.ink} size={84}>
          Pink noise helps people with ADHD and hurts everyone else.
        </Beat>
        <Sub at={300} color={T.bronze}>
          13 studies, 335 people: g = 0.249 in ADHD, and negative effects in
          people without it.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const ItSplitsAgain: React.FC = () => (
  <AbsoluteFill name="It splits again" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        And inside ADHD, it splits again.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        In one clinical sample the inattentive presentation benefited and the
        hyperactive-impulsive presentation got worse.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Y12TwoDayTest: React.FC = () => (
  <AbsoluteFill name="Y12 Run the two-day test on yourself" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={300} name="The test">
        <TheTest />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="It splits again">
        <ItSplitsAgain />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Y12"
          line="Two days, one task, same time of day. Count."
          signature="We are not telling you which side won. It made people without ADHD worse, so this is not advice for everyone."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
