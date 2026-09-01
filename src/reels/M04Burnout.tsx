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
 * M04 — AuDHD burnout.
 *
 * Device: reverse. A list of things a person can do, running the wrong
 * direction. Items are not crossed out — they are deleted, from the bottom
 * up, so the list gets physically shorter. Five go, one comes back, and then
 * that one goes again.
 *
 * The returning item is the turn, and it is why the reel is not simply sad:
 * the thing people describe is not a slow decline, it is skills flickering.
 *
 * ⚕ Clinician sign-off before publishing. The reel never says rest is the
 * treatment — the brief is explicit that it is not — only that rest alone
 * usually does not fix it.
 */

// Ordered by how much they cost, cheapest at the top. Because items delete
// from the bottom up, the most demanding things go first and what is left at
// the end is answering a text and reading a page — which is what people
// actually describe. The first pass had this inverted and the survivors were
// the hard ones, which read as nonsense.
const CAN = [
  "answer a text",
  "read a page",
  "leave the house",
  "hold a conversation",
  "call the bank",
  "cook dinner",
  "drive",
];

/** The reel frame each item deletes itself. Bottom of the list goes first. */
const GOES = [Infinity, Infinity, 250, 210, 170, 130, 90];
/** The one that comes back, and the frame it leaves for good. */
const RETURNS = 2;
const BACK_AT = 300;
const GONE_AGAIN = 352;

const TOP = 1084;
const ROW = 112;

const Item: React.FC<{ i: number; text: string }> = ({ i, text }) => {
  const frame = useReelFrame();
  const y = TOP + i * ROW;

  const arrived = smooth((frame - 24 - i * 8) / 22);
  const out = smooth((frame - GOES[i]) / 18);
  const back =
    i === RETURNS
      ? smooth((frame - BACK_AT) / 22) - smooth((frame - GONE_AGAIN) / 16)
      : 0;
  const live = Math.max(0, Math.min(1, arrived - out + back));

  return (
    <g opacity={live} transform={`translate(${(1 - live) * -46} 0)`}>
      <rect x={160} y={y - 30} width={30} height={30} rx={7} fill={T.band} />
      <text x={224} y={y} fontFamily={grotesk} fontWeight={700} fontSize={56} fill={T.paper}>
        {text}
      </text>
    </g>
  );
};

const TheList: React.FC = () => (
  <AbsoluteFill name="The list" style={{ backgroundColor: T.ink }}>
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      {CAN.map((text, i) => (
        <Item key={text} i={i} text={text} />
      ))}
      <Mug x={968} y={1852} color={T.slate} scale={0.62} />
    </svg>

    <Copy>
      <Beat color={T.paper}>This isn&rsquo;t tiredness. It&rsquo;s a shutdown.</Beat>
      <Sub at={336} color={T.band}>
        It looks like losing skills you had last month.
      </Sub>
    </Copy>
  </AbsoluteFill>
);

const RestAlone: React.FC = () => (
  <AbsoluteFill name="Rest alone" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink}>Rest helps.</Beat>
      <Sub at={44} color={T.paper} size={58}>
        Rest alone usually does not fix it — and naming it as burnout rather
        than depression changes what gets tried.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const M04Burnout: React.FC = () => (
  <AbsoluteFill name="M04 AuDHD burnout" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={272} name="The list">
        <TheList />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={146} name="Rest alone">
        <RestAlone />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="M04"
          line="Losing skills you had last month is the part nobody warns you about."
          signature="Worth naming as burnout at your next appointment."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
