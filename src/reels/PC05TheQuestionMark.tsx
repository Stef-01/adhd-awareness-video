import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * PC05 — the show that put a question mark on it. Series PC, on screen.
 *
 * ⚕ Second reader before publishing, same as PC06. Not clinical risk —
 * reputational.
 *
 * A title card assembles: THE GREAT ADHD MYTH. Then the question mark lands,
 * and then everything else fades and leaves the question mark alone on screen,
 * very large. The punctuation is the subject of the reel.
 *
 * Channel 4 broadcast "The Great ADHD Myth?" on Tuesday 18 August 2026,
 * presented by Dr Max Pemberton. Guardian review, Lucy Mangan, same day: it
 * will "incense and offend some of its viewers". The Independent, 20 August:
 * "most controversial show of the year". The Global ADHD Advocacy Network
 * condemned the title as "misleading and harmful" on 4 August, a fortnight
 * before it aired. r/ADHDUK, 50,000 members, called it "deeply invalidating";
 * Channel 4 responded to formal complaints on 21 August.
 *
 * WHAT THE REEL IS ABOUT, precisely: a question mark lets a programme put a
 * proposition in front of a million people without ever having to establish it.
 * That is a rhetorical device with a long history and it is entirely fair to
 * name it. It is not a claim about anyone's honesty.
 *
 * DO NOT SAY — and this is the whole discipline of the reel — anything about
 * Pemberton personally. No "grifter", no "denier", no motive attribution. The
 * outraged response is the response the format was built to harvest. We decline
 * to supply it, and we point at PC06 instead, which takes the sceptical case
 * seriously enough to concede four points to it.
 *
 * NO CLIPS, NO STILLS, NO LIKENESS. Series PC rule. The title is set in our own
 * type, as text, which is also the only way the punctuation can carry a reel.
 *
 * REVIEW BY: February 2027. If the programme is repeated or a regulator rules
 * on the complaints, this needs rewriting rather than re-dating.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const WORDS = ["THE", "GREAT", "ADHD", "MYTH"];
const WORD_AT = 50;
const WORD_STEP = 26;
const MARK_AT = 170;
const ISOLATE_AT = 250;

const TheTitle: React.FC = () => {
  const frame = useReelFrame();
  const mark = interpolate(frame, [MARK_AT, MARK_AT + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  // Everything but the punctuation steps back, and the punctuation grows.
  const alone = interpolate(frame, [ISOLATE_AT, ISOLATE_AT + 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

  return (
    <AbsoluteFill name="The title" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={1 - alone}>
          {WORDS.map((w, i) => (
            <text
              key={w}
              x={140}
              y={1180 + i * 116}
              fontFamily={slab}
              fontWeight={700}
              fontSize={102}
              fill={T.paper}
              opacity={smooth((frame - WORD_AT - i * WORD_STEP) / 18)}
            >
              {w}
            </text>
          ))}
        </g>

        {/* The subject of the reel. It ends up alone, which is the point. */}
        <text
          x={140 + alone * 300}
          y={1528 + alone * 60}
          fontFamily={slab}
          fontWeight={700}
          fontSize={102 + alone * 320}
          fill={T.ember}
          opacity={mark}
        >
          ?
        </text>

        <text
          x={140}
          y={1780}
          fontFamily={grotesk}
          fontWeight={500}
          fontSize={28}
          fill={T.grey}
          opacity={smooth((frame - ISOLATE_AT - 40) / 30)}
        >
          Channel 4, 18 August 2026
        </text>
      </svg>

      <Copy>
        <Beat color={T.paper} size={80}>
          A question mark lets a programme make a claim it never has to defend.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const NotAFinding: React.FC = () => (
  <AbsoluteFill name="Not a finding" style={{ backgroundColor: T.stone }}>
    <Payoff>
      <Beat color={T.ink} size={80}>
        That is a rhetorical device, not a finding.
      </Beat>
      <Sub at={52} color={T.deep} size={52}>
        The Global ADHD Advocacy Network called the title misleading a fortnight
        before it aired.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const PC05TheQuestionMark: React.FC = () => (
  <AbsoluteFill name="PC05 The show that put a question mark on it" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={340} name="The title">
        <TheTitle />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Not a finding">
        <NotAFinding />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="PC05"
          line="Watch it. Then ask what it actually established."
          signature="We are not going to call anyone a liar. The next reel concedes four points to the sceptical case before answering it."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
