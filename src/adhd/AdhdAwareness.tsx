import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { CardAttention } from "./scenes/CardAttention";
import { CardMovement } from "./scenes/CardMovement";
import { Classroom } from "./scenes/Classroom";
import { Cta } from "./scenes/Cta";
import { Girls } from "./scenes/Girls";
import { LogoBumper } from "./scenes/LogoBumper";
import { Playground } from "./scenes/Playground";
import { Qualifier } from "./scenes/Qualifier";
import { SignListen } from "./scenes/SignListen";
import { SignLoses } from "./scenes/SignLoses";
import { SignMotor } from "./scenes/SignMotor";
import { SignSeated } from "./scenes/SignSeated";
import { SignUnfinished } from "./scenes/SignUnfinished";
import { SignWaiting } from "./scenes/SignWaiting";
import { Turn } from "./scenes/Turn";

export const AdhdAwareness: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Campaign" style={{ backgroundColor: "#E9D6B4" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={85} name="Logo bumper">
          <LogoBumper />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={210} name="Playground">
          <Playground />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={110} name="Turn">
          <Turn />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={170} name="Classroom">
          <Classroom />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={70} name="Card 01">
          <CardAttention />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={130} name="Sign 01 listening">
          <SignListen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={130} name="Sign 02 losing things">
          <SignLoses />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={120} name="Sign 03 unfinished">
          <SignUnfinished />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={70} name="Card 02">
          <CardMovement />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={130} name="Sign 04 seated">
          <SignSeated />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={130} name="Sign 05 waiting">
          <SignWaiting />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={120} name="Sign 06 motor">
          <SignMotor />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={140} name="Girls">
          <Girls />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={175} name="Qualifier">
          <Qualifier />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={150} name="Call to action">
          <Cta />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Interactive.Div
        name="Progress rail track"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1080,
          height: 12,
          backgroundColor: "rgba(25, 26, 23, 0.14)",
        }}
      />
      <Interactive.Div
        name="Progress rail fill"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          height: 12,
          backgroundColor: "#B0632C",
          width: interpolate(frame, [0, 1799], ["0px", "1080px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </AbsoluteFill>
  );
};
