import { Audio } from "@remotion/media";
import { staticFile } from "remotion";
import manifest from "./voiceover.json";

/**
 * The narration layer.
 *
 * Reads `voiceover.json`, which `scripts/generate-voiceover.mjs` writes. An
 * empty manifest renders nothing, so the film is silent until someone generates
 * a track — and stays renderable either way. That matters because the audio
 * files live in `public/` and are not committed; a missing file would otherwise
 * fail the render rather than just being quiet.
 *
 * One <Audio> per scene, each pinned to its own scene's start frame. Re-timing
 * a scene moves one number in the generator rather than invalidating a whole
 * continuous track.
 */
type Clip = { id: string; from: number; file: string; frames: number };

export const Voiceover: React.FC = () => (
  <>
    {(manifest as { clips: Clip[] }).clips.map((c) => (
      <Audio key={c.id} src={staticFile(c.file)} from={c.from} />
    ))}
  </>
);
