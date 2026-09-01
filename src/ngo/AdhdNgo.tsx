import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { flip } from "@remotion/transitions/flip";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { Logo } from "../adhd/graphics/Logo";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "../reels/shared/ReelEnd";
import { T } from "../theme";
import { Voiceover } from "./Voiceover";

/**
 * ADHDme — the journey. 2:00, 1080x1920. `AdhdNgo`.
 *
 * ONE PERSON, START TO FINISH, for organisations who want to know what actually
 * happens if they send someone here.
 *
 * ── THE SHOT LIST IS THE POINT ────────────────────────────────────────────────
 * An early pass put a centred phone and a top-left headline in six consecutive
 * scenes and read as a slide deck. Every scene now has its own frame AND its own
 * copy position, and the two vary independently:
 *
 *      framing                              copy
 *   1  macro — no device, field fills it     bottom, centred
 *   2  wide — two figures in empty room      top left
 *   3  inventory — ticks on the one cool     top left
 *      ground in the film
 *   4  tilted -7deg, bleeding off the base   top left
 *   5  full bleed — feed edge to edge        bottom left, over a scrim
 *   6  calm — the one symmetrical shot       top, centred
 *   7  close, pushing 1.10 -> 1.20           top left
 *   8  full-bleed cards, no device           top left AND bottom left
 *   9  arc — cards rotating out of frame     NONE for seven seconds, then centred
 *  10  close two-shot — scene 2 pushed in    top left
 *  11  flip — the listing turning over       top left
 *  12  type only                             centred, middle
 *
 * Scene 5 is calm and centred *because* everything either side of it is tilted,
 * cropped or full-bleed. Scene 8 is silent for eight seconds because nothing in
 * it needs saying — the swipe is visible. Both only work as beats if they are
 * the only one of their kind.
 *
 * ── HARMONY ──────────────────────────────────────────────────────────────────
 * Every size, radius, stroke and margin comes from the tokens below. Before this
 * pass the film used 21 different type sizes and 11 different corner radii,
 * which is what made it feel unresolved even once the layout was correct.
 *
 * Anything full-width is centred on 540 and symmetric about it: the device
 * (150..930), the cards (90..990), the feed tiles (60..1020), the chips (both
 * rows exactly 850 wide, so they start at the same x), the buttons, the mic.
 *
 * ── WHAT SHE TALKS TO IS NOT A CHAT ──────────────────────────────────────────
 * One text box, the way you talk to ChatGPT — a placeholder, a microphone, and
 * her own words transcribing in as one unbroken utterance. No assistant replies.
 *
 * ── THE PICKING IS THE TAILORING ─────────────────────────────────────────────
 * Scene 7 puts her own words on screen as the criteria the list is filtered on,
 * before any listing appears, and each listing shows which of her needs it
 * answers. `NEEDS` is lifted word for word out of `SPOKEN`; if one changes,
 * change both.
 *
 * ── THE SLEEP THREAD ─────────────────────────────────────────────────────────
 * The film's second argument, and the one that needs a clinician to resolve.
 * Her GP's third brush-off is "you're only sleeping a few hours a night" — which
 * is not stupid, it is the most reasonable-sounding way an ADHD presentation
 * gets missed in the mother of a toddler. The doctor she matches with asks the
 * question that separates them — "were you like this before the baby?" — and
 * says why she can tell. That is what the tailoring in scene 7 is *for*.
 *
 * ── NUMBERS ON SCREEN ────────────────────────────────────────────────────────
 * Two. $1,200 for private psychiatry, and $399 for the GP she matches with. The
 * first is the wall — "$1,200 to find out if she even has it" — and it is what
 * makes the second land. No wait times anywhere.
 */

// ── Tokens ──────────────────────────────────────────────────────────────────

/** Type scale. Every font size in this film is one of these. */
const TYPE = {
  d1: 116, // the payoff, once
  d2: 100, // headline
  d3: 88, // headline, where it has to wrap three lines
  h1: 72, // the turn, loud
  h2: 56, // the turn
  b1: 44, // a card's name, a feed tile
  b2: 36, // bubble, transcript, button
  b3: 30, // chip, reason
  c1: 26, // the clock, and nothing else
} as const;

/** Corner radii. `device` is only for the phone; pills are computed. */
const R = { sm: 16, md: 24, lg: 32, device: 56 } as const;

/** Stroke weights. */
const W = { hair: 3, rule: 5, mark: 7 } as const;

const GUT = 90; // the page gutter, shared with the rest of the repo
const PAD = 48; // padding inside any card or panel
const MID = 540; // everything full-width is symmetric about this

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const IN = (frame: number, at: number, over = 22) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

