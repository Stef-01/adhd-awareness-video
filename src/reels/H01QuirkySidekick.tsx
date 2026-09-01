import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * H01 — the quirky sidekick problem.
 *
 * Device: split. The brief's image is very specific and the first build of
 * this reel missed it: **the same person on both sides of the glass, in one
 * frame.** That version put the sitcom figure in scene one and the real one in
 * scene two, so the two were never on screen together and the comparison the
 * reel exists for never actually happened. Scene two now holds both — the
 * broadcast still playing, hard, and someone sitting in front of it who does
 * not move.
 *
 * ON THE BLINK. The brief names the turn as "the blink". The house figures are
 * faceless — <Adult> is a circle with no eyes — so a literal blink is not
 * available without breaking the visual language of every other reel. The
 * substitute is a single slow head dip, once, at the end of the shot: the only
 * movement the real figure makes in eighteen seconds. Same job, same "the
 * still one is the real one" reading, and it survives the flat-vector rule.
 */

const BEAT_HZ = 0.28;

/** The broadcast. Same performance in both scenes, so it reads as continuous. */
const Sitcom: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  frameColor: string;
  scale: number;
  marks: boolean;
}> = ({ x, y, w, h, frameColor, scale, marks }) => {
  const frame = useReelFrame();
  const beat = Math.sin(frame * BEAT_HZ);

  return (
    <g>
      <rect x={x - 22} y={y - 22} width={w + 44} height={h + 44} rx={26} fill={frameColor} />
      <rect x={x} y={y} width={w} height={h} rx={10} fill={T.band} />
      <rect x={x + w / 2 - 70} y={y + h + 34} width={140} height={16} rx={8} fill={frameColor} />

      <g
        transform={`translate(${x + w / 2} ${y + h - 66 - Math.abs(beat) * 22 * scale}) scale(${scale})`}
        opacity={smooth((frame - 12) / 24)}
      >
        <Adult
          color={T.ink}
          armL={54 + beat * 32}
          armR={-54 - beat * 32}
          legL={-22 * beat}
          legR={22 * beat}
          lean={beat * 5}
        />
      </g>

      {marks &&
        ["!", "?!", "ha"].map((m, i) => (
          <text
            key={m}
            x={x + [70, w - 70, 130][i]}
            y={y + [96, 152, h - 90][i]}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={72}
            fill={T.ink}
            opacity={0.45 * smooth((frame - 30 - i * 14) / 22)}
          >
            {m}
          </text>
        ))}
    </g>
  );
};

/** Scene one. The television, filling the frame, going hard. */
const OnScreen: React.FC = () => (
  <AbsoluteFill name="On screen" style={{ backgroundColor: T.ink }}>
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <Sitcom x={130} y={1060} w={820} h={520} frameColor={T.sInk} scale={2.6} marks />
    </svg>

    <Copy>
      <Beat color={T.paper}>
        On screen, ADHD is a chaotic best friend with great one-liners.
      </Beat>
    </Copy>
  </AbsoluteFill>
);

const REALITY = ["late", "behind", "sorry"];

/**
 * Scene two. Both sides of the glass at once.
 *
 * Maximum motion and zero motion in one frame: the broadcast is still
 * bouncing, and the person watching it is drawn from behind and holds
 * absolutely still until one head dip at the very end.
 */
const InRealLife: React.FC = () => {
  const frame = useReelFrame();

  // The one movement in the entire reel. Down over 20 frames, back over 24,
  // and nothing else on this figure moves at any point.
  const dip = smooth((frame - 196) / 20) * 14 - smooth((frame - 216) / 24) * 14;

  return (
    <AbsoluteFill name="In real life" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <Sitcom x={260} y={1040} w={560} h={340} frameColor={T.ink} scale={1.7} marks={false} />

        {REALITY.map((w, i) => (
          <text
            key={w}
            x={132}
            y={1470 + i * 74}
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={52}
            fill={T.bronze}
            opacity={smooth((frame - 84 - i * 26) / 24)}
          >
            {w}
          </text>
        ))}

        {/* The viewer, from behind. Sofa, shoulders, head — no face to blink.
            Arms on the sofa so it reads as furniture rather than a slab. */}
        <g opacity={smooth((frame - 40) / 30)}>
          <rect x={296} y={1668} width={54} height={232} rx={26} fill={T.deep} />
          <rect x={730} y={1668} width={54} height={232} rx={26} fill={T.deep} />
          <rect x={330} y={1700} width={420} height={200} rx={26} fill={T.deep} />
          <rect x={348} y={1786} width={384} height={6} rx={3} fill={T.ember} opacity={0.5} />
          <g transform={`translate(0 ${dip})`}>
            <rect x={472} y={1642} width={136} height={70} rx={30} fill={T.ink} />
            <circle cx={540} cy={1602} r={44} fill={T.ink} />
          </g>
        </g>

        <Mug x={922} y={1846} color={T.deep} scale={0.7} />
      </svg>

      <Copy>
        <Beat color={T.ink}>In real life it is mostly quiet exhaustion.</Beat>
      </Copy>
    </AbsoluteFill>
  );
};

/** Scene three. Why the honest version never gets made. */
const NobodyWatches: React.FC = () => (
  <AbsoluteFill name="Nobody watches" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink}>Nobody writes that character.</Beat>
      <Sub at={44} color={T.paper} size={58}>
        Because nobody would watch it.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const H01QuirkySidekick: React.FC = () => (
  <AbsoluteFill
    name="H01 The quirky sidekick problem"
    style={{ backgroundColor: T.ink }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={150} name="On screen">
        <OnScreen />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={210} name="In real life">
        <InRealLife />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={118} name="Nobody watches">
        <NobodyWatches />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="H01"
          line="The version you know from television is the one that was fun to film."
          signature="Yours is allowed to be duller and still be real."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
