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
 * RS13 — two different things called one thing. Series RS, the evidence desk.
 *
 * One label at the top, splitting into two panels underneath. From the inside
 * they are indistinguishable; measured, they come apart; and they do not
 * respond to the same things.
 *
 * SOURCE: Yue et al., 2026 — emotion impulsivity and impaired emotion
 * regulation ability are separable components of emotion dysregulation in
 * adults with ADHD.
 *
 * THE SPLIT IS THE ANIMATION and it happens once. One card divides into two,
 * which is a different claim from two cards appearing side by side: the point
 * is that these were being counted as one thing.
 *
 * WHY THIS MATTERS PRACTICALLY, and it is the payoff: "just regulate your
 * emotions" is advice aimed at the second one. Given to someone whose problem
 * is the first — the speed of the reaction, before regulation gets a turn — it
 * is not merely useless, it is a description of a failure they cannot prevent.
 *
 * DO NOT SAY which one any viewer has. The reel says knowing which is the
 * useful part; it does not offer a way to find out, because a reel is not the
 * place to do that. Pairs with S03 and Y14.
 *
 * REVIEW BY: August 2027.
 */

const SPLIT_AT = 110;
const SPLIT_OVER = 40;

const PANELS = [
  {
    title: "emotion impulsivity",
    lines: ["how fast the reaction arrives,", "before anything can intervene"],
  },
  {
    title: "regulation ability",
    lines: ["what you can do with the", "feeling once it is already here"],
  },
];

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const split = smooth((frame - SPLIT_AT) / SPLIT_OVER);

  return (
    <AbsoluteFill name="One label, two things" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={150} y={1040} width={780} height={110} rx={12} fill={T.ink} />
          <text
            x={540}
            y={1110}
            textAnchor="middle"
            fontFamily={slab}
            fontWeight={700}
            fontSize={46}
            fill={T.band}
          >
            emotion dysregulation
          </text>
        </g>

        {/* One card dividing, not two cards arriving. */}
        {PANELS.map((p, i) => {
          const y = 1230 + i * 270 + (i === 0 ? -split * 12 : split * 12);
          return (
            <g key={p.title} opacity={split}>
              <rect x={150} y={y} width={780} height={240} rx={12} fill={T.paper} stroke={T.line} strokeWidth={3} />
              <rect x={150} y={y} width={10} height={240} rx={5} fill={i === 0 ? T.ember : T.blue} />
              <text x={196} y={y + 74} fontFamily={slab} fontWeight={700} fontSize={44} fill={T.ink}>
                {p.title}
              </text>
              {p.lines.map((ln, j) => (
                <text key={ln} x={196} y={y + 138 + j * 42} fontFamily={grotesk} fontWeight={500} fontSize={31} fill={T.slate}>
                  {ln}
                </text>
              ))}
            </g>
          );
        })}

        <text
          x={540}
          y={1810}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={30}
          fill={T.muted}
          opacity={smooth((frame - 300) / 30)}
        >
          identical from the inside · separable when measured
        </text>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={84}>
          Two different problems that feel exactly the same.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const DifferentThings: React.FC = () => (
  <AbsoluteFill name="Different things help" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        &ldquo;Just regulate your emotions&rdquo; is advice for one of them.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Given to someone whose problem is the speed of the reaction, it is a
        description of a failure, not a strategy.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const RS13TwoThings: React.FC = () => (
  <AbsoluteFill name="RS13 Two different things called one thing" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="One label, two things">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Different things help">
        <DifferentThings />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="RS13"
          line="Knowing which one is yours is the useful part."
          signature="Yue et al., 2026. The written, after-the-fact version is Y14 — and see S03 for why this is not in the criteria."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
