import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { Adult } from "../adhd/graphics/Adult";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * TR09 — "everyone's got it these days". Series TR, the feed.
 *
 * The most common comment under every ADHD post on the internet, answered in a
 * form built to be pasted back underneath it. The utility IS the distribution:
 * if this reel works, its reach comes from people using it as a reply, not from
 * people watching it to the end.
 *
 * THE RATIO IS THE REEL. Four figures. One is medicated without a formal
 * diagnosis — the person the complaint is about. Three are diagnosed, might
 * benefit from medication, and are not receiving it. The complaint points at
 * the one and never at the three.
 *
 * SOURCE, read in full 31 August 2026: Cortese S, "Incidence of ADHD Diagnoses
 * on the Rise—Good or Bad News?", JAMA Network Open, 8 April 2026,
 * doi:10.1001/jamanetworkopen.2026.5784, open access — citing Massuti et al.,
 * Neurosci Biobehav Rev 2021;128:64-73: "for every individual receiving ADHD
 * medication without a formal diagnosis, there were approximately 3 diagnosed
 * individuals who might benefit from medication but do not receive it."
 * Cortese's own summary of the picture: "these data indicate underdiagnosis and
 * undertreatment of ADHD at the global level."
 *
 * WHAT THE RATIO IS NOT. It is not a claim that nobody is over-diagnosed, and
 * the reel does not make one — Z03 exists precisely because both things are
 * true of different people. It is a claim about which direction the imbalance
 * runs at a population level, which is the actual content of the comment being
 * answered.
 *
 * DO NOT SAY that anyone complaining is acting in bad faith. The whole design
 * of this reel is that it can be handed to them.
 *
 * REVIEW BY: August 2027, or when a newer undertreatment meta-analysis lands.
 */

const FLOOR = 1740;
const S = 1.5;
const HIPS = FLOOR - 72 * S;
const PITCH = 176;
const START_X = 200;

const REPLY_AT = 120;
const FIG_AT = 210;
const FIG_STEP = 26;

const TheComment: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const reply = smooth((frame - REPLY_AT) / 26);

  return (
    <AbsoluteFill name="The comment" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The comment, as it actually arrives. */}
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={150} rx={26} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <circle cx={182} cy={1105} r={34} fill={T.line} />
          <text x={240} y={1118} fontFamily={grotesk} fontWeight={600} fontSize={38} fill={T.slate}>
            Everyone&rsquo;s got it these days
          </text>
        </g>

        {/* The reply, and it is the whole product. */}
        <g opacity={reply}>
          <rect x={190} y={1216} width={780} height={160} rx={26} fill={T.ink} />
          {[
            "Prevalence hasn't moved. Diagnosis has.",
            "Those are two different sentences.",
          ].map((ln, i) => (
            <text key={ln} x={228} y={1276 + i * 46} fontFamily={grotesk} fontWeight={600} fontSize={34} fill={T.paper}>
              {ln}
            </text>
          ))}
        </g>

        {/* Each label sits over its own group. One long label across both ran
            into the other and printed as a single unreadable line. */}
        <text
          x={200}
          y={1470}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={19}
          letterSpacing={4}
          fill={T.muted}
          opacity={smooth((frame - FIG_AT) / 24)}
        >
          FOR EVERY ONE
        </text>

        {/* One, then three. The complaint only ever points at the one. */}
        {[0, 1, 2, 3].map((i) => (
          <g
            key={i}
            transform={`translate(${START_X + i * PITCH} ${HIPS}) scale(${S})`}
            opacity={smooth((frame - FIG_AT - i * FIG_STEP) / 20)}
          >
            <Adult color={i === 0 ? T.ember : T.axis} legL={5} legR={-5} />
          </g>
        ))}

        <text
          x={552}
          y={1470}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={19}
          letterSpacing={4}
          fill={T.muted}
          opacity={smooth((frame - FIG_AT - 3 * FIG_STEP) / 24)}
        >
          THERE ARE ABOUT THREE
        </text>

        {[
          { x: 200, t: "medicated, undiagnosed" },
          { x: 552, t: "diagnosed, untreated" },
        ].map((c) => (
          <text
            key={c.t}
            x={c.x}
            y={1810}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={25}
            fill={T.slate}
            opacity={smooth((frame - FIG_AT - 90) / 26)}
          >
            {c.t}
          </text>
        ))}
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={88}>
          &ldquo;Everyone&rsquo;s got it these days.&rdquo;
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const TheOtherWay: React.FC = () => (
  <AbsoluteFill name="The other way" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        The ratio runs three to one — the other way.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Underdiagnosis and undertreatment are still the bigger problem, globally.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const TR09EveryonesGotIt: React.FC = () => (
  <AbsoluteFill name="TR09 Everyone's got it these days" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={330} name="The comment">
        <TheComment />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="The other way">
        <TheOtherWay />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="TR09"
          line="Copy that into the replies."
          signature="Massuti et al. 2021, in Cortese, JAMA Network Open, April 2026. It is not a claim that nobody is over-diagnosed — see Z03."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
