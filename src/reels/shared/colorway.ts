// Three complete colourways built from the adhdme.au tokens in ../../theme.
// Each reel gets a deterministic starting way from its code, and every scene
// inside it steps to the next one — so no two reels in the grid open the same
// way, and nothing drifts off brand.
//
// The three grounds are light / dark / hot, the same structure the old
// yellow-ink-orange set had, so existing figure-on-ground artwork carries over
// unchanged. Contrast on every in-use pair holds or improves; see theme.ts.
import { T } from "../../theme";

export type Way = {
  base: string;
  ink: string;
  accent: string;
  soft: string;
  dim: string;
  panel: string;
};

export const WAYS: Way[] = [
  // Sand — warm light ground (--accent-tint).
  { base: T.tint, ink: T.ink, accent: T.ember, soft: T.deep, dim: T.bronze, panel: T.ink },
  // Ground — the dark way, the register the site's own hero runs in. The accent
  // is --on-band, the amber the site uses for text on dark (8.0:1), not the
  // ember: ember on ink is only 3.9 and reads muddy at reel scale.
  { base: T.ink, ink: T.paper, accent: T.band, soft: T.tint, dim: T.grey, panel: T.panel },
  // Ember — the hot ground, from the hero artwork's middle hill.
  { base: T.ember, ink: T.ink, accent: T.paper, soft: T.soft, dim: "#552E12", panel: T.ink },
  // Stone — the cool light ground. Reads as paper next to Sand's warmth, so the
  // two light grounds are distinguishable in a profile grid.
  { base: T.stone, ink: T.ink, accent: T.bronze, soft: T.deep, dim: T.grey, panel: T.sInk },
  // Dusk — the cool ground, the site's hero blue pulled toward petrol. The
  // literal #5C78B6 was too saturated to sit with the bronzes and read almost
  // identically to ember in luminance; this one carries small print too.
  { base: T.blueDeep, ink: T.paper, accent: T.tint, soft: T.soft, dim: T.blueMist, panel: T.bluePanel },
];

// Explicit rotation rather than a hash, so the split across the grid is even
// and adjacent posts never share a ground colour. Five ways: two light (sand,
// stone), one dark, one hot, one cool. The site's claret and rose were tried
// here and cut — the pink fought everything else.
const ORDER = [
  "D04", "E01", "L01", "M02", "K01", "J01", "D02", "C01", "J02", "A02",
  "B01", "H02", "A01", "B04", "M05", "L04", "J04", "H03", "D11", "D05",
  "D09", "K02", "M01", "I04", "J03", "A03", "N01", "N03", "N08", "N05", "B03", "C03", "I02", "E02", "C04", "O01", "O02", "G01", "T03", "O07", "T02", "U01", "P01", "U04", "Q01", "U06", "A06", "I06", "W01", "R05", "R06", "R07", "R08", "R09", "R11",
  "D01", "D03", "D06", "D07", "D08",
  "A04", "B02", "J06", "K03", "U02",
  "A05", "V01", "V02", "V03", "V04", "V05",
  "H05", "K05", "N04", "O03", "T01", "U03",
  "S04", "S07", "Z06", "Q03", "X20", "K04", "J05", "S11", "Z02", "U05", "Q02", "S01", "Y09", "O04", "I05",
  "S03", "S14", "Y10",
  // The batch that closes out C, E, F, H and I. Seats 95-103, so the end cards
  // land stone / dusk / sand / dark / ember / stone / dusk / sand / dark — and
  // each reel's last scene is set to a different ground from its own end card.
  "H01", "C02", "H04", "F01", "E03", "F02", "E05", "I01", "I03",
  // Closing the scattered gaps in L, M and N. Seats 104-110.
  "L02", "L03", "M03", "M04", "N02", "N06", "N07",
  // Closing O, P, Q and T. Seats 111-118.
  "O05", "O06", "P02", "P03", "P04", "Q04", "Q05", "T04",
  // Series S, the science track. Seats 119-123.
  "S02", "S05", "S06", "S09", "S10", "S08", "S12", "S13",
  // Series X — the people who said it out loud. Seats 127+.
  "X01", "X02", "X03", "X07", "X11", "X06", "X09", "X08", "X10", "X12", "X13", "X15", "X17", "X14", "X18", "X19", "X04", "X16", "X05",
  // Series Z — right now. The parliamentary and policy reels.
  "Z08", "Z01", "Z07", "Z09", "Z04", "Z10", "Z11", "Z03", "Z05",
  // Series Y — the edge. The only track that tells someone what to do.
  "Y01", "Y02", "Y03", "Y04", "Y05", "Y06", "Y07", "Y08", "Y11", "Y12", "Y13", "Y14",
  // Gated builds, awaiting clinician sign-off. Seated so their end cards are
  // stable when they are reviewed; NOT in scripts/publish.mjs.
  "E04", "Z12",
  // Slate 2 — RS the evidence desk, PC on screen, TR the feed.
  "RS02", "TR09", "SC01", "RS06", "RS07", "RS09", "RS11", "PC04", "PC08", "PC11", "TR06", "TR07", "TR11", "TR13", "TR02", "TR03", "TR04", "TR05", "TR08", "TR10", "TR14", "PC01", "PC02", "PC09", "PC12", "RS01", "RS04", "RS05", "RS10", "RS12", "RS13", "RS14", "RS03", "TR12", "TR01", "PC06", "PC05",
  // Series PT — parliamentary testimony. Two-character codes: A-Z are all taken.
  "PT01", "PT02", "PT03", "PT04", "PT05", "PT06", "PT07",
];

const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};

/** The way a given scene of a given reel should use. */
export const wayFor = (code: string, scene = 0): Way => {
  const i = ORDER.indexOf(code);
  const seat = i >= 0 ? i : hash(code);
  return WAYS[(seat + scene) % WAYS.length];
};
