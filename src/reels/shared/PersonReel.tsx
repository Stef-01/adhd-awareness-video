import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../../adhd/fonts";
import { smooth } from "../../adhd/graphics/motion";
import { T } from "../../theme";
import { Beat, Copy, Payoff, Sub } from "./Copy";
import { ReelEnd } from "./ReelEnd";
import { useReelFrame } from "./tempo";

/**
 * The Series X chassis — "the people who said it out loud".
 *
 * Every reel in the series runs the same five beats, and the device is that
 * **the name is withheld until beat three**. You watch to find out who it is;
 * that is the entire retention mechanism, and it is why these are allowed to
 * run longer than anything else on the slate.
 *
 *   1 · the scene    one specific moment, third person, no name
 *   2 · the cost     what it went on to cost. still no name
 *   3 · the reveal   name and credential, on a HARD CUT
 *   4 · the moment   the diagnosis, and the age — the age does the work
 *   5 · their words  a verbatim quote, attributed on screen
 *
 * The rules this component enforces so an individual reel cannot break them:
 *
 * - **No photographs.** The reveal is type, always. Publicity images are
 *   rights-encumbered, and a real person's face beside a health service reads
 *   as endorsement, which AHPRA's advertising rules prohibit for clinical
 *   services. A name hitting the screen in the brand's own voice is a harder
 *   cut than a stock headshot anyway.
 * - **The quote and its outlet are on screen together.** `quote` cannot be
 *   rendered without `source`; they are one beat.
 * - **The story and the directory never touch.** Beats 1-5 are the person's
 *   own public account, third person, past tense. The end card is about the
 *   directory. Nothing of ours is laid over their words.
 *
 * Every quote passed in must be verbatim from the cited source. The slate's
 * rule is explicit: if we cannot produce the quote, we do not make the reel.
 */

/** Every Series X reel is this long, so Root.tsx needs one number. */
export const PERSON_REEL_FRAMES = 712;
/** With a coda. Only reels that pass one are this long. */
export const PERSON_REEL_CODA_FRAMES = 826;

const SCENE = 220;
const REVEAL = 74;
const MOMENT = 120;
const WORDS = 136;
const CODA = 120;
const END = 180;

/** Beat 3. A hard cut lands on this, never a fade. */
const Reveal: React.FC<{ name: string; credential: string }> = ({ name, credential }) => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="The reveal" style={{ backgroundColor: T.ink }}>
      <Payoff gap={28}>
        <Beat color={T.band} size={104}>
          {name}
        </Beat>
        <Sub at={20} color={T.paper} size={46}>
          {credential}
        </Sub>
      </Payoff>
      {/* A rule that draws under the name, so the cut has somewhere to land. */}
      <div
        style={{
          position: "absolute",
          left: 90,
          bottom: 300,
          height: 6,
          backgroundColor: T.ember,
          width: smooth(frame / 26) * 300,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Beat 4. The age is the number that does the work, so it is set largest.
 *
 * `age` is optional, and omitting it is sometimes mandatory rather than a
 * style choice: several people in this series have had an age attributed to
 * them by aggregators that the primary source does not support. Where the
 * outlet does not give one, we put none on screen and the beat carries only
 * what they said happened.
 */
const Moment: React.FC<{ age?: string; moment: string }> = ({ age, moment }) => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="The moment" style={{ backgroundColor: T.ember }}>
      <Payoff gap={24}>
        <Sub at={0} color={T.paper} size={age ? 52 : 68}>
          {moment}
        </Sub>
      </Payoff>
      {age ? (
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 1180,
            fontFamily: slab,
            fontWeight: 700,
            // Usually a bare number. Sometimes the figure that does the work is
            // a duration — "10 months" — which runs off a 1080 canvas at 200.
            fontSize: age.length > 4 ? 130 : 200,
            lineHeight: 1,
            color: T.ink,
            opacity: smooth((frame - 30) / 26),
            scale: `${0.9 + smooth((frame - 30) / 40) * 0.1}`,
          }}
        >
          {age}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Beat 5. Their words, and the outlet, and nothing of ours over the top. */
const Words: React.FC<{ quote: string; source: string }> = ({ quote, source }) => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Their words" style={{ backgroundColor: T.stone }}>
      <Payoff gap={38}>
        <Beat color={T.ink} size={58}>
          &ldquo;{quote}&rdquo;
        </Beat>
      </Payoff>
      <div
        style={{
          position: "absolute",
          left: 90,
          bottom: 220,
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 600,
          fontSize: 30,
          letterSpacing: 1,
          color: T.muted,
          opacity: smooth((frame - 40) / 26),
        }}
      >
        {source}
      </div>
    </AbsoluteFill>
  );
};

export const PersonReel: React.FC<{
  code: string;
  /** Beats 1-2: the artefact, full bleed. It runs under both, with no cut. */
  artefact: React.ReactNode;
  ground: string;
  hook: string;
  hookColor: string;
  cost: string;
  costColor: string;
  /** Reel frame the cost line arrives. Beat 2 starts around four seconds in. */
  costAt?: number;
  name: string;
  credential: string;
  moment: string;
  /** Omit where the primary source gives no age. See Moment above. */
  age?: string;
  quote: string;
  source: string;
  closing: string;
  signature: string;
  /**
   * An optional sixth beat, after their words and before the end card. Only
   * for reels whose image has somewhere left to arrive — X04 spends the whole
   * reel travelling backwards and has to land on the empty classroom chair,
   * which cannot happen before the quote without wrecking the order.
   */
  coda?: React.ReactNode;
}> = ({
  code,
  artefact,
  ground,
  hook,
  hookColor,
  cost,
  costColor,
  costAt = 168,
  name,
  credential,
  moment,
  age,
  quote,
  source,
  closing,
  signature,
  coda,
}) => (
  <AbsoluteFill name={`${code} ${name}`} style={{ backgroundColor: ground }}>
    <TransitionSeries>
      {/* Beats 1 and 2 are one unbroken shot. The artefact never cuts. */}
      <TransitionSeries.Sequence durationInFrames={SCENE} name="The scene">
        <AbsoluteFill name="Scene" style={{ backgroundColor: ground }}>
          {artefact}
          <Copy>
            <Beat color={hookColor} size={78}>
              {hook}
            </Beat>
            <Sub at={costAt} color={costColor} size={46}>
              {cost}
            </Sub>
          </Copy>
        </AbsoluteFill>
      </TransitionSeries.Sequence>

      {/* No transition. Beat 3 has to land on a hard cut. */}
      <TransitionSeries.Sequence durationInFrames={REVEAL} name="The reveal">
        <Reveal name={name} credential={credential} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={MOMENT} name="The moment">
        <Moment age={age} moment={moment} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={WORDS} name="Their words">
        <Words quote={quote} source={source} />
      </TransitionSeries.Sequence>

      {coda ? (
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 6 })}
        />
      ) : null}
      {coda ? (
        <TransitionSeries.Sequence durationInFrames={CODA} name="Coda">
          {coda}
        </TransitionSeries.Sequence>
      ) : null}

      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={END} name="End card">
        <ReelEnd code={code} line={closing} signature={signature} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