const RISE = (frame: number, at: number, px = 28) =>
  interpolate(frame, [at, at + 32], [`0px ${px}px`, "0px 0px"], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

// ── Shared parts ────────────────────────────────────────────────────────────

/** The device. 150..930, so it is symmetric about MID. */
const PH = { x: 150, y: 700, w: 780, h: 1150 };
const SC = { x: 176, y: 726, w: 728, h: 1098 };

const Phone: React.FC<{
  screen: string;
  chrome: string;
  on?: number;
  t?: string;
}> = ({ screen, chrome, on = 1, t }) => (
  <g opacity={on} transform={t}>
    <rect x={PH.x} y={PH.y} width={PH.w} height={PH.h} rx={R.device} fill={chrome} />
    <rect x={SC.x} y={SC.y} width={SC.w} height={SC.h} rx={R.lg + 8} fill={screen} />
  </g>
);

/**
 * A stethoscope, worn by whichever figure is the clinician.
 *
 * Scene 2 read as two anonymous shapes with no way to tell which one was the GP.
 * Both consult scenes now put this on the clinician, which also makes the rhyme
 * between them legible: same object, opposite outcome.
 */
const Stethoscope: React.FC<{ x: number; y: number; s: number; color: string }> = ({
  x,
  y,
  s,
  color,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d="M -14 -12 C -21 14 -8 27 0 27 C 8 27 21 14 14 -12"
      stroke={color}
      strokeWidth={4}
      fill="none"
      strokeLinecap="round"
    />
    <path d="M 0 27 L 0 38" stroke={color} strokeWidth={4} strokeLinecap="round" fill="none" />
    <circle cx={0} cy={45} r={7.5} fill={color} />
  </g>
);

/** A speech bubble that lands with a small overshoot, rather than fading up. */
const Said: React.FC<{
  lines: string[];
  x: number;
  y: number;
  w: number;
  fill: string;
  ink: string;
  at: number;
}> = ({ lines, x, y, w, fill, ink, at }) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [at, at + 12, at + 22], [0.86, 1.05, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const h = PAD / 2 + lines.length * (TYPE.b2 + 10) + 2;
  return (
    <g
      opacity={IN(frame, at, 14)}
      transform={`translate(${x + w / 2} ${y + h / 2}) scale(${pop}) translate(${-x - w / 2} ${-y - h / 2})`}
    >
      <rect x={x} y={y} width={w} height={h} rx={R.md} fill={fill} />
      {lines.map((line, i) => (
        <text
          key={line}
          x={x + PAD / 2 + 2}
          y={y + 44 + i * (TYPE.b2 + 10)}
          fontFamily={grotesk}
          fontWeight={500}
          fontSize={TYPE.b2}
          fill={ink}
        >
          {line}
        </text>
      ))}
    </g>
  );
};

/**
 * The one headline a scene is allowed, plus a second only where it turns.
 * `centre` is used by exactly three scenes, and that is the point of it.
 */
const Line: React.FC<{
  children: React.ReactNode;
  color: string;
  at?: number;
  size?: number;
  top?: number;
  name?: string;
  centre?: boolean;
}> = ({ children, color, at = 0, size = TYPE.d2, top = 250, name = "Line", centre }) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name={name}
      style={{
        position: "absolute",
        left: GUT,
        top,
        width: 1080 - GUT * 2,
        maxWidth: 1080 - GUT * 2,
        fontFamily: grotesk,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 0.99,
        letterSpacing: -4,
        textAlign: centre ? "center" : "left",
        color,
        opacity: IN(frame, at, 20),
        translate: RISE(frame, at, 30),
      }}
    >
      {children}
    </Interactive.Div>
  );
};

// ---------------------------------------------------------------------------
// 1 · MACRO. No device. The field is the whole shot, copy centred at the base.
// ---------------------------------------------------------------------------

const QUERY = "adhd in women";

const SUGGESTIONS = [
  "adhd in women symptoms",
  "adhd in women checklist",
  "adhd in women after a baby",
];

