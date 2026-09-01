import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * AD04 — ninety seconds, one email. Series AD, advocacy.
 *
 * The first advocacy reel and the block's proof. The rule for the whole block
 * is that every reel converts agreement into one act completable on a phone in
 * under five minutes, and any reel that ends in "get involved" is cut. This one
 * is the shortest possible version of that: the email, typed on screen, with a
 * clock running beside it.
 *
 * THE CLOCK IS THE ARGUMENT. Everything else here is decoration. People do not
 * write to their MP because they imagine it as a project, and the only thing
 * that changes that belief is watching the whole thing take less time than the
 * reel does. So the counter is real — it runs at wall-clock speed against the
 * reel's own frame count, and it stops at 90.
 *
 * DO NOT MAKE THE EMAIL LONGER TO SOUND MORE SERIOUS. Every additional clause
 * costs a viewer. Four lines: who you are, what you want, which recommendation,
 * when you would like an answer. Electorate offices sort by volume on a topic,
 * not by eloquence.
 *
 * DO NOT NAME A PARTY, A MINISTER OR AN ELECTORATE. The letter works whoever
 * holds the seat, and naming anyone dates the reel and picks a side we have no
 * business picking. SC21 carries the same instruction.
 *
 * [needs sourcing] on the recommendation number. The letter references "the
 * inquiry's recommendations" generically on screen, which is deliberate — a
 * specific number here has to be checked and dated before build, and re-checked
 * every budget. If it cannot be checked, the generic version ships and is still
 * useful.
 */

const LINES = [
  { at: 60, text: "I live in your electorate." },
  { at: 120, text: "I am writing about ADHD assessment waits." },
  { at: 190, text: "Which of the inquiry’s recommendations" },
  { at: 235, text: "have been funded?" },
  { at: 300, text: "I would appreciate a reply in writing." },
];

const TheEmail: React.FC = () => {
  const frame = useReelFrame();
  /** Real seconds against the reel's own clock, stopped at ninety. */
  const seconds = Math.min(
    90,
    Math.round(interpolate(frame, [40, 360], [0, 90], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })),
  );

  return (
    <AbsoluteFill name="The email" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={90} y={870} width={900} height={520} rx={16} fill={T.paper} stroke={T.line} strokeWidth={3} />
        <rect x={90} y={870} width={900} height={92} rx={16} fill={T.soft} />
        <rect x={90} y={946} width={900} height={16} fill={T.soft} />
        <text x={130} y={928} fontFamily={grotesk} fontWeight={700} fontSize={28} letterSpacing={3} fill={T.muted}>
          TO: MY LOCAL MEMBER
        </text>
        {LINES.map((l, i) => (
          <text
            key={l.text}
            x={130}
            y={1038 + i * 68}
            fontFamily={grotesk}
            fontWeight={i >= 2 && i <= 3 ? 700 : 500}
            fontSize={36}
            fill={i >= 2 && i <= 3 ? T.ink : T.slate}
            opacity={smooth((frame - l.at) / 14)}
          >
            {l.text}
          </text>
        ))}

        {/* The clock. The whole reel is this number staying small. */}
        <text x={990} y={1560} textAnchor="end" fontFamily={slab} fontWeight={700} fontSize={96} fill={T.ember}>
          {seconds}s
        </text>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={92}>
          One email. Ninety seconds.
        </Beat>
        <Sub at={30} color={T.muted} size={42}>
          Offices sort by how many people wrote about one thing. Not by how well.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const ThatWasIt: React.FC = () => (
  <AbsoluteFill name="That was it" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={86}>
        That was the whole thing.
      </Beat>
      <Sub at={52} color={T.band} size={54}>
        It works whoever holds your seat, and the answer you get back is the
        story either way.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const AD04NinetySeconds: React.FC = () => (
  <AbsoluteFill name="AD04 Ninety seconds, one email" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={360} name="The email">
        <TheEmail />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="That was it">
        <ThatWasIt />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="AD04"
          line="Ask one question. Ask it in writing."
          signature="No party named on purpose. The letter is the same whoever holds the seat."
          send="Send this to your electorate group chat."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
