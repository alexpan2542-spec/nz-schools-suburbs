import type { SchoolDetail } from "../types/schools";
import {
  enrolKind,
  MOE_DOMESTIC_URL,
  MOE_ENROLMENT_URL,
  OUT_OF_ZONE_PRIORITY,
} from "../utils/enrolment";
import { websiteHref } from "../utils/schoolLabels";

/** Layer 2 of "How to enrol": the rules for this kind of school, then links. */
export default function EnrolDetail({ school }: { school: SchoolDetail }) {
  const kind = enrolKind(school);
  return (
    <>
      {kind === "zoned" && <ZonedRules />}
      {kind === "open" && (
        <p className="fact-text">
          This school has no enrolment zone, so any child can enrol if there's
          room. Contact the school to apply.
        </p>
      )}
      {kind === "integrated" && <IntegratedRules />}
      {kind === "private" && (
        <p className="fact-text">
          Private schools set their own enrolment rules and charge fees. Contact
          the school to apply.
        </p>
      )}
      {kind === "charter" && (
        <p className="fact-text">
          Charter schools set their own enrolment process. Contact the school to
          apply.
        </p>
      )}

      <h4 className="fact-subtitle">New to New Zealand?</h4>
      <p className="fact-text">
        Children of NZ citizens and residents enrol as domestic students, with
        no fees at state schools. Children of many temporary visa holders (for
        example most work visas) can also be domestic students; others enrol as
        international students and pay fees. The rules are set each year, so
        check them before you apply:{" "}
        <a href={MOE_DOMESTIC_URL} target="_blank" rel="noreferrer">
          who is a domestic student ↗
        </a>
      </p>

      <h4 className="fact-subtitle">Find out more</h4>
      <ul className="fact-list">
        {school.website && (
          <li>
            <a
              href={websiteHref(school.website)}
              target="_blank"
              rel="noreferrer"
            >
              School website ↗
            </a>{" "}
            – this year's enrolment dates and forms
          </li>
        )}
        <li>
          <a href={MOE_ENROLMENT_URL} target="_blank" rel="noreferrer">
            School zones and enrolment ↗
          </a>{" "}
          – Ministry of Education
        </li>
      </ul>
      <p className="fact-muted">
        From the Education and Training Act 2020 (Schedule 20) and Ministry of
        Education guidance. Always confirm with the school.
      </p>
    </>
  );
}

function ZonedRules() {
  return (
    <>
      <h4 className="fact-subtitle">If you live in the zone</h4>
      <p className="fact-text">
        Your child has the right to a place. The school will ask for proof of
        your address.
      </p>

      <h4 className="fact-subtitle">If you live outside the zone</h4>
      <p className="fact-text">
        The school may offer some out-of-zone places each year. It announces how
        many, the closing date and the ballot date on its website or in a local
        newspaper. Places go to children in this order:
      </p>
      <ol className="fact-list">
        {OUT_OF_ZONE_PRIORITY.map((group) => (
          <li key={group}>{group}</li>
        ))}
      </ol>
      <p className="fact-text">
        If a group has more children than places left, a ballot (a random draw)
        decides. The others go on a waiting list.
      </p>

      <h4 className="fact-subtitle">Renting to get into the zone</h4>
      <p className="fact-text">
        If a family gives a false address, or moves to a short-term address only
        to get into the zone, the school can cancel the enrolment.
      </p>
    </>
  );
}

function IntegratedRules() {
  return (
    <>
      <p className="fact-text">
        A state-integrated school has a special character, often a faith such as
        Catholic. Most places go to <strong>preference</strong> students:
        families with a link to that character. The school tells you what it
        needs to show the link.
      </p>
      <p className="fact-text">
        If there's room, it can also take a small number of non-preference
        students. These schools don't have to use a ballot, and many have no
        non-preference places in busy years. Families pay attendance dues
        towards the school's buildings.
      </p>
    </>
  );
}
