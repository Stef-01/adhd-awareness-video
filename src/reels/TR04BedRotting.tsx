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
 * TR04 — bed rotting. Series TR, the feed.
 *
 * ⚕ Clinical sign-off before posting, and a support line in the caption. This
 * reel sits closer to depression than anything else in Series TR, and the copy
 * is written to be safe if a viewer reads it at the worst moment rather than
 * the average one.
 *
 * Two columns, and then one question underneath both. The question — did you
 * choose it, and did it help — is the only thing in the reel doing real work,
 * and it is deliberately something a person can answer in two seconds without
 * any vocabulary.
 *
 * WHAT THE REEL WILL NOT DO is tell anyone which column they are in. It cannot
 * know, a reel is not an assessment, and the failure mode of this genre is
 * handing people a label for their worst week.
 *
 * DO NOT SAY that rest is laziness, that bed rotting is a symptom, or that
 * needing a lot of it means anything in particular. And do not imply the
 * viewer should be able to tell the difference reliably on their own — the end
 * card's advice is to tell someone, not to self-classify.
 *
 * REVIEW BY: August 2027.
 */

/** Pre-broken. Splitting on a character count at render time drops words. */
const REST = [["you decided", "to"], ["you got up when", "you meant to"], ["you felt", "better after"]];
const SHUTDOWN = [["it decided", "for you"], ["getting up was", "not available"], ["it did", "not help"]];

const AT = 80;
const STEP = 44;

const Col: React.FC<{ x: number; head: string; items: string[][]; accent: string }> = ({
  x,
  head,
  items,
  accent,
}) => {
  const frame = useReelFrame();
  return (
    <g>
      <rect x={x} y={1060} width={390} height={8} rx={4} fill={accent} opacity={smooth((frame - AT) / 20)} />
      <text x={x} y={1124} fontFamily={slab} fontWeight={700} fontSize={40} fill={T.ink} opacity={smooth((frame - AT) / 20)}>
        {head}
      </text>
      {items.map((lines, i) =>
        lines.map((ln, j) => (
          <text
            key={ln}
            x={x}
            y={1204 + i * 96 + j * 38}
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={30}
            fill={T.slate}
            opacity={smooth((frame - AT - 26 - i * STEP) / 22)}
          >
            {ln}
          </text>
        )),
      )}
    </g>
  );
};

const Artefact: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="Two columns" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <Col x={130} head="rest" items={REST} accent={T.blue} />
        <Col x={560} head="shutdown" items={SHUTDOWN} accent={T.ember} />

        <g opacity={smooth((frame - 260) / 30)}>
          <rect x={130} y={1520} width={820} height={170} rx={12} fill={T.ink} />
          {["Did you choose it,", "and did it help?"].map((ln, i) => (
            <text key={ln} x={168} y={1584 + i * 52} fontFamily={slab} fontWeight={700} fontSize={46} fill={T.band}>
              {ln}
            </text>
          ))}
        </g>
      </svg>

      <Copy>
        <Beat color={T.ink} size={88}>
          Bed rotting: rest, or shutdown?
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const TwoSeconds: React.FC = () => (
  <AbsoluteFill name="Two seconds" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={82}>
        One restores you. The other is what is left when nothing else is.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        We are not going to tell you which one yours is. A reel cannot know that.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const TR04BedRotting: React.FC = () => (
  <AbsoluteFill name="TR04 Bed rotting" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={340} name="Two columns">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Two seconds">
        <TwoSeconds />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="TR04"
          line="If it is most days, and it never helps, tell someone."
          signature="Not a diagnosis and not a test. If you are struggling right now, Lifeline is 13 11 14."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
