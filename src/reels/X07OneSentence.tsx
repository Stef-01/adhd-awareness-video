import { AbsoluteFill, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X07 — one sentence.
 *
 * The whole reel is a single post composer. The sentence types itself at real
 * speed with two genuine hesitations — the cursor stops, a few characters come
 * back out, and they are retyped. Those hesitations are the only "effect" in
 * the reel and they are what make it a person rather than a title card.
 *
 * ⚠️ THE DISCLOSURE WAS INVOLUNTARY. Her confidential medical records were
 * published after a database breach; she did not choose the moment. The slate
 * is explicit that framing this as a brave choice would be a factual error, so
 * nothing in the copy calls it brave, or a decision, or coming forward. The
 * hack is the story; the sentence is the reply.
 */

const TEXT = "Having ADHD, and taking medicine for it, is nothing to be ashamed of.";
const START = 40;

/**
 * Typing, with the backtracks left in. Keyframes are reel frames against
 * character count, so the two deletions are real reversals rather than a pause.
 */
const AT = [0, 66, 80, 88, 106, 184, 196, 204, 222, 310];
const CHARS = [0, 22, 22, 17, 22, 48, 48, 44, 48, TEXT.length];

const Composer: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 10) / 24);

  const count = Math.round(
    interpolate(frame - START, AT, CHARS, {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const shown = TEXT.slice(0, Math.max(0, count));
  // Break on a space, not on character 38 — a hard index split the sentence
  // mid-word ("for i / t, is nothing to"), which reads as a rendering fault
  // rather than as someone typing.
  const brk = shown.length <= 38 ? -1 : shown.lastIndexOf(" ", 38);
  const lineOne = brk < 0 ? shown : shown.slice(0, brk);
  const lineTwo = brk < 0 ? "" : shown.slice(brk + 1);
  // Inter at 42px runs about 21px a character here, measured off the render.
  const caretX = 164 + (lineTwo || brk >= 0 ? lineTwo.length : lineOne.length) * 21;

  // 52 reel frames a cycle — a text cursor, not a strobe.
  const caret = Math.sin(frame * 0.12) > 0 ? 1 : 0;
  const posted = smooth((frame - 300) / 12);

  return (
    <AbsoluteFill name="The composer" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={120} y={1080} width={840} height={520} rx={28} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <circle cx={190} cy={1160} r={34} fill={T.axis} />
          <rect x={244} y={1146} width={180} height={16} rx={8} fill={T.axis} />

          {/* The sentence, on two lines, as it is typed. */}
          <text x={164} y={1290} fontFamily={grotesk} fontWeight={500} fontSize={42} fill={T.ink}>
            {lineOne}
          </text>
          <text x={164} y={1352} fontFamily={grotesk} fontWeight={500} fontSize={42} fill={T.ink}>
            {lineTwo}
          </text>
          <rect
            x={caretX}
            y={brk >= 0 ? 1318 : 1256}
            width={4}
            height={44}
            fill={T.bronze}
            opacity={posted > 0.5 ? 0 : caret}
          />

          <rect
            x={740}
            y={1490}
            width={180}
            height={70}
            rx={35}
            fill={posted > 0.5 ? T.bronze : T.ink}
            opacity={0.9 + posted * 0.1}
          />
          <text
            x={830}
            y={1535}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={30}
            fill={T.paper}
          >
            Post
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const X07OneSentence: React.FC = () => (
  <PersonReel
    code="X07"
    ground={T.stone}
    artefact={<Composer />}
    hook="Criminals breach a medical database and publish an athlete's confidential records."
    hookColor={T.ink}
    cost="The implied accusation is doping. She did not choose the moment — someone else chose it for her."
    costColor={T.bronze}
    name="Simone Biles"
    credential="The most decorated gymnast in the world."
    moment="Within hours she replied, on her own account, aged"
    age="19"
    quote="Having ADHD, and taking medicine for it, is nothing to be ashamed of."
    source="Simone Biles — her own account, 13 September 2016"
    closing="One sentence, the same day, in her own words."
    signature="She was not given the choice. She answered anyway."
  />
);
