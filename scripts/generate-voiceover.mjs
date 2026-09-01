// Generates the narration track for the NGO film.
//
//   node scripts/generate-voiceover.mjs --eleven        ElevenLabs (needs a key)
//   node scripts/generate-voiceover.mjs                 keyless macOS rough cut
//   node scripts/generate-voiceover.mjs --eleven --voice=<id>
//
// ── WHY IT IS TWO PASSES ────────────────────────────────────────────────────
// The first version pinned one clip to each scene's start frame and let it
// finish whenever it finished. Because the lines are much shorter than the
// scenes, that produced speech-then-silence-then-speech: 73 seconds of talking
// scattered through 120 seconds of film, with the gaps landing in the middle of
// scenes rather than between beats.
//
// So the layout is now computed from the measured audio, not guessed:
//
//   pass 1  synthesise every line and measure it
//   pass 2  lay them end to end — each line starts at the later of its own
//           anchor and the previous line's end plus a breath
//
// A line can therefore never overlap the one before it, the gaps are uniform
// instead of accidental, and shortening one line automatically pulls everything
// after it earlier rather than leaving a hole.
//
// `anchor` is the earliest frame a line may start, which is what keeps the
// narration in sync with the picture — a line about the search results cannot
// drift forward into the scene before it, however long the previous line ran.
//
// ── WHY ONE CLIP PER LINE AND NOT ONE PER FILM ──────────────────────────────
// This film has been re-timed six times. A single continuous track would need
// regenerating in full whenever one scene moved, and would drift silently
// against the picture when it didn't.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseMedia } from "@remotion/media-parser";
import { nodeReader } from "@remotion/media-parser/node";

const FPS = 30;
const OUT_DIR = "public/voiceover/AdhdNgo";
const MANIFEST = "src/ngo/voiceover.json";

const useEleven = process.argv.includes("--eleven");
const voiceArg = process.argv.find((a) => a.startsWith("--voice="));

// Charlie. The ONLY Australian voice on the default ElevenLabs roster, which is
// why he is the default here — the film is Australian to its bones and an
// American narrator undercuts that before the first line is out.
//
// He is male and young, and a mature Australian woman would suit a film about a
// mother being dismissed considerably better. Every such voice lives in the
// shared library, and the shared library is not available to free-tier accounts
// over the API (400 free_users_not_allowed / 402 paid_plan_required). On a
// Creator plan, pass --voice=LtXykOlb88eh0k6SD28d for Olivia — Australian,
// middle-aged, calm, narrative — and nothing else here needs to change.
const VOICE_ID = voiceArg ? voiceArg.split("=")[1] : "IKne3meq5aSn9XLyUdCD";

const RATE = 168; // words per minute, local voice only

/** A breath between lines, and a slightly longer one across a scene change. */
const GAP_WITHIN = 9;
const GAP_BETWEEN = 16;

/** Where each scene is on the timeline, for reporting overruns. */
const SCENES = {
  s01: [0, 190], s02: [180, 620], s03: [610, 870], s04: [860, 1140],
  s05: [1130, 1310], s06: [1296, 1446], s07: [1436, 1916], s08: [1906, 2266],
  s09: [2256, 2446], s10: [2436, 2856], s11: [2842, 3182], s12: [3172, 3380],
  s13: [3370, 3600],
};

