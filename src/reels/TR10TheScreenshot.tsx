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
 * TR10 — the screenshot without the interval. Series TR, the feed.
 *
 * Three panels, left to right, one share each. The first is the finding as
 * published: a range, with its interval drawn. The second has lost the
 * interval. The third is a single rounded number that appears nowhere in the
 * paper.
 *
 * The numbers here are deliberately generic — a range of 4 to 11 with a
 * midpoint — rather than any real finding, because using a real one would make
 * this reel the fourth share. Nothing on screen is a claim about anything.
 *
 * WHY IT MATTERS HERE SPECIFICALLY: Z12 exists because of this failure mode. It
 * carries a genuinely wide confidence interval and its animation widens the
 * band rather than narrowing it, precisely so the screenshot of the middle
 * frame is still honest. This reel is the general statement of that problem.
 *
 * DO NOT SAY that people sharing screenshots are being dishonest. Compression
 * is what sharing does; the interval is the first thing that will not fit.
 *
 * REVIEW BY: never. This one does not perish.
 */

const PANELS = [
  { at: 60, label: "AS PUBLISHED", big: "4–11", interval: true, note: "with its interval" },
  { at: 150, label: "SHARE ONE", big: "4–11", interval: false, note: "interval gone" },
  { at: 240, label: "SHARE TWO", big: "11", interval: false, note: "a number nobody published" },
];

const Artefact: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="Three shares" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {PANELS.map((p, i) => {
          const on = smooth((frame - p.at) / 24);
          const y = 1040 + i * 250;
          return (
            <g key={p.label} opacity={on}>
              <rect x={130} y={y} width={820} height={210} rx={12} fill={T.paper} stroke={T.line} strokeWidth={3} />
              <text x={168} y={y + 52} fontFamily={grotesk} fontWeight={600} fontSize={19} letterSpacing={4} fill={T.muted}>
                {p.label}
              </text>
              <text x={168} y={y + 140} fontFamily={slab} fontWeight={700} fontSize={78} fill={i === 2 ? T.ember : T.ink}>
                {p.big}
              </text>
              {p.interval ? (
                <g>
                  <rect x={470} y={y + 112} width={410} height={10} rx={5} fill={T.axis} />
                  <rect x={470} y={y + 96} width={8} height={42} rx={4} fill={T.slate} />
                  <rect x={872} y={y + 96} width={8} height={42} rx={4} fill={T.slate} />
                </g>
              ) : null}
              <text x={470} y={y + 178} fontFamily={grotesk} fontWeight={500} fontSize={27} fill={T.grey}>
                {p.note}
              </text>
            </g>
          );
        })}
      </svg>

      <Copy>
        <Beat color={T.ink} size={88}>
          Watch a finding lose its error bars.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const ByTheThird: React.FC = () => (
  <AbsoluteFill name="By the third" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={82}>
        By the second share it is a single number nobody published.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Compression is what sharing does. The interval is always the first thing
        that will not fit.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const TR10TheScreenshot: React.FC = () => (
  <AbsoluteFill name="TR10 The screenshot without the interval" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="Three shares">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="By the third">
        <ByTheThird />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="TR10"
          line="A number without its range is not the finding."
          signature="It is a screenshot of the finding. The numbers in this reel are made up on purpose — using a real one would make this the third share."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
