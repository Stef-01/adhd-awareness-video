import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN = (frame: number, at: number, over = 20) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

// The timestamp beside their message, counting up while nothing else happens.
const STAMPS = [
  { at: 30, label: "2 days ago" },
  { at: 76, label: "3 weeks ago" },
  { at: 122, label: "2 months ago" },
  { at: 168, label: "4 months ago" },
];

// Two attempts at a reply, both deleted. The only other motion in the reel.
const DRAFTS = [
  { start: 92, len: 26, text: "hey so sorry, I" },
  { start: 176, len: 30, text: "I know it's been ages" },
];

const Thread: React.FC = () => {
  const frame = useReelFrame();

  let stamp = STAMPS[0].label;
  for (const s of STAMPS) if (frame >= s.at) stamp = s.label;

  // Whichever draft is currently being typed then deleted.
  let typed = "";
  for (const d of DRAFTS) {
    const t = frame - d.start;
    if (t >= 0 && t < d.len * 2) {
      const chars =
        t < d.len
          ? Math.floor((t / d.len) * d.text.length)
          : Math.floor((1 - (t - d.len) / d.len) * d.text.length);
      typed = d.text.slice(0, Math.max(0, chars));
    }
  }
  const caret = Math.floor(frame / 14) % 2 === 0;

  return (
    <AbsoluteFill name="Thread" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* Their message. It never changes. */}
        <g opacity={IN(frame, 6, 22)}>
          <rect x={120} y={1120} width={640} height={132} rx={46} fill={T.panel} />
          <text
            x={164}
            y={1176}
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={38}
            fill={T.tint}
          >
            are you around this weekend?
          </text>
          <text
            x={164}
            y={1224}
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={30}
            fill={T.grey}
          >
            {stamp}
          </text>
        </g>

        {/* The reply box. Empty, with the cursor, for the entire reel. */}
        <g opacity={IN(frame, 16, 22)}>
          <rect
            x={120}
            y={1560}
            width={840}
            height={116}
            rx={58}
            fill="none"
            stroke={T.grey}
            strokeWidth={4}
          />
          <text
            x={172}
            y={1632}
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={38}
            fill={T.paper}
          >
            {typed}
            <tspan fill={T.band} opacity={caret ? 1 : 0}>
              |
            </tspan>
          </text>
        </g>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.paper,
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        You didn&rsquo;t reply for four months and now you can&rsquo;t.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 660,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: T.band,
          opacity: IN(frame, 208, 26),
        }}
      >
        It wasn&rsquo;t coldness. It was one un-started task that grew teeth.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** What they think happened, which is the part that hurts. */
const WhatTheyThink: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="What they think"
      style={{
        backgroundColor: T.tint,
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
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: T.ink,
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        They probably think you went off them.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.18,
          color: T.ember,
          opacity: IN(frame, 32, 24),
        }}
      >
        The four-month message is allowed to just say: my brain ate this one.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const K04TheDrift: React.FC = () => (
  <AbsoluteFill name="K04 The friendship you let drift" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={252} name="Thread">
        <Thread />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={126} name="What they think">
        <WhatTheyThink />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="K04"
          line="Out of sight applies to people too."
          signature="Send this to the one you have been meaning to message."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
