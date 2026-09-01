import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { T } from "../theme";
import { Beat, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";

/**
 * CM19 — the thing nobody says out loud. Series CM, and the only silent one.
 *
 * SPEC AMENDED. The slate planned this as "the comment we could not stop
 * thinking about" — one real comment from a real person, held on screen with no
 * commentary. That reel cannot be built. We have no comment and no permission,
 * and AD03 already carries the rule that public words written for one purpose
 * do not become our content just because they are public.
 *
 * What is kept is the device, which was always the valuable part: one line,
 * held, with nothing built around it. What changes is whose line it is. This
 * one is ours, which means we are accountable for it, which is the only version
 * we are entitled to make.
 *
 * WHY THERE IS NOTHING ON SCREEN. Every other reel in this library earns
 * attention with an artefact. This one earns it by refusing to, and the refusal
 * only works once — if a second CM reel does this, both of them become a
 * mannerism. It is the last reel in the block for that reason.
 *
 * THE SEND LINE IS THE WHOLE DESIGN. "Send this with nothing written" is the
 * only instruction in the library that asks somebody to say less. A person who
 * cannot find the words for this is exactly who it is for, and requiring a
 * caption from them would defeat it.
 *
 * DO NOT ADD A STATISTIC. Not one, not even a true one. The moment a number
 * appears, this becomes an argument, and an argument is a thing you win rather
 * than a thing you send.
 */

const Unsaid: React.FC = () => (
  <AbsoluteFill name="Unsaid" style={{ backgroundColor: T.ink }}>
    <Payoff gap={54}>
      <Beat at={22} color={T.paper} size={82}>
        There is a version of this you have never said out loud.
      </Beat>
      {/* A long way after. The gap is the reel. */}
      <Sub at={210} color={T.band} size={52}>
        Somebody scrolling past has not said it either.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

const NotTheOnly: React.FC = () => (
  <AbsoluteFill name="Not the only" style={{ backgroundColor: T.stone }}>
    <Payoff>
      <Sub at={0} color={T.bronze} size={54}>
        You are not the only one carrying it.
      </Sub>
      <Beat at={30} color={T.ink} size={82}>
        You are the only one who thinks you are.
      </Beat>
    </Payoff>
  </AbsoluteFill>
);

export const CM19TheThingUnsaid: React.FC = () => (
  <AbsoluteFill name="CM19 The thing nobody says out loud" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={410} name="Unsaid">
        <Unsaid />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Not the only">
        <NotTheOnly />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="CM19"
          line="The silence is the symptom. It is not the evidence."
          signature="Nothing else on screen, on purpose. It is the only reel here that does this and it stays that way."
          send="Send this with nothing written."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