/**
 * The narration. One entry per beat, several per long scene, so the voice keeps
 * moving instead of arriving once and then leaving a hole.
 *
 * Multi-sentence entries are deliberate: ElevenLabs phrases across sentence
 * boundaries far better than a hard cut between two clips does, so a beat that
 * belongs together stays in one request.
 *
/*  IT DOES NOT READ THE SCREEN.
 *
 *  The first draft narrated the headlines, which is the fastest way to make an
 *  ad sound like a corporate explainer: the viewer is being told, at dictation
 *  speed, a thing they are already reading. Every line below now does something
 *  the picture cannot.
 *
 *    picture                       narration
 *    the third brush-off lands  ->  "the thing that's almost impossible
 *                                    to argue with"        (why it worked)
 *    a checklist, all ticked    ->  "she assumed that was her fault too"
 *                                                          (what it cost her)
 *    the doctor's bubbles       ->  "whether any of this predated her
 *                                    daughter. It did. By about twenty years."
 *                                                          (reported, not read)
 *    the swipe                  ->  nothing at all         (trust the picture)
 *
 *  One narrator, dialogue reported rather than acted — a two-voice treatment of
 *  the consult scenes turns a film into a radio play, and the bubbles already
 *  say who is talking.
 */
const LINES = [
  // ── 1 · the searching ──
  { scene: "s01", anchor: 10, text: "She put it off for two years. She was pretty sure she'd be told she was fine." },

  // ── 2 · the GP. The VO does not repeat his lines; it explains why they work.
  { scene: "s02", anchor: 195, text: "She wasn't fine. But she was articulate, and employed, and she'd finished a degree. So the appointment went the way those appointments go." },
  { scene: "s02", anchor: 460, text: "And then he said the thing that's almost impossible to argue with." },

  // ── 3 · the eighteen months. The self-blame is the point, and it is the one
  //        thing in this film that is nowhere on screen.
  { scene: "s03", anchor: 625, text: "So she went home and did all of it. And when it didn't work, she assumed that was her fault too." },

  // ── 4 · the cost ──
  { scene: "s04", anchor: 875, text: "By the time she went looking properly, the answer was somewhere between twelve hundred and two thousand dollars. Nobody could tell her which." },

  // ── 5 · the feed. Dry, and short. The pictures are doing this one.
  { scene: "s05", anchor: 1147, text: "The internet, meanwhile, had plenty to say." },
  { scene: "s05", anchor: 1240, text: "Including his line, back at her." },

  // ── 6 · what we are, said plainly, at the moment the logo lands ──
  { scene: "s06", anchor: 1316, text: "ADHDme is a list. Australian clinicians who will actually assess an adult." },

  // ── 7 · the box she talks to ──
  { scene: "s07", anchor: 1460, text: "You tell it what you need. In your own words. Not tick boxes." },
  { scene: "s07", anchor: 1620, text: "Hers were specific. A woman. Someone who'd understand why her family wouldn't call this real. Someone who could tell an exhausted mother from something else." },

  // ── 8 · the matches ──
  { scene: "s08", anchor: 1925, text: "What comes back is a short list, built out of what you actually said." },
  { scene: "s08", anchor: 2095, text: "With the price on it. Before you book anything." },

  // ── 9 · the swipe. Leaving this silent opened a 9.4-second hole in the middle
  //        of the ad, which is exactly the fault this pass exists to fix. So the
  //        line uses the moment rather than describing it: the card on screen
  //        shows $399, and the narration says what that number is actually
  //        worth — that she knew it in advance.
  { scene: "s09", anchor: 2290, text: "Three hundred and ninety nine dollars. Which she knew before she picked up the phone." },

  // ── 10 · the second consult. Reported, never read off the bubbles.
  { scene: "s10", anchor: 2455, text: "In that appointment, someone asked her a question the first bloke never did." },
  { scene: "s10", anchor: 2615, text: "Whether any of this predated her daughter. It did. By about twenty years." },
  { scene: "s10", anchor: 2775, text: "The doctor she matched with had been there herself." },

  // ── 11 · the reveal, and the only place we talk about ourselves at length ──
  { scene: "s11", anchor: 2890, text: "None of that work was visible to her." },
  { scene: "s11", anchor: 2995, text: "We find these clinicians. We check their training. We interview them. We train them further." },

  // ── 12 · the payoff ──
  { scene: "s12", anchor: 3195, text: "One conversation. One price. One doctor who was already checked." },

  // ── 13 · the ask, which for this audience is not "book an assessment" ──
  { scene: "s13", anchor: 3395, text: "ADHDme dot A U. Point someone at it. That's the whole ask." },
];


