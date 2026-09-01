import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Z04 — half of it isn't true.
 *
 * A hundred tiles, the shape of a feed. Then fifty-one of them go dark, fast,
 * one at a time. Then of the ones still lit, all but four dim to half — the
 * nuanced ones. Two waves of extinguishing and what is left is almost nothing.
 *
 * The turn is the second wave, when even the "accurate" ones step back. A
 * percentage cannot do what an emptying grid does.
 *
 * DO NOT SAY, from the slate: that people who recognise themselves in a video
 * are the problem. They are not — the problem is how hard it is to get an
 * answer afterwards, and the end card says so. Self-recognition is not
 * self-diagnosis, and the same data that makes this reel possible also shows
 * a genuine correction of decades of under-recognition in women.
 */

const TILES = 100;
const COLS = 10;
const PITCH = 88;
const X0 = 100;
const Y0 = 1000;

const FIRST_WAVE = 120;
const SECOND_WAVE = 244;

/** 48.7% accurate, 4.1% nuanced. Deterministic, so the grid is stable. */
const DARK: number[] = [];
const NUANCED: number[] = [];
for (let i = 0; i < TILES; i++) {
  if ((i * 37) % 100 < 51) DARK.push(i);
}
// All four must miss DARK or the 4.1% renders as three tiles: 58 collided.
for (const i of [7, 23, 61, 81]) if (!DARK.includes(i)) NUANCED.push(i);

const TheFeed: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="The feed" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {Array.from({ length: TILES }, (_, i) => {
          const arrived = Math.min(1, Math.max(0, (frame - 24 - i * 0.4) / 12));
          const d = DARK.indexOf(i);
          // Wave one: fifty-one go out, one at a time, fast.
          const out = d >= 0 ? Math.min(1, Math.max(0, (frame - FIRST_WAVE - d * 2) / 6)) : 0;
          // Wave two: of what is left, all but four step back to half.
          const kept = d < 0 && !NUANCED.includes(i);
          const stepped = kept ? Math.min(1, Math.max(0, (frame - SECOND_WAVE) / 30)) : 0;

          return (
            <rect
              key={i}
              x={X0 + (i % COLS) * PITCH}
              y={Y0 + Math.floor(i / COLS) * PITCH}
              width={78}
              height={76}
              rx={9}
              fill={T.band}
              opacity={arrived * (1 - out * 0.94) * (1 - stepped * 0.55)}
            />
          );
        })}
      </svg>

      <Copy>
        <Beat color={T.paper} size={84}>
          Two clinical psychologists rated the top hundred ADHD TikToks.
        </Beat>
        <Sub at={300} color={T.band}>
          48.7% of symptom claims were accurate. 4.1% were nuanced.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const NotWhereYouStop: React.FC = () => (
  <AbsoluteFill name="Not where you stop" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink}>Self-recognition is not self-diagnosis.</Beat>
      <Sub at={48} color={T.paper} size={58}>
        A video can be where you notice. It cannot be where you stop.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Z04HalfOfIt: React.FC = () => (
  <AbsoluteFill name="Z04 Half of it isn't true" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={300} name="The feed">
        <TheFeed />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={146} name="Not where you stop">
        <NotWhereYouStop />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Z04"
          line="People finding themselves in a video are not the problem."
          signature="How hard it is to get an answer afterwards is the problem."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
