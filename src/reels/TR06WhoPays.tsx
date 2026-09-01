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
 * TR06 — who is paying for the reel you just watched. Series TR, the feed.
 *
 * NO COMPANY IS NAMED, and that is a legal decision as much as an editorial
 * one. Naming an Australian telehealth operator or a supplement brand in a
 * video would need a lawyer's read that we have not had. The reel describes
 * the shapes instead, which is more durable anyway: the specific operators
 * change every eighteen months and the funnel does not.
 *
 * Pairs with X19 — the reel about the man who read the advertisements — and
 * with PC12, which turns the same question on this account.
 *
 * DO NOT SAY that any named or unnamed provider is acting improperly. The reel
 * is about disclosure, not about wrongdoing: an ad you can identify as an ad is
 * fine, and the problem is only ever the one you cannot.
 */

const ROWS = [
  { t: "The free quiz", s: "that ends at one clinic's booking page" },
  { t: "The creator on commission", s: "a code in the caption, no disclosure on screen" },
  { t: "The supplement", s: "sold beside content about a condition it does not treat" },
  { t: "The waitlist ad", s: "dressed as awareness, timed to your worst week" },
];

const AT = 70;
const STEP = 54;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="Four shapes" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={618} rx={10} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={152} y={1092} fontFamily={slab} fontWeight={700} fontSize={42} fill={T.ink}>
            How it usually arrives
          </text>
          <text x={152} y={1134} fontFamily={grotesk} fontWeight={500} fontSize={25} fill={T.muted}>
            the shapes, not the brands
          </text>
          <rect x={152} y={1164} width={776} height={2} fill={T.line} />
        </g>

        {ROWS.map((r, i) => {
          const on = smooth((frame - AT - i * STEP) / 24);
          const y = 1240 + i * 112;
          return (
            <g key={r.t} opacity={on}>
              <rect x={152} y={y - 26} width={14} height={14} rx={4} fill={T.ember} />
              <text x={196} y={y} fontFamily={grotesk} fontWeight={700} fontSize={36} fill={T.ink}>
                {r.t}
              </text>
              <text x={196} y={y + 42} fontFamily={grotesk} fontWeight={500} fontSize={27} fill={T.slate}>
                {r.s}
              </text>
            </g>
          );
        })}
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={84}>
          Somebody paid for a lot of what you see about this.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const Turn: React.FC = () => (
  <AbsoluteFill name="An ad you can see" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        An ad you can identify as an ad is not the problem.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        The problem is the one you cannot. Ask who benefits if you click, every time, including here.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const TR06WhoPays: React.FC = () => (
  <AbsoluteFill name="TR06 reel" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="Artefact">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="An ad you can see">
        <Turn />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="TR06"
          line="Ask who benefits if you click."
          signature="No company is named here because that needs a lawyer, not a reel. See PC12, where we ask it about ourselves."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
