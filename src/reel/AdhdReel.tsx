import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { NightHook } from "./NightHook";
import { Doomscroll } from "./Doomscroll";
import { TooManyProjects } from "./TooManyProjects";
import { AlwaysBehind } from "./AlwaysBehind";
import { Glimmer } from "./Glimmer";
import { Recognise } from "./Recognise";
import { NotAFlaw } from "./NotAFlaw";
import { ReelCta } from "./ReelCta";

export const AdhdReel: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Outreach reel" style={{ backgroundColor: "#2B193D" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={165} name="NightHook">
          <NightHook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={200} name="Doomscroll">
          <Doomscroll />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={195} name="TooManyProjects">
          <TooManyProjects />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={195} name="AlwaysBehind">
          <AlwaysBehind />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={210} name="Glimmer">
          <Glimmer />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={150} name="Recognise">
          <Recognise />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={145} name="NotAFlaw">
          <NotAFlaw />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />
        <TransitionSeries.Sequence durationInFrames={160} name="ReelCta">
          <ReelCta />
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
          backgroundColor: "rgba(255, 240, 181, 0.18)",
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
          width: interpolate(frame, [0, 1349], ["0px", "1080px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </AbsoluteFill>
  );
};
