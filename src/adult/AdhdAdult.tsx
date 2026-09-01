import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { LogoOpen } from "./LogoOpen";
import { HookDesk } from "./HookDesk";
import { Undiagnosed } from "./Undiagnosed";
import { TwiceTitle } from "./TwiceTitle";
import { TwoBars } from "./TwoBars";
import { Cancelling } from "./Cancelling";
import { Blame } from "./Blame";
import { Gateway } from "./Gateway";
import { TwoDoors } from "./TwoDoors";
import { Cost } from "./Cost";
import { WhyExists } from "./WhyExists";
import { Curated } from "./Curated";
import { AdultCta } from "./AdultCta";

export const AdhdAdult: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Adult campaign" style={{ backgroundColor: "#E9D6B4" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={80} name="LogoOpen">
          <LogoOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={230} name="HookDesk">
          <HookDesk />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={165} name="Undiagnosed">
          <Undiagnosed />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={110} name="TwiceTitle">
          <TwiceTitle />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={215} name="TwoBars">
          <TwoBars />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={195} name="Cancelling">
          <Cancelling />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={230} name="Blame">
          <Blame />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={175} name="Gateway">
          <Gateway />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={235} name="TwoDoors">
          <TwoDoors />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={160} name="Cost">
          <Cost />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={190} name="WhyExists">
          <WhyExists />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={210} name="Curated">
          <Curated />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={175} name="AdultCta">
          <AdultCta />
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
          width: interpolate(frame, [0, 2249], ["0px", "1080px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </AbsoluteFill>
  );
};
