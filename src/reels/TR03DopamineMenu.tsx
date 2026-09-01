import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, hand, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * TR03 — the dopamine menu, honestly. Series TR, the feed.
 *
 * An actual menu, handwritten, filling in. Then a stamp lands across it:
 * evidence for ADHD specifically, none. Then the reel says what it actually is
 * and why it is probably still worth doing.
 *
 * THE STAMP IS NOT THE END OF THE REEL, and that is the whole editorial
 * decision. It would be very easy and quite popular to stop at "no evidence".
 * But a dopamine menu is, structurally, pleasant activity scheduling — the
 * behavioural activation component that does have an evidence base for mood.
 * Saying so is more useful than a debunk and considerably harder to argue with.
 *
 * DO NOT SAY that it treats ADHD, or that it is a substitute for anything. And
 * do not imply the behavioural activation evidence transfers: it is evidence
 * for mood, in depression trials, not for ADHD symptoms. The reel keeps those
 * two sentences separate on purpose.
 *
 * REVIEW BY: August 2027, or the moment anyone runs an actual trial of this.
 */

const ITEMS = ["10 min walk", "call someone", "loud music, one song", "shower", "the good pen"];
const ITEM_AT = 60;
const ITEM_STEP = 34;
const STAMP_AT = 230;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const stamp = smooth((frame - STAMP_AT) / 16);

  return (
    <AbsoluteFill name="The menu" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={190} y={1030} width={700} height={520} rx={8} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={540} y={1104} textAnchor="middle" fontFamily={slab} fontWeight={700} fontSize={44} fill={T.ink}>
            dopamine menu
          </text>
          <rect x={280} y={1128} width={520} height={2} fill={T.line} />
        </g>

        {ITEMS.map((it, i) => (
          <text
            key={it}
            x={280}
            y={1210 + i * 62}
            fontFamily={hand}
            fontWeight={700}
            fontSize={46}
            fill={T.deep}
            opacity={smooth((frame - ITEM_AT - i * ITEM_STEP) / 20)}
          >
            {it}
          </text>
        ))}

        {/* Lands across the card. Does not end the reel. */}
        {/* Sits low and to the right, clipping the last item only. Centred over
            the list it buried three of the five and the menu stopped reading. */}
        <g transform="rotate(-8 650 1466)" opacity={stamp}>
          <rect x={440} y={1428} width={420} height={76} rx={8} fill="none" stroke={T.ember} strokeWidth={5} />
          <text x={650} y={1478} textAnchor="middle" fontFamily={grotesk} fontWeight={800} fontSize={29} letterSpacing={2} fill={T.ember}>
            NO ADHD EVIDENCE
          </text>
        </g>

        <g opacity={smooth((frame - STAMP_AT - 60) / 30)}>
          <rect x={190} y={1610} width={700} height={150} rx={12} fill={T.ink} />
          {["It is pleasant activity scheduling", "with a new name. Which is fine."].map((ln, i) => (
            <text key={ln} x={224} y={1668 + i * 44} fontFamily={grotesk} fontWeight={600} fontSize={32} fill={T.band}>
              {ln}
            </text>
          ))}
        </g>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={84}>
          The dopamine menu has no ADHD evidence behind it.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const ProbablyFine: React.FC = () => (
  <AbsoluteFill name="Probably fine" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={82}>
        Harmless, possibly useful, and oversold.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Pleasant activity scheduling has an evidence base for mood. That is a
        different sentence from having one for ADHD, and we are not going to
        merge them for you.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const TR03DopamineMenu: React.FC = () => (
  <AbsoluteFill name="TR03 The dopamine menu, honestly" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="The menu">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Probably fine">
        <ProbablyFine />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="TR03"
          line="Make the menu. Just do not call it treatment."
          signature="Nothing on a list of nice things treats ADHD. That does not make the list a bad idea."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
