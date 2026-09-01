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
 * TR14 — three checks before you share it. Series TR, the feed.
 *
 * The practical close of the series, and the one built to be saved. Three
 * numbered checks, plainly set, nothing clever.
 *
 * THE THIRD CHECK IS THE ONE THAT WORKS. "Does the headline number appear in
 * the paper" catches more bad content than the other two combined, because
 * headline numbers are very often computed by whoever wrote the headline —
 * relative risks presented as absolute, midpoints presented as findings,
 * percentages of a subgroup presented as the whole. It is also the only one of
 * the three a person can actually do in thirty seconds.
 *
 * WHY IT ENDS ON US. A media-literacy reel from an account that does not invite
 * the same scrutiny is an advertisement. The end card points the checks back at
 * this series, and PC12 is the longer version of that.
 *
 * DO NOT SAY that people should distrust everything, or turn this into a
 * general cynicism reel. Three specific, doable checks — that is the product.
 *
 * REVIEW BY: never. This one does not perish.
 */

const CHECKS = [
  { n: "1", head: "Who ran it", sub: "and who paid for it" },
  { n: "2", head: "How many people", sub: "twelve is not a finding" },
  { n: "3", head: "Is the headline number", sub: "actually in the paper" },
];

const AT = 70;
const STEP = 74;

const Artefact: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="Three checks" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {CHECKS.map((c, i) => {
          const on = smooth((frame - AT - i * STEP) / 24);
          const y = 1090 + i * 210;
          return (
            <g key={c.n} opacity={on}>
              <text x={150} y={y + 62} fontFamily={slab} fontWeight={700} fontSize={110} fill={T.ember}>
                {c.n}
              </text>
              <text x={290} y={y + 20} fontFamily={slab} fontWeight={700} fontSize={48} fill={T.ink}>
                {c.head}
              </text>
              <text x={290} y={y + 74} fontFamily={grotesk} fontWeight={500} fontSize={34} fill={T.slate}>
                {c.sub}
              </text>
              <rect x={150} y={y + 116} width={780} height={2} fill={T.line} />
            </g>
          );
        })}

        <text
          x={150}
          y={1780}
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={32}
          fill={T.bronze}
          opacity={smooth((frame - 300) / 30)}
        >
          The third one catches most of them.
        </text>
      </svg>

      <Copy>
        <Beat color={T.ink} size={88}>
          Three checks, before you share the next one.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const HeadlineNumbers: React.FC = () => (
  <AbsoluteFill name="Headline numbers" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={82}>
        Headline numbers are often computed by whoever wrote the headline.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Relative risk printed as absolute. A midpoint printed as the finding. A
        subgroup printed as everyone.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const TR14ThreeChecks: React.FC = () => (
  <AbsoluteFill name="TR14 Three checks before you share it" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={340} name="Three checks">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Headline numbers">
        <HeadlineNumbers />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="TR14"
          line="Apply all three to us first."
          signature="Every figure in this series has its source on screen. If one does not, we got it wrong — tell us."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
