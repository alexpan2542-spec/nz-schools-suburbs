// The detail views (layer 2) behind the fact rows in the school panel.
// Each one shows the detail (chart, table, list) first, then the same four
// parts: what it is, how we got it, the source and its limits.
import { useState, type ReactNode } from "react";
import type {
  Community,
  Ncea,
  RentPremium,
  Rolls,
  Source,
  ZonePopulation,
} from "../types/dashboard";
import type { SchoolDetail } from "../types/schools";
import {
  areaPhrase,
  DONATIONS_TEXT,
  longDate,
  quarterMonth,
} from "../utils/schoolFacts";
import RollLineChart from "./RollLineChart";
import ZoneNotice from "./ZoneNotice";

type AboutProps = {
  what: ReactNode;
  how: ReactNode;
  source: ReactNode;
  limits?: ReactNode;
};

/** The four parts every detail view ends with. */
function About({ what, how, source, limits }: AboutProps) {
  return (
    <dl className="fact-about">
      <dt>What it is</dt>
      <dd>{what}</dd>
      <dt>How we got it</dt>
      <dd>{how}</dd>
      <dt>Source</dt>
      <dd>{source}</dd>
      {limits && (
        <>
          <dt>Limits</dt>
          <dd>{limits}</dd>
        </>
      )}
    </dl>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

// ------------------------------------------------------------------- Students
export function StudentsDetail({
  community,
  rolls,
}: {
  community: Community;
  rolls: Rolls | null;
}) {
  return (
    <>
      <dl className="fact-facts">
        <dt>Students</dt>
        <dd>
          {community.roll?.toLocaleString("en-NZ") ?? "Not known"}
          {community.roll_date && ` (${longDate(community.roll_date)})`}
        </dd>
        {community.international_students !== null &&
          community.international_students > 0 && (
            <>
              <dt>International</dt>
              <dd>{community.international_students}</dd>
            </>
          )}
        {rolls?.change_5y && (
          <>
            <dt>In 5 years</dt>
            <dd>
              {rolls.change_5y.from_roll} → {rolls.change_5y.to_roll} (
              {rolls.change_5y.from_year}–{rolls.change_5y.to_year})
            </dd>
          </>
        )}
      </dl>
      {rolls && <RollChart rolls={rolls} />}
      <About
        what="The number of students at the school (the roll)."
        how="Schools report their roll to the Ministry of Education every 1 July. The change compares the latest roll with the one 5 years earlier."
        source="Ministry of Education, student rolls by school (Education Counts)."
        limits={rolls?.note}
      />
    </>
  );
}

function RollChart({ rolls }: { rolls: Rolls }) {
  return (
    <>
      <h4 className="fact-subtitle">Roll every 1 July</h4>
      <RollLineChart history={rolls.history} />
    </>
  );
}

// ------------------------------------------------------------------ Ethnicity
export function EthnicityDetail() {
  return (
    <>
      <About
        what="The share of students in each ethnic group."
        how="From the 1 July roll: schools report each student's ethnic groups to the Ministry of Education. A student can belong to more than one group, so the percents add up to more than 100%. Each slice of the chart is the group's share of all answers; the legend shows the % of students."
        source="Ministry of Education, student rolls by school."
        limits="A snapshot of one day (1 July). In a small school, a few students joining or leaving can change a group's share a lot."
      />
    </>
  );
}

// ------------------------------------------------------------------------ EQI
export function EqiDetail({ community }: { community: Community }) {
  const eqi = community.eqi;
  return (
    <>
      {eqi ? (
        <p className="fact-big">
          {eqi.value}
          <span> on a scale of 344–569</span>
        </p>
      ) : (
        <p className="fact-muted">
          No EQI for this school (e.g. private schools).
        </p>
      )}
      <About
        what="The Equity Index (EQI) estimates the social and economic barriers students at a school face. Higher = more barriers. It is about students' circumstances, not teaching quality."
        how="Worked out by the Ministry of Education from data about students' families. We show the Ministry's number as it is."
        source="Ministry of Education school directory."
        limits={eqi?.note}
      />
    </>
  );
}

// ------------------------------------------------------------------ Donations
export function DonationsDetail({ community }: { community: Community }) {
  if (!community.donations) return null;
  return (
    <>
      <p className="fact-text">{DONATIONS_TEXT[community.donations]}</p>
      <About
        what="Whether the school can ask families for donations."
        how="Schools in the donations scheme get extra funding and agree not to ask for general donations."
        source="Ministry of Education school directory."
      />
    </>
  );
}

// ----------------------------------------------------------------------- Zone
export function ZoneDetail({ school }: { school: SchoolDetail }) {
  // Read the clock once (reading it in every render would make the render impure)
  const [today] = useState(() => new Date().toISOString().slice(0, 10));
  const upcoming = school.zones.filter((z) => (z.effective_from ?? "") > today);
  return (
    <>
      <ZoneNotice school={school} zoneCount={school.zones.length} />
      {upcoming.length > 0 && (
        <p className="fact-text">
          A new zone starts on {longDate(upcoming[0].effective_from as string)}{" "}
          (dotted line on the map).
        </p>
      )}
      <About
        what="An enrolment zone is the area a school must accept students from. Schools without a zone (open enrolment) take any child who applies, if they have room."
        how="We draw the zone boundaries the Ministry of Education publishes."
        source="Ministry of Education enrolment scheme boundaries."
        limits="Boundaries on the map are approximate. Always confirm your address with the school."
      />
    </>
  );
}

// ------------------------------------------------ The area: where families live
/** "the zone" or "Hillcrest West, Hillcrest East and 4 more suburbs around the school" */
function AreaUsed({ zone }: { zone: ZonePopulation }) {
  if (zone.area_kind === "zone") return <>the school's enrolment zone</>;
  return (
    <>
      the school's suburb and the suburbs around it (it has no zone):{" "}
      {zone.area_names.join(", ")}
    </>
  );
}

const AREA_HOW =
  "We add up the 2023 Census counts of the small areas (SA1) in the area. A small area that a zone cuts through counts by the share of it inside the zone.";

export function ChildrenDetail({ zone }: { zone: ZonePopulation }) {
  return (
    <>
      <dl className="fact-facts">
        <dt>Students</dt>
        <dd>{zone.roll?.toLocaleString("en-NZ")} at the school</dd>
        <dt>
          Aged {zone.age_from}–{zone.age_to}
        </dt>
        <dd>
          about {zone.children.toLocaleString("en-NZ")} children{" "}
          {areaPhrase(zone)}
        </dd>
        {zone.roll_per_child !== null && (
          <>
            <dt>Students vs local children</dt>
            <dd>{zone.roll_per_child.toFixed(2)}</dd>
          </>
        )}
      </dl>
      <About
        what={
          <>
            The school's students compared with the children of its ages who
            live in <AreaUsed zone={zone} />. Above 1: more students than local
            children (many come from outside). Well below 1: many local children
            go to other schools.
          </>
        }
        how={`${AREA_HOW} The ages come from the year levels the school really teaches (from its roll); Year N is about age N + 4.`}
        source={`Stats NZ, ${zone.census_year} Census; Ministry of Education rolls and zones.`}
        limits={zone.note}
      />
    </>
  );
}

export function IncomeDetail({ zone }: { zone: ZonePopulation }) {
  const household = zone.household_income_over_200k
    ? "More than $200,000"
    : `$${zone.median_household_income?.toLocaleString("en-NZ")}`;
  const personal = zone.income_over_100k
    ? "more than $100,000"
    : `$${zone.median_income?.toLocaleString("en-NZ")}`;
  return (
    <>
      <p className="fact-big">
        {household}
        <span> a year, median for households</span>
      </p>
      {zone.median_income !== null && (
        <p className="fact-text">
          Median for one adult (personal income): {personal} a year.
        </p>
      )}
      <About
        what={
          <>
            The middle total income of households that live in{" "}
            <AreaUsed zone={zone} />: half earn more, half earn less. A
            household's income adds up everyone who lives in it.
          </>
        }
        how={`${AREA_HOW} The census gives the number of households in income bands ($100,001–$150,000 and so on); the median is read from those bands.`}
        source={`Stats NZ, ${zone.census_year} Census, total household income and total personal income.`}
        limits={zone.income_note}
      />
    </>
  );
}

// ----------------------------------------------------------------------- Rent
export function RentDetail({ premium }: { premium: RentPremium }) {
  return (
    <>
      {premium.enough_data && premium.inside_rent !== null ? (
        <dl className="fact-facts">
          <dt>Inside the zone</dt>
          <dd>${premium.inside_rent} a week</dd>
          <dt>Nearby, outside</dt>
          <dd>${premium.outside_rent} a week</dd>
        </dl>
      ) : (
        <p className="fact-muted">
          Not enough rent data: too few new tenancies in suburbs inside or near
          the zone.
        </p>
      )}
      {premium.inside_suburbs.length > 0 && (
        <details className="fact-table">
          <summary>Suburbs inside the zone</summary>
          <table>
            <tbody>
              {premium.inside_suburbs.map((suburb) => (
                <tr key={suburb.name}>
                  <td>{suburb.name}</td>
                  <td>
                    {suburb.rent === null
                      ? "too few tenancies"
                      : `$${suburb.rent}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}
      <About
        what="The typical weekly rent for a 3-bedroom home in suburbs mostly inside the zone, and in suburbs nearby (within 5 km) but outside it."
        how={`Median rents of new tenancies, weighted by the number of bonds, from ${quarterMonth(premium.rent_from)} to ${quarterMonth(premium.rent_to, true)}.`}
        source="MBIE tenancy bond data; Ministry of Education zones."
        limits={`A suburb is often inside several school zones (primary, intermediate and secondary), so a difference in rent can't be credited to one school. ${premium.note}`}
      />
    </>
  );
}

// ----------------------------------------------------------------------- NCEA
export function NceaDetail({ ncea }: { ncea: Ncea }) {
  const groupName = ncea.group_label ?? "schools like this one";
  return (
    <>
      <p className="fact-text">
        These are results of students at <strong>{groupName}</strong>, not of
        this school alone.
      </p>
      <div className="ncea-legend">
        {ncea.eqi_group !== null && (
          <span>
            <i className="ncea-swatch ncea-swatch--group" /> {groupName}
          </span>
        )}
        <span>
          <i className="ncea-swatch ncea-swatch--all" /> All schools
        </span>
      </div>
      <ul className="ncea-bars">
        {ncea.measures.map((measure) => {
          const latest = measure.history[measure.history.length - 1];
          return (
            <li key={measure.key}>
              <span className="ncea-bars__label">
                {measure.label} ({latest.year})
              </span>
              {latest.group_percent !== null && (
                <span
                  className="ncea-bars__row"
                  title={`${groupName}: ${latest.group_percent}%`}
                >
                  <span className="fact-bar__track">
                    <span
                      className="fact-bar__fill"
                      style={{ width: `${latest.group_percent}%` }}
                    />
                  </span>
                  <span className="fact-bar__value">
                    {latest.group_percent}%
                  </span>
                </span>
              )}
              <span
                className="ncea-bars__row"
                title={`All schools: ${latest.all_percent}%`}
              >
                <span className="fact-bar__track">
                  <span
                    className="fact-bar__fill ncea-bars__fill--all"
                    style={{ width: `${latest.all_percent}%` }}
                  />
                </span>
                <span className="fact-bar__value">{latest.all_percent}%</span>
              </span>
            </li>
          );
        })}
      </ul>
      <About
        what="The share of students who gained NCEA Level 2, Level 3 and University Entrance by the end of their typical year."
        how="NZQA publishes results by school equity group, not by school. We show the group this school belongs to (from its Equity Index)."
        source={
          <ExternalLink href={ncea.nzqa_url}>
            NZQA secondary school statistics
          </ExternalLink>
        }
        limits={`${ncea.note} ${ncea.group_warning}`}
      />
    </>
  );
}

// -------------------------------------------------------------------- Sources
export function SourcesDetail({ sources }: { sources: Source[] }) {
  return (
    <ul className="fact-list">
      {sources.map((source) => (
        <li key={source.name}>
          {source.url ? (
            <ExternalLink href={source.url}>{source.name}</ExternalLink>
          ) : (
            source.name
          )}
          {" · "}
          {source.publisher}
          {source.licence && ` · ${source.licence}`}
          {source.version && ` · ${source.version}`}
        </li>
      ))}
    </ul>
  );
}