const eleven = async (text, file) => {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) {
    console.error(
      "ELEVENLABS_API_KEY is not set.\n" +
        "  export ELEVENLABS_API_KEY=... then re-run, or drop --eleven for the local voice.",
    );
    process.exit(2);
  }
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: "POST",
    headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
    body: JSON.stringify({
      text,
      model_id: "eleven_multilingual_v2",
      // Steady and unperformed, and a touch under normal pace. This film does
      // not want a read that acts at it.
      voice_settings: { stability: 0.62, similarity_boost: 0.78, style: 0.08, speed: 0.96 },
    }),
  });
  if (!res.ok) {
    console.error(`ElevenLabs ${res.status}: ${(await res.text()).slice(0, 300)}`);
    process.exit(1);
  }
  writeFileSync(file, Buffer.from(await res.arrayBuffer()));
};

/** macOS's own synthesiser. Karen is its Australian voice. */
const local = (text, file) => {
  execFileSync("say", ["-v", "Karen", "-r", String(RATE), "-o", file, text]);
};

mkdirSync(OUT_DIR, { recursive: true });
const ext = useEleven ? "mp3" : "m4a";

console.log(
  `voiceover: ${useEleven ? `ElevenLabs (${VOICE_ID})` : "macOS say (Karen, en_AU)"}\n`,
);

// ── Pass 1 · synthesise and measure ─────────────────────────────────────────
const measured = [];
for (let i = 0; i < LINES.length; i++) {
  const l = LINES[i];
  const id = `${l.scene}-${String(i).padStart(2, "0")}`;
  const file = join(OUT_DIR, `${id}.${ext}`);
  if (useEleven) await eleven(l.text, file);
  else local(l.text, file);
  const { durationInSeconds } = await parseMedia({
    src: file, fields: { durationInSeconds: true }, reader: nodeReader,
    acknowledgeRemotionLicense: true,
  });
  measured.push({ ...l, id, file: `voiceover/AdhdNgo/${id}.${ext}`, frames: Math.ceil(durationInSeconds * FPS) });
  process.stdout.write(".");
}
console.log("\n");

// ── Pass 2 · lay them end to end ────────────────────────────────────────────
const clips = [];
let cursor = 0;
let prevScene = null;
let overruns = 0;
let spoken = 0;

for (const m of measured) {
  const gap = prevScene && prevScene !== m.scene ? GAP_BETWEEN : GAP_WITHIN;
  const from = Math.max(m.anchor, cursor === 0 ? 0 : cursor + gap);
  const end = from + m.frames;
  const [, sceneEnd] = SCENES[m.scene];
  // A few frames past a scene's end lands inside the wipe, which sounds like a
  // sentence carrying over rather than a mistake. More than that is a bug.
  const spill = end - sceneEnd;
  const bad = spill > 25;
  if (bad) overruns += 1;
  spoken += m.frames;
  console.log(
    `  ${m.id}  ${String(from).padStart(4)} → ${String(end).padStart(4)}  ` +
      `(${String(m.frames).padStart(3)}f)  ${bad ? `OVERRUNS ${m.scene} by ${spill}f — shorten it` : spill > 0 ? `+${spill}f into the wipe` : "ok"}`,
  );
  clips.push({ id: m.id, from, file: m.file, frames: m.frames });
  cursor = end;
  prevScene = m.scene;
}

writeFileSync(MANIFEST, JSON.stringify({ clips }, null, 2) + "\n");
const pct = Math.round((spoken / 3600) * 100);
console.log(`\n${clips.length} clips · ${(spoken / FPS).toFixed(1)}s of speech in 120s (${pct}% covered)`);
console.log(`manifest -> ${MANIFEST}`);
if (overruns) console.log(`\n${overruns} line(s) overrun their scene. Shorten the text and re-run.`);
