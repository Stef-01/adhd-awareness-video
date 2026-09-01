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
 * S02 — the 1978 experiment nobody mentions. Evidence grade T1.
 *
 * Device: counter. The reel's authority comes from looking like a document,
 * so almost nothing is animated: a marker stroke crosses one sentence at
 * reading speed, the page turns, and the identical stroke redraws itself on
 * the identical sentence two years later. The repeat is the proof.
 *
 * The page turn is the wipe between the two scenes rather than a drawn curl —
 * a from-right wipe on two near-identical pages reads as a page turning, and
 * it keeps the shot archival instead of animated.
 *
 * ⚕ No drug name and no dose anywhere on screen. The slate's DO NOT SAY for
 * this reel is anything dose- or drug-specific, so the page says "stimulant".
 */

const PAGE = { x: 110, y: 1000, w: 860, h: 790 };
// The sentence wraps to two lines, so the marker has to cross both — the first
// cut swept only line one and left "models" un-highlighted, which read as the
// stroke running out rather than as someone reading to the end.
const SENTENCE = { x: 152, y: 1470 };
const LINE_ONE = 700;
const LINE_TWO = 150;

/** The page both scenes render. Only the year and the stroke speed differ. */
const JournalPage: React.FC<{ year: string; strokeAt: number; over: number }> = ({
  year,
  strokeAt,
  over,
}) => {
  const frame = useReelFrame();
  const up = smooth((frame - 10) / 24);
  const swept = smooth((frame - strokeAt) / over) * (LINE_ONE + LINE_TWO);

  return (
    <g opacity={up}>
      <rect
        x={PAGE.x}
        y={PAGE.y}
        width={PAGE.w}
        height={PAGE.h}
        rx={4}
        fill={T.sPaper}
        stroke={T.sLine}
        strokeWidth={3}
      />

      <text x={152} y={1074} fontFamily={grotesk} fontWeight={600} fontSize={24} letterSpacing={4} fill={T.sMuted}>
        SCIENCE · {year}
      </text>
      <text x={152} y={1146} fontFamily={slab} fontWeight={700} fontSize={40} fill={T.ink}>
        Stimulant effects in normal
      </text>
      <text x={152} y={1194} fontFamily={slab} fontWeight={700} fontSize={40} fill={T.ink}>
        prepubertal boys
      </text>

      <text x={152} y={1268} fontFamily={grotesk} fontWeight={700} fontSize={24} letterSpacing={3} fill={T.sMuted}>
        ABSTRACT
      </text>
      {[0, 1, 2].map((r) => (
        <rect
          key={r}
          x={152}
          y={1300 + r * 30}
          width={r === 2 ? 540 : 780}
          height={7}
          rx={3}
          fill={T.sLine}
        />
      ))}

      {/* The marker. A few pixels of bleed past the glyphs, top and bottom. */}
      <rect
        x={SENTENCE.x - 6}
        y={SENTENCE.y - 40}
        width={Math.min(swept, LINE_ONE)}
        height={54}
        fill={T.band}
        opacity={0.85}
      />
      <rect
        x={SENTENCE.x - 6}
        y={SENTENCE.y + 8}
        width={Math.max(0, Math.min(swept - LINE_ONE, LINE_TWO))}
        height={54}
        fill={T.band}
        opacity={0.85}
      />
      <text
        x={SENTENCE.x}
        y={SENTENCE.y}
        fontFamily={slab}
        fontWeight={700}
        fontSize={36}
        fill={T.ink}
      >
        casts doubt on pathophysiological
      </text>
      <text
        x={SENTENCE.x}
        y={SENTENCE.y + 48}
        fontFamily={slab}
        fontWeight={700}
        fontSize={36}
        fill={T.ink}
      >
        models
      </text>

      {[0, 1, 2, 3].map((r) => (
        <rect
          key={r}
          x={152}
          y={1568 + r * 30}
          width={r === 3 ? 400 : 780}
          height={7}
          rx={3}
          fill={T.sLine}
        />
      ))}
    </g>
  );
};

const Nineteen78: React.FC = () => (
  <AbsoluteFill name="1978" style={{ backgroundColor: T.stone }}>
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <JournalPage year="1978" strokeAt={70} over={78} />
      <Mug x={996} y={1856} color={T.axis} scale={0.58} />
    </svg>

    <Copy>
      <Beat color={T.ink} size={84}>
        If it&rsquo;s a stimulant, why does it make you calmer?
      </Beat>
    </Copy>
  </AbsoluteFill>
);

const Nineteen80: React.FC = () => (
  <AbsoluteFill name="1980" style={{ backgroundColor: T.stone }}>
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      {/* Same sentence, same stroke, half the time. */}
      <JournalPage year="1980" strokeAt={26} over={40} />
    </svg>

    <Copy>
      <Beat color={T.ink} size={84}>
        They ran it again on adults. Same result.
      </Beat>
    </Copy>
  </AbsoluteFill>
);

const PoweredBrakes: React.FC = () => (
  <AbsoluteFill name="Powered brakes" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        Stimulants do not work backwards in ADHD.
      </Beat>
      <Sub at={48} color={T.band} size={56}>
        They work the same way in everyone. You are not being sedated — the
        brakes are being powered.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const S02TheExperiment: React.FC = () => (
  <AbsoluteFill name="S02 The 1978 experiment" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={172} name="1978">
        <Nineteen78 />
      </TransitionSeries.Sequence>
      {/* The page turn. */}
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 8 })}
      />
      <TransitionSeries.Sequence durationInFrames={132} name="1980">
        <Nineteen80 />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={134} name="Powered brakes">
        <PoweredBrakes />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="S02"
          line="The paradoxical effect was disproved before most of us were born."
          signature="Which also means: medication helping you focus is not a diagnosis."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
