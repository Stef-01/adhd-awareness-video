import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE28 — what the education system did. Series LE.
 *
 * Not "school was hard". The specific mechanisms the UQ study describes:
 * the strategies that worked until they did not, the reputation that
 * arrived before you did, and the point at which the scaffolding was
 * removed without anybody checking.
 *
 * CROSS-REFERENCE P03 and B02, both of which cover the scaffolding coming
 * down. This is the school-side account.
 *
 * ✎ Half-satisfied. Still needs a real reader.
 */

export const LE28TheEducationSystem: React.FC = () => (
  <LivedEvidenceReel
    name="LE28 What the education system did"
    code="LE28"
    length="m"
    headline="School did not miss it. School absorbed it."
    mechanism="Structure, supervision and a timetable are a support system nobody called one, and it was withdrawn on a fixed date regardless of anyone."
    looks={["Coped completely, until Year 11.", "A reputation that arrived before she did.", "The support ended on a date, not a review."]}
    helps={["Name what school was doing for you.", "Rebuild the parts that were load-bearing.", "Structure is a support, not a personality."]}
    first="You did not get worse after school."
    second="The scaffolding came down."
    endLine="It was holding you up. Nobody called it support."
    endSignature="Removed on a fixed date, for everybody, whether or not it was doing something."
    send="Send this to whoever says you did fine at school."
  />
);
