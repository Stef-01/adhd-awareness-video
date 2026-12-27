/**
 * ADHDme. brand tokens: the "Custard lilac" palette with the butterfly logo,
 * the same as adhdme.au since 27 Dec 2026 (DESIGN.md in Stef-01/revamped-adhd.me).
 *
 * The brand's own colours are ink #2B193D, purple #7137B4, lilac #D4BCFF, pale
 * lilac #EFE8FF, custard #FFF0B5 and peach #F4D1BC. Values marked `derived` are
 * steps between them, for reel type and artwork that needs a step the site has
 * no colour for.
 *
 * THE NAMES ARE ROLES, NOT HUES. They come from the first set (sand, ember,
 * bronze, petrol) and hundreds of reels use them, so they stayed when the
 * colours changed: `tint` is the light ground, `ember` the purple accent, `band`
 * the accent on dark and the lilac ground, `blue` the second accent beside `ember`.
 *
 * GO EASY ON PURPLE (owner, 27 Dec 2026). It is for accents: text, marks and
 * small shapes. No scene has a full purple ground; the lilac one takes ink type.
 */

export const T = {
  // Surfaces --------------------------------------------------------------
  paper: "#FFFDF8", // page ground, and light type on dark
  soft: "#FFF6D3", // light custard
  tint: "#FFF0B5", // custard: the brand's light ground
  stone: "#F7F1E1", // the quiet light ground
  peach: "#F4D1BC", // the warm ground
  line: "#EBE4D4", // hairline

  // Ink -------------------------------------------------------------------
  ink: "#2B193D",
  sInk: "#33204A", // derived  panel one step off ink
  panel: "#3C2854", // derived  raised panel on ink
  scrim: "#1C0F2B", // derived  the darkest value in the set

  // Accents ---------------------------------------------------------------
  glow: "#F4D1BC", // peach, for paper notes and small lights
  band: "#D4BCFF", // lilac: the accent that carries text on dark ground
  mid: "#A678DE", // derived
  orange: "#C4704B", // derived  deep peach
  ember: "#9660D8", // derived  the accent on custard, and on ink
  violet: "#8450C6", // derived  the accent that reads on every light ground AND on ink panels
  bronze: "#7137B4", // purple: accent type on light grounds
  deep: "#4F3076", // derived  dark purple type on light grounds

  // Neutrals --------------------------------------------------------------
  axis: "#CFC4B1",
  grey: "#8F829A",
  muted: "#5E5269",
  slate: "#4C3F58",

  // The secondary neutrals
  sPaper: "#FAF5E7", // (sInk is declared with the other inks above)
  sMuted: "#5E5269",
  sLine: "#EBE4D4",

  // The second accent, and the deep ground ------------------------------------
  // `blue` sits beside `ember` wherever a reel compares two things, so it has to
  // differ from it in hue, not only in depth: deep peach against purple.
  blue: "#C4704B",
  blueDeep: "#4F3076", // the deep ground
  blueInk: "#2F1B49", // recessed detail: unlit indicators, things not yet on
  blueMist: "#B9A5D6", // the quiet tone on the deep ground
  bluePanel: "#5F3E88", // raised panel on the deep ground

  // The pattern card's two panels ----------------------------------------------
  // "What this looks like" is peach and "what helps" is pale lilac. They separate
  // by hue, not by luminance, which is why PatternCard strokes them.
  sage: "#D4BCFF", // the helping colour on the dark ground
  sageDeep: "#4F3076", // the one that carries text on a light ground
  sageWash: "#EFE8FF", // the ✓ panel ground
  emberWash: "#FBE6DA", // the ✗ panel ground
} as const;

/**
 * Contrast, measured (WCAG 2.1) — the pairs the reels actually rely on.
 * Reel type is 44–100px, so AA-large (3.0) is the operative floor; captions
 * and disclaimers are held to AA-body (4.5).
 *
 *      ink on tint     14.0     paper on ink      15.8       ink on band      9.5
 *     deep on tint      9.1      band on ink       9.5      deep on band      6.2
 *   bronze on tint      6.3      grey on ink       4.5    violet on band      3.2
 *    ember on tint      3.7     ember on ink       3.8    violet on ink       3.0
 *      ink on peach    11.2    violet on peach     3.7     paper on blueDeep 10.2
 */
