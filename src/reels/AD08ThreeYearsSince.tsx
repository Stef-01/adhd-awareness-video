import { BriefReel } from "./shared/SlateFour";

/**
 * AD08 — three years since the inquiry. Series AD.
 *
 * A clock that has been running since the report was tabled in November
 * 2023. Update the constant, never the reel.
 *
 * [needs sourcing] on the tabling date, and the elapsed figure must be
 * recomputed at every build. **REVIEW BY: every six months.** A reel that
 * says "three years" in year four is a reel that makes us look careless
 * about exactly the thing we are complaining about.
 *
 * DO NOT IMPLY that nothing at all happened in those years. The state
 * prescribing reforms happened in them, and RF04 to RF07 are about that.
 * This reel is about the federal response specifically.
 */

export const AD08ThreeYearsSince: React.FC = () => (
  <BriefReel
    name="AD08 Three years since the inquiry"
    code="AD08"
    length="s"
    headline="Three years since the report."
    sub="Tabled in November 2023. The clock has not stopped and the framework is not funded."
    art={{"kind": "stat", "value": "3 yrs", "caption": "since the committee reported", "note": "and thirteen months of that was waiting for a reply"}}
    turnA="Things did happen in those years."
    turnB="The federal answer was not one."
    endLine="The clock is the whole reel."
    endSignature="Recompute the elapsed figure at every build. Review every six months."
    send="Send this to your local member, with the date."
  />
);
