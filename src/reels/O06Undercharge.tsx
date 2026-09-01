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
 * O06 — why you undercharge.
 *
 * Device: artefact. A quote being typed, deleted and retyped lower. Three
 * revisions, all downward, every one of them made before the client has said a
 * single word. The number never goes back up.
 *
 * The turn is the unpriced line item at the bottom. The reel never advises
 * anyone what to charge — it only shows what the revising looks like.
 */

const CARD = { x: 110, y: 1040, w: 860, h: 720 };

/** Each revision: when the deleting starts, and what gets typed back. */
const QUOTES = [
  { at: 40, value: "4,800" },
  { at: 116, value: "3,600" },
  { at: 182, value: "2,900" },
  { at: 248, value: "2,200" },
];
const APOLOGY = 316;

const LINES = ["Design and build", "Revisions", "Handover"];

/** Which quote is showing, and how much of it has been typed or deleted. */
const amountAt = (frame: number) => {
  let current = QUOTES[0];
  for (const q of QUOTES) if (frame >= q.at) current = q;
  const i = QUOTES.indexOf(current);
  const next = QUOTES[i + 1];

  // Deleting runs for 22 frames before the next value starts arriving.
  if (next && frame >= next.at - 22) {
    const chopped = Math.floor((frame - (next.at - 22)) / 4);
    return current.value.slice(0, Math.max(0, current.value.length - chopped));
  }
  const typed = Math.floor((frame - current.at) / 4);
  return current.value.slice(0, Math.max(0, Math.min(current.value.length, typed)));
};

const TheQuote: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 14) / 26);
  const apology = smooth((frame - APOLOGY) / 26);

  return (
    <AbsoluteFill name="The quote" style={{ backgroundColor: T.paper }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up} transform={`translate(0 ${(1 - up) * 20})`}>
          <rect
            x={CARD.x}
            y={CARD.y}
            width={CARD.w}
            height={CARD.h}
            rx={18}
            fill={T.stone}
            stroke={T.line}
            strokeWidth={3}
          />
          <text
            x={152}
            y={1108}
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={26}
            letterSpacing={5}
            fill={T.muted}
          >
            QUOTE
          </text>

          {LINES.map((line, i) => (
            <g key={line}>
              <text
                x={152}
                y={1200 + i * 68}
                fontFamily={grotesk}
                fontWeight={500}
                fontSize={32}
                fill={T.slate}
              >
                {line}
              </text>
              <rect x={620} y={1188 + i * 68} width={306} height={3} rx={1.5} fill={T.line} />
            </g>
          ))}

          <rect x={152} y={1440} width={774} height={3} rx={1.5} fill={T.line} />
          <text x={152} y={1516} fontFamily={grotesk} fontWeight={700} fontSize={36} fill={T.ink}>
            Total
          </text>
        </g>

        {/* The number. Left to right it only ever goes down. */}
        <text
          x={926}
          y={1530}
          textAnchor="end"
          fontFamily={slab}
          fontWeight={700}
          fontSize={78}
          fill={T.ink}
          opacity={up}
        >
          ${amountAt(frame)}
        </text>

        <g opacity={apology}>
          <text
            x={152}
            y={1636}
            fontFamily={grotesk}
            fontStyle="italic"
            fontWeight={500}
            fontSize={34}
            fill={T.ember}
          >
            in case I let you down
          </text>
          {/* No figure beside it. There was never going to be one. */}
          <rect x={840} y={1624} width={86} height={3} rx={1.5} fill={T.ember} opacity={0.6} />
        </g>

        <Mug x={992} y={1856} color={T.axis} scale={0.6} />
      </svg>

      <Copy>
        <Beat color={T.ink} size={84}>
          You quote low because you are braced to be a disappointment.
        </Beat>
        <Sub at={330} color={T.bronze}>
          You price the apology in.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const NeverTheProblem: React.FC = () => (
  <AbsoluteFill name="Never the problem" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink}>The work was never the problem.</Beat>
      <Sub at={44} color={T.paper} size={56}>
        Twenty years of being late, forgetting and apologising was.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const O06Undercharge: React.FC = () => (
  <AbsoluteFill name="O06 Why you undercharge" style={{ backgroundColor: T.paper }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={272} name="The quote">
        <TheQuote />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={142} name="Never the problem">
        <NeverTheProblem />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="O06"
          line="You revised it three times before anyone complained."
          signature="Nobody had said a word."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
