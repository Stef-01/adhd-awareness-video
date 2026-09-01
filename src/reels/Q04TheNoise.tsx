import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Q04 — the honest alcohol question.
 *
 * Device: silence. The internal racket builds until the frame is almost
 * illegible, stops dead, and the reel then sits in an entirely empty frame for
 * three and a half seconds with nothing on it at all. Then the noise returns,
 * and it returns louder.
 *
 * Both cuts here are hard cuts, not wipes. A wipe would make the silence
 * arrive gradually, and the whole point is that it arrives all at once — that
 * is what the relief feels like, and pretending otherwise would be dishonest
 * about why people reach for it.
 *
 * ⚕ NON-NEGOTIABLE BEFORE PUBLISHING: clinical review, and the support
 * signpost in the caption (National Alcohol and Other Drug Hotline
 * 1800 250 015; Lifeline 13 11 14). The slate marks both as conditions of
 * this reel existing. Nothing on screen frames drinking as a strategy — the
 * noise comes back worse, which is the entire argument.
 */

const FRAGMENTS = [
  "did you reply",
  "the thing",
  "you forgot",
  "tomorrow",
  "call them back",
  "unopened",
  "the form",
  "still",
  "not again",
  "you said you would",
  "the bill",
  "sorry",
  "later",
  "three unread",
  "it is fine",
];

const rand = (i: number, salt: number) => {
  const h = Math.sin(i * 45.233 + salt * 91.7) * 27183.19;
  return h - Math.floor(h);
};

/** The racket. `load` above 1 is what "louder" means. */
const Noise: React.FC<{ load: number; salt: number; max: number }> = ({ load, salt, max }) => {
  const shown = Math.floor(Math.min(1, load) * max);

  return (
    <g>
      {Array.from({ length: shown }, (_, i) => {
        const x = 40 + rand(i, salt) * 1000;
        const y = 180 + rand(i, salt + 3) * 1660;
        const rot = -28 + rand(i, salt + 5) * 56;
        const size = 22 + rand(i, salt + 7) * (18 + load * 14);
        const line = rand(i, salt + 11) < 0.34;

        if (line) {
          const w = 60 + rand(i, salt + 13) * 300;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={w}
              height={4}
              rx={2}
              fill={T.slate}
              opacity={0.5 + rand(i, salt + 17) * 0.4}
              transform={`rotate(${rot} ${x} ${y})`}
            />
          );
        }

        return (
          <text
            key={i}
            x={x}
            y={y}
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={size}
            fill={rand(i, salt + 19) < 0.3 ? T.grey : T.slate}
            opacity={0.45 + rand(i, salt + 23) * 0.45}
            transform={`rotate(${rot} ${x} ${y})`}
          >
            {FRAGMENTS[i % FRAGMENTS.length]}
          </text>
        );
      })}
    </g>
  );
};

const TheNoise: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="The noise" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <Noise load={smooth((frame - 16) / 150)} salt={1} max={58} />
      </svg>

      <Copy>
        <Beat color={T.paper}>Alcohol is a very common way to switch the noise off.</Beat>
      </Copy>
    </AbsoluteFill>
  );
};

/**
 * Nothing. No copy, no artefact, no motion — for three and a half seconds.
 * This scene being genuinely empty is the reel.
 */
const Quiet: React.FC = () => (
  <AbsoluteFill name="Quiet" style={{ backgroundColor: T.ink }} />
);

const Louder: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Louder" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <Noise load={smooth(frame / 130) * 1.25} salt={2} max={82} />
      </svg>

      <Copy>
        <Beat color={T.paper}>It comes back louder.</Beat>
        <Sub at={96} color={T.band}>
          Not a moral failing. An untreated condition finding an off switch.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

export const Q04TheNoise: React.FC = () => (
  <AbsoluteFill name="Q04 The honest alcohol question" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={150} name="The noise">
        <TheNoise />
      </TransitionSeries.Sequence>
      {/* Hard cut. It has to stop in one frame. */}
      <TransitionSeries.Sequence durationInFrames={100} name="Quiet">
        <Quiet />
      </TransitionSeries.Sequence>
      {/* Hard cut again — the return fades up from inside the scene. */}
      <TransitionSeries.Sequence durationInFrames={160} name="Louder">
        <Louder />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Q04"
          line="Say it out loud at assessment. It changes what they can help you with."
          signature="Something to be asked about, not judged for."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
