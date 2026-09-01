import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * S08 — three years behind, and invisible on a scan. T1 finding, T2 correction.
 *
 * Device: diptych. The first panel is the finding everybody has seen: two
 * development curves, identical in shape, one offset three years. The second
 * is the correction: two brains from the same study, and an unanswerable
 * *which one*. Both are true and the reel needs both.
 *
 * DO NOT SAY, from the slate: nothing over a glowing rotating brain — that
 * image is the lie. So the brains here are flat, grey, static and slightly
 * dull, which is what a real structural difference of d = 0.15 looks like.
 */

const X0 = 130;
const X1 = 950;
const BASE = 1660;
const HEIGHT = 330;

/** Cortical thickness against age, 5 to 16. Same shape, one shifted right. */
const curve = (peak: number) => {
  const pts: string[] = [];
  for (let age = 5; age <= 16; age += 0.25) {
    const x = X0 + ((age - 5) / 11) * (X1 - X0);
    const y = BASE - HEIGHT * Math.exp(-((age - peak) ** 2) / (2 * 2.2 ** 2));
    pts.push(`${x},${y}`);
  }
  return pts.join(" ");
};

const TheCurves: React.FC = () => {
  const frame = useReelFrame();
  const drawn = smooth((frame - 40) / 150);
  const len = (X1 - X0) * 1.6;

  return (
    <AbsoluteFill name="The curves" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={X0} y={BASE} width={X1 - X0} height={5} rx={2} fill={T.slate} />

        {[
          { peak: 7.5, colour: T.grey, label: "control · peak 7.5" },
          { peak: 10.5, colour: T.band, label: "ADHD · peak 10.5" },
        ].map((c, i) => (
          <g key={c.label}>
            <polyline
              points={curve(c.peak)}
              fill="none"
              stroke={c.colour}
              strokeWidth={9}
              strokeLinecap="round"
              strokeDasharray={len}
              strokeDashoffset={(1 - drawn) * len}
            />
            <text
              x={X0}
              y={1734 + i * 46}
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={32}
              fill={c.colour}
              opacity={smooth((frame - 150 - i * 20) / 24)}
            >
              {c.label}
            </text>
          </g>
        ))}

        <Mug x={996} y={1866} color={T.slate} scale={0.58} />
      </svg>

      <Copy>
        <Beat color={T.paper}>The cortex gets there. It is about three years late.</Beat>
      </Copy>
    </AbsoluteFill>
  );
};

/**
 * Flat, grey, still, and slightly dull — deliberately not the glowing rotating
 * render people have been shown. A first pass drew these as plain circles and
 * the "which one" read as a quiz about two discs, so the outline is a cerebrum
 * with a cerebellum and a stem: recognisable, and completely unexciting.
 */
const Brain: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x + 190} y={1418} width={26} height={54} rx={13} fill={T.axis} transform={`rotate(12 ${x + 203} 1418)`} />
    <circle cx={x + 232} cy={1424} r={34} fill={T.axis} />
    <path
      d={`M ${x + 10} 1370
          C ${x} 1300, ${x + 30} 1246, ${x + 90} 1232
          C ${x + 150} 1218, ${x + 230} 1230, ${x + 262} 1272
          C ${x + 292} 1314, ${x + 284} 1382, ${x + 236} 1412
          C ${x + 190} 1440, ${x + 110} 1440, ${x + 60} 1420
          C ${x + 30} 1408, ${x + 14} 1392, ${x + 10} 1370 Z`}
      fill={T.axis}
    />
    {[0, 1, 2].map((r) => (
      <path
        key={r}
        d={`M ${x + 44} ${1300 + r * 44} q 46 -22 92 0 q 46 22 92 0`}
        fill="none"
        stroke={T.stone}
        strokeWidth={7}
        strokeLinecap="round"
      />
    ))}
  </g>
);

const WhichOne: React.FC = () => {
  const frame = useReelFrame();
  // 52 reel frames a cycle is a 1.2s pulse — a question mark waiting, not a
  // strobe.
  const pulse = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(frame * 0.12));
  const labelled = smooth((frame - 180) / 26);

  return (
    <AbsoluteFill name="Which one" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={smooth((frame - 20) / 28)}>
          <Brain x={110} />
          <Brain x={550} />
        </g>

        <text
          x={540}
          y={1400}
          textAnchor="middle"
          fontFamily={slab}
          fontWeight={700}
          fontSize={110}
          fill={T.ember}
          opacity={pulse * (1 - labelled)}
        >
          ?
        </text>

        {/* Both get the same label, at the same moment. That is the reveal. */}
        {[250, 690].map((cx) => (
          <text
            key={cx}
            x={cx}
            y={1600}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={40}
            fill={T.bronze}
            opacity={labelled}
          >
            could be either
          </text>
        ))}
      </svg>

      <Copy>
        <Beat color={T.ink}>Which one has ADHD?</Beat>
        <Sub at={214} color={T.bronze}>
          You cannot tell. Neither can the scan.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const BothAreTrue: React.FC = () => (
  <AbsoluteFill name="Both are true" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        Two people with the same diagnosis differ from each other more than the
        group averages differ.
      </Beat>
      <Sub at={54} color={T.band} size={56}>
        The delay is real. It is also invisible in any one person.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const S08WhichOne: React.FC = () => (
  <AbsoluteFill name="S08 Three years behind" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={176} name="The curves">
        <TheCurves />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={200} name="Which one">
        <WhichOne />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Both are true">
        <BothAreTrue />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="S08"
          line="&ldquo;Delay&rdquo; gets heard as &ldquo;they will catch up.&rdquo;"
          signature="Structure largely does converge. Symptoms and impairment frequently do not."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
