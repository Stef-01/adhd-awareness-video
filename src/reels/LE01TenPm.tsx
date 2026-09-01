import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { PatternCard } from "./shared/PatternCard";
import { ReelEnd } from "./shared/ReelEnd";

/**
 * LE01 — the brain that finally starts at 10pm. Series LE, lived evidence.
 *
 * First reel of the block and the proof of the pattern-card device. Taken from
 * the post in the recon that sent 1,126 times against 1,250 likes.
 *
 * WHAT THIS BLOCK IS FOR. 246 reels and almost all of them are about a fact, a
 * system or a correction. Almost none say "here is a thing you do, and here is
 * what it means". That is the gap this fills, and it is the thing the
 * highest-sending posts in the category all do.
 *
 * THE TWO PANELS GO ON ONE SCREEN. The ✗ panel earns the send and the ✓ panel
 * earns the save, and the reason it works is that one scroll gets both. If a
 * future edit splits them across scenes to make room, the device is gone and
 * the reel is just a list.
 *
 * NOTHING CLINICAL IN THE ✓ PANEL. Everything in it is environmental or
 * behavioural — a stop time, a swap task, a consistent wake. The original
 * version of this panel recommends a melatonin dose behind a "discuss with your
 * doctor" hedge. That hedge does not do what it looks like it does, and this
 * reel does not need it to be useful.
 *
 * ✎ LIVED-EVIDENCE GATE. The behaviours described are the ones reported in the
 * delayed-phase literature and in the recon's own account of it. Before this
 * ships, one person who lives it should read the ✗ panel and say whether it is
 * their week or a stranger's guess at it. That review is the gate, and it is
 * not satisfied by the copy sounding right to us.
 *
 * DO NOT SAY that everyone with ADHD has this, and do not imply the late window
 * is a gift. The reel's whole position is that it is real, it is not chosen,
 * and it is expensive.
 */

const Pattern: React.FC = () => (
  <AbsoluteFill name="Pattern" style={{ backgroundColor: T.stone }}>
    <Copy>
      <Beat hard color={T.ink} size={86}>
        The brain that finally starts at 10pm.
      </Beat>
      <Sub at={30} color={T.muted} size={40}>
        The house goes quiet, the competing input drops, and focus arrives for
        the first time all day.
      </Sub>
    </Copy>

    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <PatternCard
        y={940}
        kind="looks"
        at={90}
        height={268}
        lines={[
          "Starts at 10pm what was impossible at 2pm.",
          "Cannot stop once it has started.",
          "The best work of the week, midnight to 3am.",
        ]}
      />
      <PatternCard
        y={1240}
        kind="helps"
        at={190}
        height={268}
        lines={[
          "A hard stop, set before the window opens.",
          "A wind-down task interesting enough to swap in.",
          "The same wake time, weekends included.",
        ]}
      />
    </svg>
  </AbsoluteFill>
);

const NotWasted: React.FC = () => (
  <AbsoluteFill name="Not wasted" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={86}>
        You were not wasting the day.
      </Beat>
      <Sub at={52} color={T.band} size={54}>
        It was the first hour that worked, and it arrived at the worst possible
        time.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const LE01TenPm: React.FC = () => (
  <AbsoluteFill name="LE01 The brain that starts at 10pm" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="Pattern">
        <Pattern />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Not wasted">
        <NotWasted />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="LE01"
          line="The late window is real, and it is not free."
          signature="One of a set. If this is your week, the rest of the patterns are on the grid."
          send="Send this to whoever calls you a night owl."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
