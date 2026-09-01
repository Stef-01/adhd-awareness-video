import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Z07 — the guideline nobody funded.
 *
 * Twelve endorsements stack up fast and build a solid block of institutional
 * credibility filling most of the screen. Then one line renders underneath:
 * implementation funding. A cursor blinks. Nothing follows it, and the blink
 * keeps going against that whole wall of agreement above.
 *
 * The turn is the blinking cursor with nothing after it. It has to be allowed
 * to sit there — the empty field is the reel, and cutting away from it early
 * would let the wall of endorsements be the last thing you saw.
 *
 * DO NOT SAY, from the slate: that ADHDme wrote or contributed to the
 * guideline. We did not. We vet against it, which is a different claim and the
 * only one being made anywhere here.
 */

const ENDORSERS = [
  "RACGP",
  "RANZCP",
  "RACP",
  "Australian Psychological Society",
  "Speech Pathology Australia",
  "Occupational Therapy Australia",
  "ACPA",
  "AAPI",
  "ADHD WA",
  "The ADHD Foundation",
  "ADHD Australia",
  "World Federation of ADHD",
];

const TOP = 1010;
const ROW = 54;
const FUNDING_AT = 172;

const TheWall: React.FC = () => {
  const frame = useReelFrame();
  // 52 reel frames a cycle — a text cursor, not a strobe.
  const caret = Math.sin(frame * 0.12) > 0 ? 1 : 0;

  return (
    <AbsoluteFill name="The wall" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {ENDORSERS.map((name, i) => (
          <text
            key={name}
            x={130}
            y={TOP + i * ROW}
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={36}
            fill={T.paper}
            opacity={smooth((frame - 40 - i * 8) / 14)}
          >
            {name}
          </text>
        ))}

        <rect
          x={130}
          y={TOP + ENDORSERS.length * ROW - 6}
          width={820}
          height={3}
          rx={1.5}
          fill={T.slate}
          opacity={smooth((frame - FUNDING_AT + 14) / 20)}
        />

        {/* One line, and then nothing after it, for the rest of the shot. */}
        <text
          x={130}
          y={TOP + ENDORSERS.length * ROW + 68}
          fontFamily={slab}
          fontWeight={700}
          fontSize={46}
          fill={T.band}
          opacity={smooth((frame - FUNDING_AT) / 20)}
        >
          implementation funding
        </text>
        <rect
          x={686}
          y={TOP + ENDORSERS.length * ROW + 26}
          width={5}
          height={54}
          fill={T.band}
          opacity={caret * smooth((frame - FUNDING_AT - 20) / 16)}
        />
      </svg>

      <Copy>
        <Beat color={T.paper} size={84}>
          Australia has a national ADHD guideline. Endorsed by everyone.
        </Beat>
        <Sub at={300} color={T.band}>
          NHMRC-approved. 132 recommendations.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const Noted: React.FC = () => (
  <AbsoluteFill name="Noted" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink} size={80}>
        The Senate recommended that governments invest in implementing it.
      </Beat>
      <Sub at={54} color={T.paper} size={60}>
        That recommendation was &ldquo;noted&rdquo;.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Z07TheGuideline: React.FC = () => (
  <AbsoluteFill name="Z07 The guideline nobody funded" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={300} name="The wall">
        <TheWall />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={146} name="Noted">
        <Noted />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Z07"
          line="Everyone agreed. Nobody paid for it."
          signature="It is also the most defensible definition of an ADHD-literate clinician that exists."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
