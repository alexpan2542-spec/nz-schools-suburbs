import type { SuburbProfile } from "../types/rent";
import {
  SUBURB_BORN_OVERSEAS_INFO,
  SUBURB_AGES_INFO,
  SUBURB_CROWDING_INFO,
  SUBURB_DEGREE_INFO,
  SUBURB_ETHNICITY_INFO,
  SUBURB_INCOME_INFO,
  SUBURB_NEW_ARRIVALS_INFO,
  SUBURB_OWN_RENT_INFO,
} from "../utils/suburbFacts";
import EthnicityDonut from "./EthnicityDonut";
import FactRow from "./FactRow";
import Icon from "../icons/Icon";
import InfoTip from "./InfoTip";
import PercentFact from "./PercentFact";
import RankedFact from "./RankedFact";
import "./SchoolFacts.css";

/**
 * The suburb panel's "Summary": who lives here (2023 Census), in the same
 * style as the school panel. Rows without data are left out.
 */
export default function SuburbFacts({ profile }: { profile: SuburbProfile }) {
  const p = profile;
  const income =
    p.median_household_income === null
      ? null
      : p.household_income_over_200k
        ? "$200k+"
        : `$${p.median_household_income.toLocaleString("en-NZ")}`;

  return (
    <>
      <h3 className="details__section-title">Summary</h3>
      <p className="fact-group-note">
        People living in this suburb, {p.census_year} Census
      </p>
      <ul className="fact-rows">
        {income && p.household_income_higher_than_percent !== null && (
          <FactRow
            label="Household income"
            icon="income"
            value={
              <RankedFact
                headline={`${income} · higher than ${p.household_income_higher_than_percent}%`}
                position={p.household_income_higher_than_percent}
                scale="highIsGood"
                ends={["Lower income", "Higher income"]}
                info={SUBURB_INCOME_INFO}
                infoLabel="What does household income mean here?"
              />
            }
          />
        )}
        {p.age_groups.length > 0 && (
          <FactRow
            label="Population"
            icon="population"
            value={<AgeGroups people={p.residents} groups={p.age_groups} />}
          />
        )}
        {p.degree_percent !== null && (
          <FactRow
            label="Education"
            icon="education"
            value={
              <PercentFact
                percent={p.degree_percent}
                detail="of adults have a degree"
                info={SUBURB_DEGREE_INFO}
                infoLabel="What does the education share mean?"
              />
            }
          />
        )}
        {p.ethnicity.length > 0 && (
          <li className="fact-row fact-row--wide">
            <span className="fact-row__label">
              <Icon name="ethnicity" size={18} className="fact-row__icon" />
              Ethnic mix{" "}
              <InfoTip
                info={SUBURB_ETHNICITY_INFO}
                label="How is the ethnic mix counted?"
              />
            </span>
            <EthnicityDonut
              unit="people"
              shares={p.ethnicity.map((e) => ({
                group: e.group,
                label: e.label,
                students: e.people, // the donut's count field
                percent: e.percent,
              }))}
            />
          </li>
        )}
        {p.owned_percent !== null && (
          <FactRow
            label="Own vs rent"
            icon="own-rent"
            value={<OwnRent owned={p.owned_percent} />}
          />
        )}
        {p.born_overseas_percent !== null && (
          <FactRow
            label="Born overseas"
            icon="born-overseas"
            value={
              <PercentFact
                percent={p.born_overseas_percent}
                detail="of people"
                info={SUBURB_BORN_OVERSEAS_INFO}
                infoLabel="What does born overseas mean here?"
              />
            }
          />
        )}
        {p.recent_arrivals_percent !== null && (
          <FactRow
            label="New arrivals"
            icon="new-arrivals"
            value={
              <PercentFact
                percent={p.recent_arrivals_percent}
                detail="came to NZ in the last 5 years"
                info={SUBURB_NEW_ARRIVALS_INFO}
                infoLabel="Who are new arrivals?"
              />
            }
          />
        )}
        {p.crowded_percent !== null && (
          <FactRow
            label="Crowded homes"
            icon="crowded"
            value={
              <PercentFact
                percent={p.crowded_percent}
                detail="of households"
                info={SUBURB_CROWDING_INFO}
                infoLabel="What is a crowded home?"
              />
            }
          />
        )}
      </ul>
    </>
  );
}

/** Own vs rent: one bar split in two, owned on the left. */
function OwnRent({ owned }: { owned: number }) {
  return (
    <>
      <span className="percent-line">
        <strong className="percent-headline">{owned}% own</strong>
        <span className="percent-detail"> · {100 - owned}% rent</span>
      </span>
      <span className="rank-bar">
        <span className="rank-bar__scale">
          <span className="split-bar" aria-hidden="true">
            <span className="split-bar__own" style={{ width: `${owned}%` }} />
            <span className="split-bar__rent" />
          </span>
        </span>
        <InfoTip
          info={SUBURB_OWN_RENT_INFO}
          label="What does own vs rent mean?"
        />
      </span>
    </>
  );
}

/** Population: everyone, then one bar per life-cycle age group (0–100%). */
function AgeGroups({
  people,
  groups,
}: {
  people: number | null;
  groups: SuburbProfile["age_groups"];
}) {
  return (
    <>
      <span className="percent-line">
        <strong className="percent-headline">
          {people?.toLocaleString("en-NZ")}
        </strong>
        <span className="percent-detail"> people</span>
      </span>
      <span className="rank-bar">
        <span className="rank-bar__scale age-bars">
          {groups.map((g) => (
            <span key={g.label} className="age-bars__row">
              <span className="age-bars__label">{g.label}</span>
              <span className="percent-bar" aria-hidden="true">
                <span
                  className="percent-bar__fill"
                  style={{ width: `${g.percent}%` }}
                />
              </span>
              <span className="age-bars__value">{g.percent}%</span>
            </span>
          ))}
        </span>
        <InfoTip info={SUBURB_AGES_INFO} label="What do the age groups show?" />
      </span>
    </>
  );
}
