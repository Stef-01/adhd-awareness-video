import { loadFont as loadSlab } from "@remotion/google-fonts/RobotoSlab";
import { loadFont as loadHand } from "@remotion/google-fonts/Caveat";
import { loadFont as loadGrotesk } from "@remotion/google-fonts/Inter";

// Brand: ADHDme. Colour lives in ../theme.ts, measured from adhdme.au.
// Type is unchanged: the site pairs Newsreader (serif headlines) with Inter,
// but the logo geometry in graphics/Logo.tsx is tuned to this slab, so swapping
// the headline face is a separate decision from the palette.
export const slab = loadSlab("normal", {
  weights: ["700"],
  subsets: ["latin"],
}).fontFamily;

export const grotesk = loadGrotesk("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
}).fontFamily;

// A third face, and the only one that is not part of the type system: Caveat
// exists for handwritten *artefacts* — the sticky note in Y02, and anything
// else where the reel is showing you something a person wrote by hand. Setting
// a note in Inter or the slab makes it read as a printed label, which is a
// different object. Never use it for a headline, a sub, or an end card.
export const hand = loadHand("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
}).fontFamily;
