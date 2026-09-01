import { WheelReel, type WheelSpec } from "./shared/WheelReel";

const spec = (s: WheelSpec) => () => <WheelReel spec={s} />;

/** R07 — the school run version. */
export const R07WheelParent = spec({
  code: "R07",
  wedges: [
    "school hat",
    "library book",
    "permission slip",
    "dress-up day",
    "excursion money",
    "the fundraiser",
    "reader folder",
    "lice letter",
  ],
  lands: 3,
  hook: "Which one is it this morning?",
  landed: "Dress-up day. You found out at 8:40.",
  whisper: "It was in the newsletter. It is always in the newsletter.",
  closeHead: "There is one every single week.",
  closeSub:
    "Not because you do not care about your kid. Because four people's admin runs through one brain that cannot hold its own.",
  endLine: "You are allowed to get yourself looked at too.",
});

/** R08 — the work version. */
export const R08WheelWork = spec({
  code: "R08",
  wedges: [
    "expense claim",
    "timesheet",
    "that reply",
    "your own invoice",
    "password reset",
    "training module",
    "the recurring meeting",
    "reference check",
  ],
  lands: 3,
  hook: "What did you not do this week?",
  landed: "Your own invoice. Six weeks late.",
  whisper: "You did the work in two days. The invoice has taken six weeks.",
  closeHead: "You are not bad at your job.",
  closeSub:
    "You are extremely good at the job and completely unable to do the twenty minutes of admin attached to it.",
  endLine: "That gap has a name.",
});

/** R09 — the one women get hit with hardest. */
export const R09WheelWomen = spec({
  code: "R09",
  wedges: [
    "the pap smear",
    "the script that ran out",
    "the dentist",
    "the referral, expired",
    "the mole",
    "the physio",
    "the blood test",
    "the follow-up",
  ],
  lands: 3,
  hook: "Which appointment is it this time?",
  landed: "The referral. Expired last month.",
  whisper: "You rebooked it four times before you let it lapse.",
  closeHead: "You look after everyone else's health.",
  closeSub:
    "The appointments you miss are almost always your own, and that is the pattern worth saying out loud.",
  endLine: "Book the one that explains the others.",
});

/** R11 — the same wheel, but nobody ever spins it. */
export const R11WheelGood = spec({
  code: "R11",
  wedges: [
    "hyperfocus",
    "the idea nobody had",
    "noticing the thing",
    "calm in a crisis",
    "making people laugh",
    "three jobs at once",
    "seeing the pattern",
    "caring loudly",
  ],
  lands: 3,
  hook: "Same wheel. Different wedges.",
  landed: "Calm in a crisis. Every time.",
  whisper: "Nobody has ever handed you this list.",
  closeHead: "Both wheels are the same condition.",
  closeSub:
    "Getting assessed is not about becoming someone else. It is about paying less for this one.",
  endLine: "Keep the good wedges.",
});
