import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * T04 — breaking the chain.
 *
 * Device: reveal. Three generations of unlabelled nodes. Personality words
 * attach to each of them — descriptions, never diagnoses — and then a
 * different kind of label attaches to the newest node and the lines back
 * through the whole tree light at once.
 *
 * The reel names one person: the one at the bottom. Everyone above gets the
 * family's own words and nothing more, which is the DO NOT SAY — this is
 * about naming, not about retrospectively diagnosing somebody's parent.
 */

// Spread wide enough that the words clear each other at 30px: the binding
// constraint is "with the fairies" at ~254px, which needs its node no further
// right than 840 to stay on canvas.
const NODES = [
  { x: 360, y: 1100, word: "hot-headed", at: 60 },
  { x: 720, y: 1100, word: "never settled", at: 94 },
  { x: 240, y: 1370, word: "a handful", at: 128 },
  { x: 540, y: 1370, word: "brilliant but", at: 162 },
  { x: 840, y: 1370, word: "with the fairies", at: 196 },
];

const NEWEST = { x: 540, y: 1650 };
const LINKS: [number, number][] = [
  [0, 2],
  [0, 3],
  [1, 3],
  [1, 4],
];
const LABEL_AT = 258;
const LIT_AT = 286;

const TheTree: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 16) / 26);
  const lit = smooth((frame - LIT_AT) / 26);
  const label = smooth((frame - LABEL_AT) / 22);

  return (
    <AbsoluteFill name="The tree" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* Every connection, lighting together rather than in sequence. */}
        <g opacity={up}>
          {LINKS.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={NODES[a].x}
              y1={NODES[a].y}
              x2={NODES[b].x}
              y2={NODES[b].y}
              stroke={lit > 0 ? T.band : T.slate}
              strokeOpacity={lit > 0 ? lit : 1}
              strokeWidth={4 + lit * 4}
            />
          ))}
          {[2, 3, 4].map((i) => (
            <line
              key={i}
              x1={NODES[i].x}
              y1={NODES[i].y}
              x2={NEWEST.x}
              y2={NEWEST.y}
              stroke={lit > 0 ? T.band : T.slate}
              strokeOpacity={lit > 0 ? lit : 1}
              strokeWidth={4 + lit * 4}
            />
          ))}
          {/* The unlit lines stay visible underneath so the tree never blinks. */}
          {LINKS.map(([a, b]) => (
            <line
              key={`base-${a}-${b}`}
              x1={NODES[a].x}
              y1={NODES[a].y}
              x2={NODES[b].x}
              y2={NODES[b].y}
              stroke={T.slate}
              strokeWidth={4}
              opacity={1 - lit}
            />
          ))}
        </g>

        {NODES.map((n) => {
          const on = smooth((frame - n.at) / 24);
          return (
            <g key={n.word}>
              <circle cx={n.x} cy={n.y} r={32} fill={T.grey} opacity={up} />
              <text
                x={n.x}
                y={n.y - 56}
                textAnchor="middle"
                fontFamily={grotesk}
                fontStyle="italic"
                fontWeight={600}
                fontSize={30}
                fill={T.tint}
                opacity={on}
                transform={`translate(0 ${(1 - on) * 10})`}
              >
                {n.word}
              </text>
            </g>
          );
        })}

        {/* The newest node, and the only clinical word in the reel. */}
        <circle cx={NEWEST.x} cy={NEWEST.y} r={36} fill={T.paper} opacity={up} />
        <g opacity={label} transform={`translate(0 ${(1 - label) * 12})`}>
          <rect x={NEWEST.x - 92} y={NEWEST.y + 52} width={184} height={64} rx={32} fill={T.band} />
          <text
            x={NEWEST.x}
            y={NEWEST.y + 95}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={38}
            fill={T.ink}
          >
            ADHD
          </text>
        </g>

        <Mug x={100} y={1856} color={T.slate} scale={0.6} />
      </svg>

      <Copy>
        <Beat color={T.paper}>Your parent had it too. Nobody ever named it.</Beat>
        <Sub at={310} color={T.band}>
          It ran through the family as a personality, not a condition.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const YouNameIt: React.FC = () => (
  <AbsoluteFill name="You name it" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink}>You get to be the one who names it.</Beat>
      <Sub at={44} color={T.paper} size={56}>
        It was in the family. Nobody had the word.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const T04BreakingTheChain: React.FC = () => (
  <AbsoluteFill name="T04 Breaking the chain" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={268} name="The tree">
        <TheTree />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={142} name="You name it">
        <YouNameIt />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="T04"
          line="One label, and the whole tree lights up."
          signature="What was the word your family used?"
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
