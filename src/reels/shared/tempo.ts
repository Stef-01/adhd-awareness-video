// Reels are authored in 30fps frames, then run 30% faster. Scaling the frame
// the components read means every interpolate range, smooth() threshold and
// procedural cycle speeds up together — nothing has to be re-timed by hand.
import { useCurrentFrame } from "remotion";

export const SPEED = 1 / 0.7;

export const useReelFrame = () => useCurrentFrame() * SPEED;
