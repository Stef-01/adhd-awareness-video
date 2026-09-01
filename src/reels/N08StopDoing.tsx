import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "N08";
// One line each: the strike bar sits on a single row, so a wrap would leave
// the second line uncrossed.
const STOP = [
  "white-knuckling every week",
  "apologising constantly",
  "blaming your character",
  "starting over every Monday",
];

const Struck: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Struck" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={94}>Look at what you get to stop.</Headline>
      {STOP.map((t, i) => {
        const at = 30 + i * 34;
        return (
          <Interactive.Div
            key={t}
            name={`Stop ${i + 1}`}
            style={{
              position: "absolute",
              left: 90,
              top: 780 + i * 150,
              display: "inline-block",
              maxWidth: 780,
              fontFamily: grotesk,
              fontWeight: 700,
              fontSize: 56,
              lineHeight: 1.16,
              color: w.ink,
              opacity: interpolate(frame, [at, at + 20], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          >
            {t}
            <Interactive.Div
              name={`Strike ${i + 1}`}
              style={{
                position: "absolute",
                left: 0,
                top: 32,
                height: 8,
                borderRadius: 4,
                backgroundColor: w.accent,
                width: interpolate(frame, [at + 16, at + 40], ["0%", "100%"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                }),
              }}
            />
          </Interactive.Div>
        );
      })}
    </AbsoluteFill>
  );
};

const NotWhatYouStart: React.FC = () => {
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Not what you start" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={108} top={430}>The best part is not what you start.</Headline>
      <Sub color={w.soft} at={40} top={800} size={62}>
        It is what you get to stop.
      </Sub>
    </AbsoluteFill>
  );
};

const Somewhere: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 2);
  const fill = smooth((frame - 26) / 60);
  return (
    <AbsoluteFill name="Somewhere better" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <rect x={160} y={1200} width={720} height={220} rx={28} fill="none" stroke={w.ink} strokeWidth={14} />
        <rect x={888} y={1268} width={32} height={84} rx={10} fill={w.ink} />
        <rect x={190} y={1230} width={660 * fill} height={160} rx={14} fill={w.accent} />
      </svg>
      <Headline color={w.ink} size={100}>That is a lot of energy.</Headline>
      <Sub color={w.soft} at={54} top={640}>
        It has to go somewhere, and it stops going into holding yourself
        together.
      </Sub>
    </AbsoluteFill>
  );
};

export const N08StopDoing: React.FC = () => (
  <AbsoluteFill name="N08 What you get to stop" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={112} name="Not what you start"><NotWhatYouStart /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={193} name="Struck"><Struck /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={145} name="Somewhere better"><Somewhere /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="This is what the other side looks like." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