const Wondered: React.FC = () => {
  const frame = useCurrentFrame();
  const typed = QUERY.slice(
    0,
    Math.floor(
      interpolate(frame, [35, 105], [0, QUERY.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );

  return (
    <AbsoluteFill name="Wondered" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* A LIT search field on a dark ground. It was sInk on ink before —
            about 1.2:1 — so neither the field nor its suggestions read as UI. */}
        <g opacity={IN(frame, 8, 24)}>
          <rect x={GUT} y={740} width={900} height={140} rx={70} fill={T.stone} />
          <circle cx={GUT + PAD + 38} cy={806} r={22} fill="none" stroke={T.muted} strokeWidth={W.rule} />
          <line
            x1={GUT + PAD + 54}
            y1={822}
            x2={GUT + PAD + 74}
            y2={842}
            stroke={T.muted}
            strokeWidth={W.rule}
            strokeLinecap="round"
          />
          <text x={GUT + PAD + 114} y={828} fontFamily={grotesk} fontWeight={500} fontSize={TYPE.h2} fill={T.ink}>
            {typed}
          </text>
          <rect
            x={GUT + PAD + 118 + typed.length * 28}
            y={774}
            width={W.rule}
            height={68}
            fill={T.bronze}
            opacity={frame % 30 < 15 ? 1 : 0.1}
          />
        </g>
        {/* The autocomplete drops out of the field, on its own panel. */}
        <g opacity={IN(frame, 108, 18)}>
          <rect x={GUT} y={900} width={900} height={296} rx={R.lg} fill={T.sPaper} />
        </g>
        {SUGGESTIONS.map((sug, i) => (
          <text
            key={sug}
            x={GUT + PAD}
            y={986 + i * 90}
            fontFamily={grotesk}
            fontWeight={i === 2 ? 700 : 500}
            fontSize={TYPE.b2}
            fill={i === 2 ? T.bronze : T.slate}
            opacity={IN(frame, 112 + i * 16, 16)}
          >
            {sug}
          </text>
        ))}
      </svg>

      <Line color={T.paper} at={66} top={1400} size={TYPE.d2} centre>
        She has wondered for two years.
      </Line>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 2 · WIDE. Two of them, small, in a lot of empty room. Figures at 290 and 790,
//     which puts their midpoint on MID.
// ---------------------------------------------------------------------------

const TheGP: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="The GP" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={140} y={1800} width={800} height={12} rx={6} fill={T.sLine} />
        <g transform="translate(290 1740) scale(1.6)" opacity={IN(frame, 20, 24)}>
          <Adult
            color={T.bronze}
            armL={8}
            armR={-6}
            legL={4}
            legR={-4}
            headTilt={4 + smooth((frame - 340) / 55) * 10}
          />
        </g>
        <g transform="translate(790 1740) scale(1.6)" opacity={IN(frame, 20, 24)}>
          <Adult color={T.slate} armL={-10} armR={12} legL={-4} legR={4} lean={-3} />
        </g>
        <g opacity={IN(frame, 20, 24)}>
          <Stethoscope x={790} y={1656} s={1.6} color={T.sPaper} />
        </g>

        {/* What she actually walked in with. She gets one turn; he gets three. */}
        <Said
          lines={["I can't finish anything.", "I've been like this", "since school."]}
          x={190}
          y={900}
          w={470}
          fill={T.bronze}
          ink={T.soft}
          at={50}
        />
        <Said
          lines={["You're too successful", "to have it."]}
          x={430}
          y={1096}
          w={470}
          fill={T.sPaper}
          ink={T.slate}
          at={130}
        />
        <Said
          lines={["You've got a uni degree."]}
          x={430}
          y={1246}
          w={540}
          fill={T.sPaper}
          ink={T.slate}
          at={210}
        />
        {/* The one that is hardest to argue with, and the reason this is missed
            in mothers of toddlers. Scene 10 exists to undo exactly this. She
            gets no reply to it — her head just drops, which is the whole beat. */}
        <Said
          lines={["You've got a toddler.", "You're not sleeping.", "That is all this is."]}
          x={430}
          y={1350}
          w={470}
          fill={T.sPaper}
          ink={T.slate}
          at={275}
        />
      </svg>

      <Line color={T.ink} at={0}>
        So she asked her GP.
      </Line>
      <Line color={T.bronze} at={370} size={TYPE.h1} top={560} name="Turn">
        And that was that.
      </Line>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 3 · THE COST OF BEING BELIEVED. Dusk ground — the only cool scene in the film,
//     and it is the flattest, quietest one on purpose.
//
//     A brush-off is not a single bad appointment. She took the advice, because
//     it was reasonable advice from a doctor and she is not a difficult person.
//     Eighteen months went into it. This scene is the interest on scene 2, and
//     without it the film skips straight from "he was wrong" to "she found
//     someone better", which is not what happens to anybody.
//
//     Device: an inventory. Four ticks land and every one of them is a yes.
// ---------------------------------------------------------------------------

const ADVICE = [
  "in bed by nine",
  "no screens after eight",
  "cut the coffee",
  "sleep when she sleeps",
];

const SheTried: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="She tried it" style={{ backgroundColor: T.blueDeep }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <rect x={GUT} y={840} width={900} height={540} rx={R.lg} fill={T.bluePanel} />
        {ADVICE.map((a, i) => {
          const at = 40 + i * 50;
          const y = 940 + i * 120;
          return (
            <g key={a} opacity={IN(frame, at, 20)}>
              <g transform={`translate(${GUT + PAD + 30} ${y}) scale(${smooth((frame - (at + 12)) / 14)})`}>
                <circle cx={0} cy={0} r={30} fill={T.tint} />
                <path
                  d="M -13 1 L -4 11 L 13 -10"
                  stroke={T.blueDeep}
                  strokeWidth={W.mark}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
              <text
                x={GUT + PAD + 88}
                y={y + 14}
                fontFamily={grotesk}
                fontWeight={700}
                fontSize={TYPE.b1}
                fill={T.paper}
              >
                {a}
              </text>
            </g>
          );
        })}
      </svg>

      <Line color={T.paper} at={0}>
        So she did what he said.
      </Line>
      <Line color={T.tint} at={215} size={TYPE.h2} top={1500} name="Turn">
        Eighteen months of it. She still could not start anything.
      </Line>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 3 · TILTED. Held at an angle, bleeding off the base of frame.
// ---------------------------------------------------------------------------

// Private psychiatric assessment does not have a price, it has a range, and the
// range is the point: she cannot even work out what this is going to cost.
const CLINICS = [
  { who: "psychiatrist, private", price: "$2,000" },
  { who: "psychiatrist, private", price: "$1,200" },
  { who: "assessment clinic", price: "$1,500" },
  { who: "paediatric only", price: "not taking adults" },
  { who: "psychiatrist, telehealth", price: "$1,850" },
];

const TheSearch: React.FC = () => {
  const frame = useCurrentFrame();
  // 1.12, not 1.16: at 1.16 the top corner of the device reached the turn line.
  const held = `translate(${MID} 1500) rotate(-7) scale(1.12) translate(${-MID} -1500)`;

  return (
    <AbsoluteFill name="The search" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g transform={held}>
          <Phone screen={T.paper} chrome={T.deep} on={IN(frame, 0, 24)} />
          {CLINICS.map((c, i) => {
            // Each result arrives from the right, so the list assembles.
            const on = IN(frame, 30 + i * 30, 22);
            const y = 800 + i * 200;
            return (
              <g key={`${c.who}${i}`} opacity={on} transform={`translate(${(1 - on) * 260} 0)`}>
                <rect x={210} y={y} width={660} height={168} rx={R.md} fill={T.soft} />
                <text x={210 + PAD} y={y + 62} fontFamily={slab} fontWeight={700} fontSize={TYPE.b2} fill={T.ink}>
                  {c.who}
                </text>
                <text x={210 + PAD} y={y + 124} fontFamily={grotesk} fontWeight={700} fontSize={TYPE.b3} fill={T.mid}>
                  {c.price}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      <Line color={T.ink} at={0} size={TYPE.d3}>
        Then she looked at the clinics near her.
      </Line>
      <Line color={T.deep} at={185} size={TYPE.h2} top={450} name="Turn">
        $1,200 to $2,000, to find out if she even has it.
      </Line>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 4 · FULL BLEED. The feed edge to edge, no device. This is the doomscroll — it
//     should feel like being in it, not like watching someone hold a phone.
// ---------------------------------------------------------------------------

const FEED = [
  "you reheated it four times",
  "forty-one tabs open",
  "you are not just tired",
  "too successful to have it",
  "the 2am search history",
];

const SCRIM_TOP = 1480;

const TheReels: React.FC = () => {
  const frame = useCurrentFrame();
  // Fast, then decelerating hard onto the tile that carries her GP's line back.
  // Settles at 440 so no tile is cut through its own text by the scrim.
  const scroll = interpolate(frame, [12, 115], [-560, 440], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.1, 0.9, 0.2, 1),
  });

  return (
    <AbsoluteFill name="The reels" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {FEED.map((f, i) => {
          const hit = f === "too successful to have it";
          const y = 240 + i * 300 - scroll;
          return (
            <g key={f}>
              <rect x={60} y={y} width={960} height={260} rx={R.md} fill={hit ? T.ember : T.sInk} />
              <text
                x={60 + PAD}
                y={y + 148}
                fontFamily={grotesk}
                fontWeight={700}
                fontSize={hit ? TYPE.h2 : TYPE.b1}
                fill={hit ? T.ink : T.tint}
              >
                {f}
              </text>
            </g>
          );
        })}
        {/* The copy needs a floor, since the feed runs under it. The rule makes
            the edge read as a deliberate panel rather than a clipped tile. */}
        <rect x={0} y={SCRIM_TOP} width={1080} height={1920 - SCRIM_TOP} fill={T.ink} />
        <rect x={0} y={SCRIM_TOP} width={1080} height={W.rule} fill={T.bronze} opacity={0.7} />
      </svg>

      <Line color={T.paper} at={0} top={1560} size={TYPE.d3}>
        The internet kept telling her.
      </Line>
      <Line color={T.band} at={125} size={TYPE.h2} top={1746} name="Turn">
        Including the bit her GP said.
      </Line>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 5 · CALM. The only symmetrical shot in the film — device, logo, button and
//     headline all centred on MID. It reads as a change of gear precisely
//     because nothing else is framed like this.
// ---------------------------------------------------------------------------

const OpensSite: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Opens the site" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <Phone screen={T.paper} chrome={T.deep} on={IN(frame, 0, 20)} />
        <g opacity={IN(frame, 55, 18)}>
          <rect x={MID - 350} y={1360} width={700} height={128} rx={64} fill={T.bronze} />
          <text
            x={MID}
            y={1438}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={TYPE.b2}
            fill={T.soft}
          >
            Find someone who will assess you
          </text>
        </g>
      </svg>

      {/* The lockup is live type, so it sits over the screen rather than in it. */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 940,
          width: 1080,
          display: "flex",
          justifyContent: "center",
          opacity: IN(frame, 22, 18),
        }}
      >
        <Logo size={150} inkColor={T.ink} squareColor={T.ember} jitter={Math.sin(frame * 0.2)} />
      </div>

      <Line color={T.ink} at={0} centre>
        So she opened adhdme.au
      </Line>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 6 · CLOSE, AND PUSHING IN. One text box. She talks to it.
// ---------------------------------------------------------------------------

const SPOKEN = [
  "I'd prefer a woman.",
  "My family is Chinese and",
  "nobody in it calls this real.",
  "I have a toddler. I have not",
  "slept properly in two years.",
  "The last GP said no wonder",
  "I can't concentrate.",
  "I need someone who knows",
  "the difference.",
  "And I might be twice",
  "exceptional.",
];

const SPOKEN_CHARS = SPOKEN.reduce((acc, l) => acc + l.length + 1, 0);
const BOX = { x: 216, y: 760, w: 648, h: 650 };

const TheSpeaking: React.FC = () => {
  const frame = useCurrentFrame();
  // A slow push over the whole scene, so one static shot stays alive. 1.20 is
  // the ceiling: past it the microphone and the button leave the frame.
  const push = interpolate(frame, [0, 460], [1.1, 1.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.linear,
  });
  const spoken = Math.floor(
    interpolate(frame, [60, 400], [0, SPOKEN_CHARS], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const talking = frame > 52 && frame < 412;
  const secs = Math.min(
    59,
    Math.floor(
      interpolate(frame, [52, 412], [3, 58], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );

  return (
    <AbsoluteFill name="The speaking" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g transform={`translate(${MID} 1220) scale(${push}) translate(${-MID} -1220)`}>
          <Phone screen={T.paper} chrome={T.panel} on={IN(frame, 0, 20)} />

          {/* One box. Not a thread. */}
          <g opacity={IN(frame, 25, 20)}>
            <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} rx={R.lg} fill={T.stone} />
            <rect
              x={BOX.x}
              y={BOX.y}
              width={BOX.w}
              height={BOX.h}
              rx={R.lg}
              fill="none"
              stroke={T.line}
              strokeWidth={W.hair}
            />

            {/* The placeholder, which her own words then replace. */}
            <text
              x={BOX.x + PAD - 12}
              y={BOX.y + 62}
              fontFamily={grotesk}
              fontWeight={500}
              fontSize={TYPE.b2}
              fill={T.grey}
              opacity={1 - smooth((frame - 56) / 18)}
            >
              Tell us what you need
            </text>

            {SPOKEN.map((line, i) => {
              const before = SPOKEN.slice(0, i).reduce((a, l) => a + l.length + 1, 0);
              const shown = line.slice(0, Math.max(0, spoken - before));
              return (
                <text
                  key={line}
                  x={BOX.x + PAD - 12}
                  y={BOX.y + 62 + i * 54}
                  fontFamily={grotesk}
                  fontWeight={500}
                  fontSize={TYPE.b2}
                  fill={T.ink}
                >
                  {shown}
                </text>
              );
            })}
          </g>

          {/* The microphone, and the room noise it is hearing. */}
          <g opacity={IN(frame, 56, 20)}>
            <circle cx={MID} cy={1470} r={62} fill={talking ? T.bronze : T.axis} />
            <rect x={MID - 12} y={1440} width={24} height={40} rx={12} fill={T.soft} />
            <path
              d={`M ${MID - 24} 1478 A 24 24 0 0 0 ${MID + 24} 1478`}
              stroke={T.soft}
              strokeWidth={W.mark - 1}
              fill="none"
              strokeLinecap="round"
            />
            {[-4, -3, -2, -1, 1, 2, 3, 4].map((k) => {
              const h = talking ? 14 + Math.abs(Math.sin(frame * 0.14 + k)) * 46 : 8;
              return (
                <rect
                  key={k}
                  x={MID + k * 34 - (k > 0 ? 0 : 8)}
                  y={1470 - h / 2}
                  width={8}
                  height={h}
                  rx={4}
                  fill={T.mid}
                />
              );
            })}
          </g>

          {/* And then the one button. */}
          <g opacity={IN(frame, 420, 22)}>
            <rect x={MID - 260} y={1560} width={520} height={104} rx={52} fill={T.bronze} />
            <text
              x={MID}
              y={1626}
              textAnchor="middle"
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={TYPE.b2}
              fill={T.soft}
            >
              Find my matches
            </text>
          </g>

          <text
            x={BOX.x + BOX.w - 8}
            y={732}
            textAnchor="end"
            fontFamily={slab}
            fontWeight={700}
            fontSize={TYPE.c1}
            fill={T.grey}
            opacity={IN(frame, 60, 24)}
          >
            {`0:${secs}`}
          </text>
        </g>
      </svg>

      <Line color={T.paper} at={0} size={TYPE.d3}>
        So she told it what she needed.
      </Line>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 7 · CARDS, full bleed. Her words become the filter; each listing shows which
//     of her needs it answers. The picking IS the tailoring.
// ---------------------------------------------------------------------------

/**
 * Lifted word for word out of SPOKEN. Both rows total exactly 850px including
 * their gaps, so both start at the same x and the block is symmetric on MID.
 */
const NEEDS: { label: string; w: number; row: number }[] = [
  { label: "woman", w: 200, row: 0 },
  { label: "Chinese-Australian", w: 340, row: 0 },
  { label: "first-generation", w: 310, row: 0 },
  { label: "mothers", w: 200, row: 1 },
  { label: "maternal mental health", w: 360, row: 1 },
  { label: "twice exceptional", w: 290, row: 1 },
];

const CHIP_ROW_W = 890;
const CHIP_X = (1080 - CHIP_ROW_W) / 2;

/**
 * What each listing answers. These have to be things a clinician profile would
 * plausibly carry — special interests and populations seen — not facts about
 * the patient. "No school records" was the giveaway in the earlier version: no
 * clinic lists that, because it is her problem, not their attribute.
 */
const MATCHES = [
  { who: "GP · woman", chips: "Chinese-Australian · maternal mental health" },
  { who: "GP · woman", chips: "twice exceptional · adult ADHD" },
  { who: "GP · woman", chips: "Mandarin · telehealth only" },
  { who: "GP · woman", chips: "perinatal · sees parents" },
];

const CARD = { x: GUT, w: 1080 - GUT * 2, h: 200, step: 236, top: 760 };

const TheOptions: React.FC = () => {
  const frame = useCurrentFrame();
  const lift = smooth((frame - 225) / 36);

  return (
    <AbsoluteFill name="The options" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* Her words, now the filter. They arrive before any listing does, so
            the order on screen says the tailoring came first. */}
        {NEEDS.map((n, i) => {
          const x =
            CHIP_X +
            NEEDS.filter((o, j) => o.row === n.row && j < i).reduce((a, o) => a + o.w + 20, 0);
          const y = 500 + n.row * 84;
          const on = IN(frame, i * 14, 16);
          return (
            <g key={n.label} opacity={on} transform={`translate(0 ${(1 - on) * 14})`}>
              <rect x={x} y={y} width={n.w} height={64} rx={32} fill={T.soft} />
              <rect
                x={x}
                y={y}
                width={n.w}
                height={64}
                rx={32}
                fill="none"
                stroke={T.bronze}
                strokeWidth={W.hair}
              />
              <text
                x={x + n.w / 2}
                y={y + 43}
                textAnchor="middle"
                fontFamily={grotesk}
                fontWeight={700}
                fontSize={TYPE.b3}
                fill={T.deep}
              >
                {n.label}
              </text>
            </g>
          );
        })}

        {MATCHES.map((m, i) => {
          const on = IN(frame, 100 + i * 28, 20);
          const first = i === 0;
          const y = CARD.top + i * CARD.step;
          const avatarCx = CARD.x + PAD + 40;
          const textX = avatarCx + 40 + 28;
          return (
            <g
              key={m.chips}
              opacity={on * (first ? 1 : 1 - lift * 0.55)}
              transform={`translate(${(1 - on) * 320} ${first ? -lift * 34 : lift * i * 12}) translate(${MID} ${y + CARD.h / 2}) scale(${first ? 1 + lift * 0.04 : 1}) translate(${-MID} ${-y - CARD.h / 2})`}
            >
              <rect x={CARD.x} y={y} width={CARD.w} height={CARD.h} rx={R.lg} fill={first ? T.ink : T.soft} />
              <circle cx={avatarCx} cy={y + 78} r={40} fill={first ? T.band : T.tint} />
              <text
                x={textX}
                y={y + 74}
                fontFamily={slab}
                fontWeight={700}
                fontSize={TYPE.b1}
                fill={first ? T.paper : T.ink}
              >
                {m.who}
              </text>
              <text
                x={textX}
                y={y + 138}
                fontFamily={grotesk}
                fontWeight={500}
                fontSize={TYPE.b3}
                fill={first ? T.band : T.muted}
              >
                {m.chips}
              </text>
              {/* The one number in the film. Opposite the name, not over the
                  reasons — it collided with them when it sat lower. */}
              {first ? (
                <text
                  x={CARD.x + CARD.w - PAD}
                  y={y + 84}
                  textAnchor="end"
                  fontFamily={grotesk}
                  fontWeight={800}
                  fontSize={TYPE.h1}
                  fill={T.band}
                  opacity={IN(frame, 240, 18)}
                >
                  $399
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>

      <Line color={T.ink} at={0} size={TYPE.d3}>
        Matched on what she actually said.
      </Line>
      <Line color={T.deep} at={270} size={TYPE.h2} top={1740} name="Turn">
        One price, before she books.
      </Line>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 8 · ARC, AND SILENT. Two cards rotate out of frame, the third stays. No copy
//     at all for the first eight seconds — the swipe is visible, so saying
//     "she swiped" was telling the audience what it could already see.
// ---------------------------------------------------------------------------

const KEPT = [
  "Chinese-Australian",
  "maternal mental health",
  "mothers with ADHD",
  "twice exceptional",
];

const SWIPE_CARD = { x: 200, y: 1010, w: 680, h: 540 };

const TheSwipe: React.FC = () => {
  const frame = useCurrentFrame();
  const avatarCx = SWIPE_CARD.x + PAD + 48;

  return (
    <AbsoluteFill name="The swipe" style={{ backgroundColor: T.ember }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {[0, 1, 2].map((i) => {
          const away = smooth((frame - (25 + i * 48)) / 28);
          const keep = i === 2;
          const dir = i === 0 ? -1 : 1;
          const grow = keep ? 1 + smooth((frame - 105) / 38) * 0.09 : 1;
          return (
            <g
              key={i}
              transform={`translate(${keep ? 0 : dir * away * 1200} ${keep ? 0 : away * 120}) rotate(${keep ? 0 : dir * away * 22} ${MID} 1280) translate(${MID} 1280) scale(${grow}) translate(${-MID} -1280)`}
              opacity={keep ? IN(frame, 8, 16) : IN(frame, 6 + i * 48, 14) * (1 - away)}
            >
              <rect
                x={SWIPE_CARD.x}
                y={SWIPE_CARD.y}
                width={SWIPE_CARD.w}
                height={SWIPE_CARD.h}
                rx={R.lg}
                fill={keep ? T.ink : T.soft}
              />
              <circle cx={avatarCx} cy={SWIPE_CARD.y + 120} r={48} fill={keep ? T.band : T.tint} />
              {keep ? (
                <g>
                  <text
                    x={avatarCx + 48 + 28}
                    y={SWIPE_CARD.y + 136}
                    fontFamily={slab}
                    fontWeight={700}
                    fontSize={TYPE.b1}
                    fill={T.paper}
                  >
                    GP &middot; woman
                  </text>
                  {/* Left edge shared with the avatar, so the card has one
                      vertical alignment rather than two. */}
                  {KEPT.map((r, k) => (
                    <text
                      key={r}
                      x={avatarCx - 48}
                      y={SWIPE_CARD.y + 250 + k * 52}
                      fontFamily={grotesk}
                      fontWeight={500}
                      fontSize={TYPE.b3}
                      fill={T.tint}
                    >
                      {r}
                    </text>
                  ))}
                  <text
                    x={avatarCx - 48}
                    y={SWIPE_CARD.y + 498}
                    fontFamily={grotesk}
                    fontWeight={800}
                    fontSize={TYPE.h1}
                    fill={T.band}
                  >
                    $399
                  </text>
                </g>
              ) : (
                <g>
                  <rect x={avatarCx + 48 + 28} y={SWIPE_CARD.y + 98} width={330} height={30} rx={R.sm - 1} fill={T.mid} />
                  <rect x={avatarCx + 48 + 28} y={SWIPE_CARD.y + 148} width={220} height={24} rx={12} fill={T.axis} />
                </g>
              )}
            </g>
          );
        })}
      </svg>

      <Line color={T.paper} at={128} size={TYPE.h1} top={480} centre name="Turn">
        She picked one.
      </Line>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 9 · CLOSE TWO-SHOT. The same setup as scene 2 and the opposite outcome, so it
//     is deliberately the same shot pushed in: figures at 2.8 rather than 1.6,
//     cropped at the waist. The clinician wears the stethoscope, as in scene 2.
//
//     This is where the sleep thread resolves. The GP's third line — "you're
//     only sleeping a few hours a night" — is the most reasonable-sounding way
//     this gets missed in the mother of a toddler, and it takes a clinician to
//     separate the two. She asks the one question that does it, and says why
//     she can tell.
// ---------------------------------------------------------------------------

const HERS = [
  "Yes. Long before her.",
  "Everyone just said I was tired.",
];

const TheRoom: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = smooth((frame - 135) / 72);

  return (
    <AbsoluteFill name="The room" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g transform="translate(260 1840) scale(2.8)" opacity={IN(frame, 20, 24)}>
          <Adult
            color={T.bronze}
            armL={10}
            armR={-8}
            legL={3}
            legR={-3}
            headTilt={-2 - smooth((frame - 275) / 65) * 5}
          />
        </g>
        <g transform="translate(820 1840) scale(2.8)" opacity={IN(frame, 20, 24)}>
          <Adult color={T.slate} armL={-8} armR={10} legL={-3} legR={3} lean={-2} />
        </g>
        <g opacity={IN(frame, 20, 24)}>
          <Stethoscope x={820} y={1696} s={2.8} color={T.sPaper} />
        </g>

        {/* The question that separates them. */}
        <Said
          lines={["Were you like this", "before the baby?"]}
          x={1080 - GUT - 460}
          y={640}
          w={460}
          fill={T.sPaper}
          ink={T.slate}
          at={65}
        />

        {/* Hers. It keeps going, which is the difference from scene 2. */}
        <g opacity={IN(frame, 135, 20)}>
          <rect
            x={GUT}
            y={860}
            width={360 + 300 * grow}
            height={78 + 46 * grow}
            rx={R.md}
            fill={T.bronze}
          />
          {HERS.map((line, i) => (
            <text
              key={line}
              x={GUT + PAD - 14}
              y={916 + i * 56}
              fontFamily={grotesk}
              fontWeight={500}
              fontSize={TYPE.b2}
              fill={T.soft}
              opacity={i === 0 ? 1 : smooth((frame - 175) / 34)}
            >
              {line}
            </text>
          ))}
        </g>

        {/* Why she can tell, which is the whole reason the match mattered. */}
        <Said
          lines={["Being exhausted and this", "are not the same thing.", "I have been there."]}
          x={1080 - GUT - 560}
          y={1120}
          w={560}
          fill={T.sPaper}
          ink={T.slate}
          at={255}
        />
      </svg>

      <Line color={T.ink} at={0}>
        Nobody argued with her.
      </Line>
      <Line color={T.bronze} at={345} size={TYPE.h1} top={480} name="Turn">
        Heard. For the first time.
      </Line>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 10 · FLIP. The listing turns over, and the work behind it is on the back.
// ---------------------------------------------------------------------------

const BEHIND = [
  "We found her.",
  "We checked her training.",
  "We interviewed her.",
  "We trained her further.",
  "We gave her the resources.",
];

const BACK = { x: 150, y: 1000, w: 780, h: 800 };

const Behind: React.FC = () => {
  const frame = useCurrentFrame();
  const turn = smooth((frame - 22) / 36);
  const flipped = turn > 0.5;
  const sx = Math.max(0.02, Math.abs(1 - turn * 2));
  const push = 1 + smooth((frame - 70) / 200) * 0.06;
  const leftEdge = BACK.x + PAD;
  const tickCx = leftEdge + 30;

  return (
    <AbsoluteFill name="Behind" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g transform={`translate(${MID} 1300) scale(${sx * push} ${push}) translate(${-MID} -1300)`}>
          <rect
            x={BACK.x}
            y={BACK.y}
            width={BACK.w}
            height={BACK.h}
            rx={R.lg}
            fill={flipped ? T.sInk : T.panel}
          />
          {flipped ? null : (
            <g>
              <circle cx={leftEdge + 48} cy={1120} r={48} fill={T.band} />
              <text
                x={leftEdge + 48 + 48 + 28}
                y={1136}
                fontFamily={slab}
                fontWeight={700}
                fontSize={TYPE.b1}
                fill={T.paper}
              >
                GP &middot; woman
              </text>
              {KEPT.map((r, k) => (
                <text
                  key={r}
                  x={leftEdge}
                  y={1264 + k * 52}
                  fontFamily={grotesk}
                  fontWeight={500}
                  fontSize={TYPE.b3}
                  fill={T.tint}
                >
                  {r}
                </text>
              ))}
              <text
                x={leftEdge}
                y={1560}
                fontFamily={grotesk}
                fontWeight={800}
                fontSize={TYPE.h1}
                fill={T.band}
              >
                $399
              </text>
            </g>
          )}
          {flipped
            ? BEHIND.map((b, i) => {
                const at = 62 + i * 40;
                const y = 1092 + i * 140;
                return (
                  <g key={b} opacity={IN(frame, at, 22)}>
                    <g transform={`translate(${tickCx} ${y}) scale(${smooth((frame - (at + 14)) / 14)})`}>
                      <circle cx={0} cy={0} r={30} fill={T.band} />
                      <path
                        d="M -13 1 L -4 11 L 13 -10"
                        stroke={T.ink}
                        strokeWidth={W.mark}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </g>
                    <text
                      x={tickCx + 30 + 28}
                      y={y + 14}
                      fontFamily={grotesk}
                      fontWeight={700}
                      fontSize={TYPE.b1}
                      fill={T.paper}
                    >
                      {b}
                    </text>
                  </g>
                );
              })
            : null}
        </g>
      </svg>

      <Line color={T.paper} at={0} size={TYPE.d3}>
        None of this was on her screen.
      </Line>
      <Line color={T.band} at={258} size={TYPE.h2} top={520} name="Turn">
        We did it before she ever saw the listing.
      </Line>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// 11 · TYPE ONLY, CENTRED. The only scene whose copy is optically centred in
//      the frame both ways — the film's one moment of full symmetry.
// ---------------------------------------------------------------------------

const WholeProduct: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      name="The whole product"
      style={{
        backgroundColor: T.tint,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: GUT,
        paddingRight: GUT,
        gap: PAD,
      }}
    >
      <Interactive.Div
        name="Payoff"
        style={{
          maxWidth: 1080 - GUT * 2,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: TYPE.d1,
          lineHeight: 0.97,
          letterSpacing: -5,
          textAlign: "center",
          color: T.ink,
          opacity: IN(frame, 0, 20),
          translate: RISE(frame, 0, 32),
        }}
      >
        One conversation. One price. One doctor already checked.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 1080 - GUT * 2,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: TYPE.h2,
          lineHeight: 1.24,
          textAlign: "center",
          color: T.deep,
          opacity: IN(frame, 80, 20),
        }}
      >
        The vetting is the part nobody sees. That is the part we do.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// The film. 3600 frames at 30fps — exactly two minutes.
// Thirteen scenes. Sequence lengths sum to 3728; ten 10-frame and two 14-frame
// transitions are absorbed between them, which is 128 frames.
//
// The transitions vary too, and two of them mean something: a clock wipe into
// scene 5, where the film changes gear, and a flip into scene 10, which is the
// scene where the listing flips. No dissolves — the house rule holds, because a
// dissolve superimposes two headlines into mush.
// ---------------------------------------------------------------------------

const CUT = linearTiming({ durationInFrames: 10 });

export const AdhdNgo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="ADHDme — the journey" style={{ backgroundColor: T.ink }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={190} name="Wondered">
          <Wondered />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={CUT} />
        <TransitionSeries.Sequence durationInFrames={440} name="TheGP">
          <TheGP />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={CUT} />
        <TransitionSeries.Sequence durationInFrames={260} name="SheTried">
          <SheTried />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={CUT} />
        <TransitionSeries.Sequence durationInFrames={280} name="TheSearch">
          <TheSearch />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={CUT} />
        <TransitionSeries.Sequence durationInFrames={180} name="TheReels">
          <TheReels />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={clockWipe({ width: 1080, height: 1920 })}
          timing={linearTiming({ durationInFrames: 14 })}
        />
        <TransitionSeries.Sequence durationInFrames={150} name="OpensSite">
          <OpensSite />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={CUT} />
        <TransitionSeries.Sequence durationInFrames={480} name="TheSpeaking">
          <TheSpeaking />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={CUT} />
        <TransitionSeries.Sequence durationInFrames={360} name="TheOptions">
          <TheOptions />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={CUT} />
        <TransitionSeries.Sequence durationInFrames={190} name="TheSwipe">
          <TheSwipe />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={CUT} />
        <TransitionSeries.Sequence durationInFrames={420} name="TheRoom">
          <TheRoom />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flip({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 14 })}
        />
        <TransitionSeries.Sequence durationInFrames={340} name="Behind">
          <Behind />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={CUT} />
        <TransitionSeries.Sequence durationInFrames={208} name="WholeProduct">
          <WholeProduct />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={CUT} />
        <TransitionSeries.Sequence durationInFrames={230} name="End card">
          <ReelEnd
            code="NGO"
            line="Send someone here, and this is what happens."
            signature="We built the list because none of this gets fixed this year."
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Narration, if a track has been generated. Silent otherwise — see
          Voiceover.tsx. It sits outside the TransitionSeries so the wipes
          never touch it. */}
      <Voiceover />

      {/* Two minutes is long enough that the viewer is owed a sense of how
          much is left. */}
      <Interactive.Div
        name="Progress rail track"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1080,
          height: 12,
          backgroundColor: "rgba(25, 26, 23, 0.16)",
        }}
      />
      <Interactive.Div
        name="Progress rail fill"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          height: 12,
          backgroundColor: T.bronze,
          width: interpolate(frame, [0, 3599], ["0px", "1080px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </AbsoluteFill>
  );
};
