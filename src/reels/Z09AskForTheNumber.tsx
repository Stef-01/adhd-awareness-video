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
 * Z09 — ask for the number.
 *
 * An invoice with the line items present and the amounts missing. The total
 * field cycles — $520, $890, $1,400, $2,100, $3,000 — like a slot machine that
 * will not settle, for eight full seconds. It never lands. Then the field
 * clears and a question renders in its place.
 *
 * The refusal to resolve is the animation. Any single number would be a lie
 * about a range, and the range is the finding: there is no ADHD-specific
 * Medicare item, which is precisely why the spread is this wide.
 *
 * ⚕ Clinical and pricing sign-off before publishing. Every figure is dated in
 * the caption and none of them is ADHDme's price — the reel is about the
 * absence of an item number, not about what anyone on the list charges.
 *
 * DO NOT SAY the "average wait of around ten weeks" figure. The slate rules it
 * out and it is not used here.
 */

const CARD = { x: 120, y: 1060, w: 840, h: 700 };
const LINES = ["Initial consultation", "Assessment", "Report", "Review"];
/** It cycles through these and never picks one. */
const AMOUNTS = ["$520", "$890", "$1,400", "$2,100", "$3,000", "$740", "$1,850"];
const SPIN_FROM = 60;
const SPIN_TO = 400;
const ASK_AT = 420;

const TheInvoice: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 14) / 26);
  const spinning = frame >= SPIN_FROM && frame < SPIN_TO;
  const amount = AMOUNTS[Math.floor((frame - SPIN_FROM) / 7) % AMOUNTS.length];
  const asked = smooth((frame - ASK_AT) / 26);

  return (
    <AbsoluteFill name="The invoice" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect
            x={CARD.x}
            y={CARD.y}
            width={CARD.w}
            height={CARD.h}
            rx={16}
            fill={T.paper}
            stroke={T.line}
            strokeWidth={3}
          />
          <text
            x={158}
            y={1126}
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={22}
            letterSpacing={5}
            fill={T.muted}
          >
            ASSESSMENT
          </text>

          {/* Line items present. Amounts missing, all the way down. */}
          {LINES.map((line, i) => (
            <g key={line}>
              <text
                x={158}
                y={1210 + i * 74}
                fontFamily={grotesk}
                fontWeight={500}
                fontSize={30}
                fill={T.slate}
              >
                {line}
              </text>
              <rect x={660} y={1196 + i * 74} width={260} height={3} rx={1.5} fill={T.line} />
            </g>
          ))}

          <rect x={158} y={1540} width={762} height={3} rx={1.5} fill={T.line} />
          <text x={158} y={1620} fontFamily={grotesk} fontWeight={700} fontSize={34} fill={T.ink}>
            Total
          </text>
        </g>

        {/* The number that will not settle. */}
        <text
          x={920}
          y={1636}
          textAnchor="end"
          fontFamily={slab}
          fontWeight={700}
          fontSize={80}
          fill={T.ember}
          opacity={spinning ? 1 : 0}
        >
          {amount}
        </text>

        {/* And then it simply stops asking itself and asks you. */}
        <text
          x={158}
          y={1636}
          fontFamily={slab}
          fontWeight={700}
          fontSize={62}
          fill={T.ink}
          opacity={asked}
        >
          what is your gap?
        </text>
      </svg>

      <Copy>
        <Beat hard color={T.ink}>$500. Or $3,000. Same country, same condition.</Beat>
        <Sub at={300} color={T.bronze}>
          There is no ADHD-specific Medicare item. That is why the range is this
          wide.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const AskEveryTime: React.FC = () => (
  <AbsoluteFill name="Ask every time" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper}>Ask for the number before you book.</Beat>
      <Sub at={44} color={T.band} size={56}>
        Every time. Every clinic on our list publishes what it charges before
        you book.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Z09AskForTheNumber: React.FC = () => (
  <AbsoluteFill name="Z09 Ask for the number" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={330} name="The invoice">
        <TheInvoice />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={146} name="Ask every time">
        <AskEveryTime />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Z09"
          line="Post what you actually paid."
          signature="That is data nobody currently has."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
