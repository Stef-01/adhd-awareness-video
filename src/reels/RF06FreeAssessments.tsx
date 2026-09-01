import { BriefReel } from "./shared/SlateFour";

/**
 * RF06 — two thousand five hundred free assessments. Series RF.
 *
 * ⛔ PERISHABLE, AND THIS ONE IS THE REASON THAT GATE EXISTS. A NSW
 * programme offering up to 2,500 free ADHD assessments through endorsed GP
 * prescribers, for patients aged six and over, from mid-2026.
 *
 * **CHECK IT IS STILL RUNNING AND STILL HAS PLACES BEFORE THIS POSTS.** A
 * reel advertising a closed programme sends people to a door that does not
 * open, and the person it fails is somebody who has already been waiting a
 * year. If it cannot be verified on the day, it does not go out.
 *
 * [needs sourcing] on the number, the eligibility and the current status.
 * REVIEW BY: monthly while live, then retire.
 *
 * DO NOT IMPLY it will meet the need. Two and a half thousand places
 * against a state's waiting list is a pilot, and the reel says so.
 */

export const RF06FreeAssessments: React.FC = () => (
  <BriefReel
    name="RF06 Two thousand five hundred free assessments"
    code="RF06"
    length="s"
    headline="Two and a half thousand free assessments."
    sub="One state, through trained GPs, for patients aged six and over. A pilot rather than a solution, and worth knowing about anyway."
    art={{"kind": "rows", "items": [{"label": "What it is", "note": "funded assessments through endorsed GP prescribers"}, {"label": "Who it is for", "note": "age six and over, in one state"}, {"label": "What it is not", "note": "enough places to meet the waiting list"}]}}
    turnA="A pilot is not a policy."
    turnB="It is still a real door."
    endLine="Check it is open before you send anybody through it."
    endSignature="Verify on the day. A reel pointing at a closed programme fails the person who needed it most."
    send="Send this to whoever is on a waiting list."
  />
);
