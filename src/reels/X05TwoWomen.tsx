import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * X05 — two women in a jungle. The only two-hander in Series X.
 *
 * WHY THIS ONE IS NOT ON THE PersonReel CHASSIS. That chassis takes one name,
 * one age, one quote. This reel's entire idea is that there are two of them and
 * that they did not know about each other, and the slate is explicit: do not
 * split them. So it is built by hand — but it keeps every rule the chassis
 * exists to enforce. The names are withheld until beat three. Beat three lands
 * on a hard cut, with no transition into it. There are no photographs. The
 * closing quote and its outlet are on screen together.
 *
 * THE REVEAL IS THE WHOLE ANIMATION. Two names at opposite ends of the frame, a
 * line drawing slowly between them, and then both names moving inward until
 * they sit side by side and the line is gone. Two things that were separate
 * becoming one frame. Nothing else happens in that beat and nothing else needs
 * to.
 *
 * THE BLANK PLATES IN BEATS 1-2 are the same two objects in the same two
 * positions, empty. The reveal is not a new image, it is the image you have
 * been looking at for seven seconds with the names finally in it.
 *
 * Both quotes are verbatim from their own conversation with each other, on
 * I'm a Celebrity Australia, 27 January 2025.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

/** Far apart, then together. The plates in beats 1-2 use the same two x's. */
const FAR_L = 230;
const FAR_R = 850;
const NEAR_L = 350;
const NEAR_R = 730;
const NAME_Y = 960;
const LEAD = 86;

const DRAW_AT = 46;
const DRAW_OVER = 90;
const CLOSE_AT = 150;
const CLOSE_OVER = 54;

const Name: React.FC<{ x: number; lines: string[] }> = ({ x, lines }) => (
  <>
    {lines.map((ln, i) => (
      <text
        key={ln}
        x={x}
        y={NAME_Y + i * LEAD}
        textAnchor="middle"
        fontFamily={grotesk}
        fontWeight={800}
        fontSize={64}
        letterSpacing={-2}
        fill={T.band}
      >
        {ln}
      </text>
    ))}
  </>
);

/** Beats 1-2. Two name plates with nobody's name on them yet. */
const TheJungle: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 14) / 26);

  return (
    <AbsoluteFill name="The jungle" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          {[FAR_L, FAR_R].map((x) => (
            <rect
              key={x}
              x={x - 150}
              y={1330}
              width={300}
              height={170}
              rx={10}
              fill={T.paper}
              stroke={T.line}
              strokeWidth={3}
            />
          ))}
        </g>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={78}>
          Two Australian women, decades apart, on a reality show in South Africa,
          found out they had the same diagnosis.
        </Beat>
        <Sub at={168} color={T.deep}>
          &ldquo;It always caused me terrible embarrassment that I couldn&rsquo;t
          keep up with all of those demands.&rdquo;
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

/** Beat 3. Hard cut onto this. */
const TheReveal: React.FC = () => {
  const frame = useReelFrame();
  const draw = interpolate(frame, [DRAW_AT, DRAW_AT + DRAW_OVER], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const close = interpolate(frame, [CLOSE_AT, CLOSE_AT + CLOSE_OVER], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const lx = FAR_L + (NEAR_L - FAR_L) * close;
  const rx = FAR_R + (NEAR_R - FAR_R) * close;
  const x0 = 400;
  const x1 = 660;

  return (
    <AbsoluteFill name="The reveal" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect
          x={x0}
          y={1000}
          width={(x1 - x0) * draw}
          height={6}
          fill={T.ember}
          opacity={1 - close}
        />
        <Name x={lx} lines={["Sigrid", "Thornton"]} />
        <Name x={rx} lines={["Geraldine", "Hickey"]} />
      </svg>
    </AbsoluteFill>
  );
};

/** Beat 4. Her words, in the moment it happened. */
const TheMoment: React.FC = () => (
  <AbsoluteFill name="The moment" style={{ backgroundColor: T.ember }}>
    <Payoff gap={30}>
      <Beat color={T.ink} size={66}>
        &ldquo;Getting that diagnosis is a huge validation that you&rsquo;re not
        dumb.&rdquo;
      </Beat>
      <Sub at={30} color={T.paper} size={40}>
        Geraldine Hickey
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

/** Beat 5. The quote and its outlet, together, with nothing of ours over it. */
const TheirWords: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Their words" style={{ backgroundColor: T.stone }}>
      <Payoff gap={38}>
        <Beat color={T.ink} size={62}>
          &ldquo;It really moved me to hear that I wasn&rsquo;t alone.&rdquo;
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
        Sigrid Thornton, I&rsquo;m a Celebrity Australia, 27 January 2025
      </div>
    </AbsoluteFill>
  );
};

export const X05TwoWomen: React.FC = () => (
  <AbsoluteFill name="X05 Two women in a jungle" style={{ backgroundColor: T.tint }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={200} name="The jungle">
        <TheJungle />
      </TransitionSeries.Sequence>
      {/* No transition here. Beat three is a hard cut, series-wide. */}
      <TransitionSeries.Sequence durationInFrames={140} name="The reveal">
        <TheReveal />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={110} name="The moment">
        <TheMoment />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Their words">
        <TheirWords />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={180} name="End card">
        <ReelEnd
          code="X05"
          line="Neither of them knew about the other."
          signature="Both diagnosed as adults, generations apart. People find out because someone else said it out loud first."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
