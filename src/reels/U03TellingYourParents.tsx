import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { Kid } from "../adhd/graphics/Kid";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN = (frame: number, at: number, over = 20) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

/** Scene one. The sentence, in a bubble, the way it actually gets said. */
const WeWouldHaveKnown: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill
      name="We would have known"
      style={{
        backgroundColor: "#FFF0B5",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 84,
        paddingRight: 84,
      }}
    >
      <Interactive.Div
        name="Quote"
        style={{
          maxWidth: 820,
          backgroundColor: "#2B193D",
          color: "#FFF0B5",
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 82,
          lineHeight: 1.12,
          paddingTop: 42,
          paddingBottom: 42,
          paddingLeft: 46,
          paddingRight: 46,
          borderRadius: 54,
          borderBottomLeftRadius: 6,
          opacity: IN(frame, 0, 16),
          scale: interpolate(frame, [0, 30], [0.78, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.44, 0.64, 1),
            output: "perceptual-scale",
          }),
          rotate: interpolate(frame, [0, 30], ["-5deg", "-2deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        &ldquo;We would have known.&rdquo;
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/**
 * Scene two. 1996. The loud kid gets the referral arrow; the quiet one gets
 * nothing pointed at her at all. Not an accusation — just what was looked at.
 */
const NobodyWasLooking: React.FC = () => {
  const frame = useReelFrame();
  const sway = Math.sin(frame * 0.1);
  const arrow = smooth((frame - 66) / 32);

  return (
    <AbsoluteFill name="Nobody was looking" style={{ backgroundColor: "#2B193D" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <text
          x={540}
          y={1128}
          textAnchor="middle"
          fontFamily={slab}
          fontWeight={700}
          fontSize={104}
          fill="#47325C"
          opacity={smooth((frame - 8) / 26)}
        >
          1996
        </text>

        {/* The loud one, and the arrow that found him */}
        <g transform={`translate(348 ${1520 - Math.abs(Math.sin(frame * 0.22)) * 26}) scale(2.3)`} opacity={smooth((frame - 22) / 26)}>
          <Kid
            color="#FFF0B5"
            armL={42 + Math.sin(frame * 0.22) * 30}
            armR={-42 - Math.sin(frame * 0.22) * 30}
            legL={-24 * Math.sin(frame * 0.22)}
            legR={24 * Math.sin(frame * 0.22)}
          />
        </g>
        <g opacity={arrow}>
          <rect x={300} y={1240} width={14} height={110} rx={7} fill="#D4BCFF" />
          <path d="M 307 1382 L 268 1330 L 346 1330 Z" fill="#D4BCFF" />
          <text
            x={307}
            y={1208}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={32}
            fill="#D4BCFF"
          >
            referred
          </text>
        </g>

        {/* Her. No arrow. */}
        <g transform={`translate(748 ${1530 + sway * 4}) scale(2.3)`} opacity={smooth((frame - 40) / 26)}>
          <Kid
            color="#8F829A"
            armL={-4 + sway * 3}
            armR={4 - sway * 3}
            legL={-5}
            legR={5}
            headTilt={-9 + sway * 3}
          />
        </g>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#FFFDF8",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        They would not have.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 500,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#FFF0B5",
          opacity: IN(frame, 92, 26),
        }}
      >
        Nobody was looking at quiet kids in 1996.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. Permission, which is the thing the reel is actually giving. */
const WithoutPermission: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Without permission"
      style={{
        backgroundColor: "#D4BCFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 38,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#2B193D",
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        You are not accusing them of anything.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 62,
          lineHeight: 1.16,
          color: "#4F3076",
          opacity: IN(frame, 32, 24),
          translate: interpolate(frame, [32, 64], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        And you are allowed to do this without their permission.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const U03TellingYourParents: React.FC = () => (
  <AbsoluteFill
    name="U03 Telling your parents"
    style={{ backgroundColor: "#FFF0B5" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={128} name="We would have known">
        <WeWouldHaveKnown />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={170} name="Nobody was looking">
        <NobodyWasLooking />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={118} name="Without permission">
        <WithoutPermission />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="U03"
          line="They did their best with what was being looked for."
          signature="It was not much, and that is not your fault either."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
