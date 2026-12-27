import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { Booked } from "./Booked";
import { NotTrained } from "./NotTrained";
import { Underneath } from "./Underneath";
import { NotEvidence } from "./NotEvidence";
import { Referral } from "./Referral";
import { Prepared } from "./Prepared";
import { SharedCare } from "./SharedCare";
import { WalkOut } from "./WalkOut";
import { GpCta } from "./GpCta";

export const AdhdGp: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Why a specialised GP" style={{ backgroundColor: "#FFF0B5" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={185} name="Booked">
          <Booked />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={205} name="NotTrained">
          <NotTrained />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={235} name="Underneath">
          <Underneath />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={205} name="NotEvidence">
          <NotEvidence />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={215} name="Referral">
          <Referral />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={215} name="Prepared">
          <Prepared />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={220} name="SharedCare">
          <SharedCare />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={210} name="WalkOut">
          <WalkOut />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={190} name="GpCta">
          <GpCta />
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
          backgroundColor: "rgba(43, 25, 61, 0.14)",
        }}
      />
      <Interactive.Div
        name="Progress rail fill"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          height: 12,
          backgroundColor: "#9660D8",
          width: interpolate(frame, [0, 1799], ["0px", "1080px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </AbsoluteFill>
  );
};
