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
 * PC12 — the account you are watching. Series PC, on screen. The closer.
 *
 * PC05 and PC06 spend two reels applying a standard to other people. This one
 * turns the same standard around, on camera, and it is the reason the other two
 * are allowed to exist.
 *
 * WHAT THE REEL DOES NOT CLAIM, and this is deliberate: it does not state a
 * funding model, because stating one would require certainty we do not have on
 * screen, and inventing a reassuring sentence about money is precisely the
 * failure mode this series is about. Instead the last row turns the question
 * outward — ask who funds anything that tells you about your health, including
 * this — which is both honest and more useful than an answer.
 *
 * Everything else on the card is checkable against the rest of the build: the
 * directory does not assess or diagnose anyone (that is what the listed
 * clinicians do, and it is why every end card is worded the way it is); every
 * figure in this series carries its source on screen; and corrections get made
 * on the reel rather than in a caption nobody scrolls to.
 *
 * DO NOT SAY anything self-congratulatory. The tone is a disclosure form, not a
 * mission statement, and the artefact is deliberately the plainest thing in
 * either slate.
 *
 * REVIEW BY: whenever the positioning changes. If ADHDme ever does assess
 * anyone, this reel is wrong and must come down the same day.
 */

const ROWS = [
  ["What this is", "a vetted list of clinicians"],
  ["What it is not", "anyone who assesses or diagnoses you"],
  ["Every figure in this series", "has its source on screen"],
  ["When we get one wrong", "we correct it on the reel"],
];

const ROW_AT = 70;
const ROW_STEP = 52;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="The disclosure" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={620} rx={8} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={152} y={1092} fontFamily={grotesk} fontWeight={600} fontSize={19} letterSpacing={4} fill={T.muted}>
            DISCLOSURE
          </text>
          <rect x={152} y={1116} width={776} height={2} fill={T.line} />
        </g>

        {ROWS.map((r, i) => {
          const on = smooth((frame - ROW_AT - i * ROW_STEP) / 22);
          const y = 1188 + i * 118;
          return (
            <g key={r[0]} opacity={on}>
              <text x={152} y={y} fontFamily={grotesk} fontWeight={600} fontSize={24} fill={T.muted}>
                {r[0]}
              </text>
              <text x={152} y={y + 46} fontFamily={slab} fontWeight={700} fontSize={36} fill={T.ink}>
                {r[1]}
              </text>
              <rect x={152} y={y + 70} width={776} height={2} fill={T.line} />
            </g>
          );
        })}

        {/* The one we cannot answer, turned outward instead of guessed at. */}
        <g opacity={smooth((frame - 300) / 30)}>
          <rect x={110} y={1690} width={860} height={130} rx={8} fill={T.ink} />
          {["Ask who funds anything that tells", "you about your health. Including this."].map((ln, i) => (
            <text key={ln} x={152} y={1742 + i * 42} fontFamily={grotesk} fontWeight={600} fontSize={31} fill={T.band}>
              {ln}
            </text>
          ))}
        </g>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={84}>
          Every test we just applied to other people.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const DoNotAcceptIt: React.FC = () => (
  <AbsoluteFill name="Do not accept it" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={82}>
        If you would not accept it from them, do not accept it from us.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        If a claim in this series does not show you where it came from, that is
        a mistake. Tell us and we will fix the reel.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const PC12TheAccount: React.FC = () => (
  <AbsoluteFill name="PC12 The account you are watching" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="The disclosure">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Do not accept it">
        <DoNotAcceptIt />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="PC12"
          line="Check us the way we asked you to check them."
          signature="adhdme.au — a public-good directory. Assessment and diagnosis are done by the listed clinicians, not by us."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
