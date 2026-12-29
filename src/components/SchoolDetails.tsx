import { useCallback, useRef, useState } from "react";
import { useSchool } from "../hooks/useSchool";
import { useSchoolDashboard } from "../hooks/useSchoolDashboard";
import type { SchoolDashboard } from "../types/dashboard";
import type { SchoolDetail } from "../types/schools";
import { authorityLabel, websiteHref } from "../utils/schoolLabels";
import {
  DONATIONS_SHORT,
  ASIAN_INFO,
  EQI_INFO,
  INCOME_INFO,
  incomeHeadline,
  ratioInfo,
  latestEroReport,
  studentsSummary,
  ZONE_LABELS,
} from "../utils/schoolFacts";
import { ENROL_SUMMARY, enrolKind } from "../utils/enrolment";
import EnrolDetail from "./EnrolDetail";
import EthnicityDonut from "./EthnicityDonut";
import FactDetail from "./FactDetail";
import FactRow from "./FactRow";
import Icon from "../icons/Icon";
import PercentFact from "./PercentFact";
import RentFact from "./RentFact";
import RankedFact from "./RankedFact";
import {
  ChildrenDetail,
  DonationsDetail,
  EqiDetail,
  EthnicityDetail,
  IncomeDetail,
  NceaDetail,
  RentDetail,
  SourcesDetail,
  StudentsDetail,
  ZoneDetail,
} from "./SchoolFactDetails";
import "./SchoolFacts.css";

type SchoolDetailsProps = {
  schoolId: number;
};

/** Which detail view (layer 2) is open */
type FactKey =
  | "ratio"
  | "income"
  | "rent"
  | "students"
  | "ethnicity"
  | "eqi"
  | "donations"
  | "zone"
  | "enrol"
  | "ncea"
  | "sources";

/**
 * The school part of the result panel. Layer 1: the name, then one line per
 * fact, each with a link. Layer 2: the link slides a detail view over the panel
 * (chart, table, how we got the number, source, limits).
 */
export default function SchoolDetails({ schoolId }: SchoolDetailsProps) {
  const school = useSchool(schoolId);
  const dashboard = useSchoolDashboard(schoolId);
  const [open, setOpen] = useState<FactKey | null>(null);
  // The link that opened the detail view: it gets the focus back on ← Back
  const opener = useRef<HTMLElement | null>(null);

  function openFact(key: FactKey) {
    opener.current = document.activeElement as HTMLElement | null;
    setOpen(key);
  }

  // useCallback: FactDetail's Esc listener depends on it, so keep it the same function
  const closeFact = useCallback(() => {
    setOpen(null);
    opener.current?.focus();
  }, []);

  if (school.status === "loading" || school.status === "idle") {
    return <p className="details__message">Loading…</p>;
  }
  if (school.status === "error") {
    return (
      <p className="details__message">
        Couldn't load this school. Please try again.
      </p>
    );
  }

  const s = school.school;
  const data = dashboard.status === "ready" ? dashboard.dashboard : null;

  return (
    <>
      <h2 className="details__title">{s.name}</h2>
      <p className="details__subtitle">
        {[
          schoolTypeName(s.school_type),
          s.years,
          authorityLabel(s.authority),
          s.gender,
        ]
          .filter(Boolean)
          .join(" · ")}
      </p>
      {/* Later: a short description of the school, the same format for every school */}

      {dashboard.status === "loading" && (
        <p className="details__message">Loading facts…</p>
      )}
      {dashboard.status === "error" && (
        <p className="details__message">
          Couldn't load this school's facts. Please try again.
        </p>
      )}
      {/* FactRows ends with the contact details and the links; until the facts
          load (or if they fail), show the contact details on their own */}
      {data ? (
        <FactRows school={s} data={data} onOpen={openFact} />
      ) : (
        <Contact school={s} />
      )}

      {open && data && (
        <FactDetail title={FACT_TITLES[open]} onBack={closeFact}>
          <FactDetailBody fact={open} school={s} data={data} />
        </FactDetail>
      )}
    </>
  );
}

const FACT_TITLES: Record<FactKey, string> = {
  ratio: "Students and local children",
  income: "Income of local households",
  rent: "Rent inside and near the zone",
  students: "Students",
  ethnicity: "Ethnic mix",
  eqi: "Equity Index (EQI)",
  donations: "Donations",
  zone: "School zone",
  enrol: "How to enrol",
  ncea: "NCEA results at similar schools",
  sources: "Where the data comes from",
};

type FactRowsProps = {
  school: SchoolDetail;
  data: SchoolDashboard;
  onOpen: (key: FactKey) => void;
};

/** Layer 1: one line per fact, in small groups. Rows without data are left out. */
function FactRows({ school, data, onOpen }: FactRowsProps) {
  const {
    community,
    rolls,
    ero,
    zone_population: area,
    rent_premium,
    ncea,
    sources,
  } = data;
  const report = latestEroReport(ero);
  const isPrivate = school.authority?.startsWith("Private") ?? false;

  return (
    <>
      {/* At the top: the numbers parents look at first when choosing a school */}
      <h3 className="details__section-title">Summary</h3>
      {area && (
        <p className="fact-group-note">
          {area.area_kind === "zone"
            ? "Area used: the school zone"
            : "Area used: the school's suburb and the suburbs around it (no zone)"}
        </p>
      )}
      <ul className="fact-rows">
        {community.eqi && (
          <FactRow
            label="Equity Index"
            icon="equity"
            value={
              <RankedFact
                headline={`${community.eqi.value} · better than ${community.eqi.schools_with_more_barriers_percent}%`}
                position={community.eqi.schools_with_fewer_barriers_percent}
                ends={["Fewer barriers", "More barriers"]}
                info={EQI_INFO}
                infoLabel="What is the Equity Index?"
              />
            }
            onOpen={() => onOpen("eqi")}
          />
        )}
        {/* Private schools get no Equity Index: say why instead of hiding the row */}
        {!community.eqi && isPrivate && (
          <FactRow label="Equity Index"
            icon="equity" value="This is a private school" />
        )}
        {area && area.roll_per_child !== null && (
          <FactRow
            label="Students vs local children"
            icon="compare"
            value={
              <PercentFact
                percent={area.roll_per_child * 100}
                info={ratioInfo(area)}
                infoLabel="What does students vs local children mean?"
              />
            }
            onOpen={() => onOpen("ratio")}
          />
        )}
        {community.asian_percent !== null && (
          <FactRow
            label="Asian students"
            icon="ethnicity"
            value={
              <PercentFact
                percent={community.asian_percent}
                detail="of students"
                info={ASIAN_INFO}
                infoLabel="What does the Asian share tell me?"
              />
            }
            onOpen={() => onOpen("ethnicity")}
          />
        )}
        {area && area.median_household_income !== null && (
          <FactRow
            label="Household income"
            icon="income"
            value={
              area.household_income_higher_than_percent === null ? (
                `$${area.median_household_income.toLocaleString("en-NZ")} a year`
              ) : (
                <RankedFact
                  headline={`${incomeHeadline(area)} · higher than ${area.household_income_higher_than_percent}%`}
                  position={area.household_income_higher_than_percent}
                  scale="highIsGood"
                  ends={["Lower income", "Higher income"]}
                  info={INCOME_INFO}
                  infoLabel="What does household income mean for the school?"
                />
              )
            }
            onOpen={() => onOpen("income")}
          />
        )}
        {rent_premium && (
          <FactRow
            label="3-bed rent, inside vs outside"
            icon="bed"
            value={
              rent_premium.enough_data && rent_premium.percent !== null ? (
                <RentFact premium={rent_premium} />
              ) : (
                "Not enough rent data"
              )
            }
            onOpen={() => onOpen("rent")}
          />
        )}
        <FactRow
          label="How to enrol"
            icon="enrol"
          value={ENROL_SUMMARY[enrolKind(school)]}
          linkText="How it works"
          onOpen={() => onOpen("enrol")}
        />
      </ul>

      <h3 className="details__section-title">Students</h3>
      <ul className="fact-rows">
        <FactRow
          label="Students"
            icon="students"
          value={studentsSummary(community, rolls)}
          linkText="More"
          onOpen={() => onOpen("students")}
        />
        {community.ethnicity.length > 0 && (
          // The donut needs the full width, so the label sits above it
          <li className="fact-row fact-row--wide">
            <span className="fact-row__label">
              <Icon name="ethnicity" size={18} className="fact-row__icon" />
              Ethnic mix
            </span>
            <EthnicityDonut shares={community.ethnicity} />
            <button
              type="button"
              className="fact-row__link"
              onClick={() => onOpen("ethnicity")}
            >
              More ›
            </button>
          </li>
        )}
        {community.donations && (
          <FactRow
            label="Donations"
            icon="donations"
            value={DONATIONS_SHORT[community.donations]}
            linkText="More"
            onOpen={() => onOpen("donations")}
          />
        )}
        {ncea && (
          <FactRow
            label="NCEA"
            icon="ncea"
            value="Results of similar schools"
            linkText="See results"
            onOpen={() => onOpen("ncea")}
          />
        )}
      </ul>

      <h3 className="details__section-title">Zone</h3>
      <ul className="fact-rows">
        <FactRow
          label="Zone"
            icon="zone"
          value={ZONE_LABELS[school.zone_status]}
          linkText="Details"
          onOpen={() => onOpen("zone")}
        />
      </ul>

      <Contact school={school} />

      {/* At the very bottom: the ERO report is long, so it is a link for those
          who want to read it */}
      <div className="fact-links">
        {report && ero && (
          <p>
            ERO review:{" "}
            {/* One link: the report on the school's ERO page (the page also lists
                the older reports). A PDF report links to the school's ERO page
                instead, which lists the PDF and the older ones. */}
            <a
              href={
                report.url.includes("reportId=")
                  ? report.url
                  : ero.school_page_url
              }
              target="_blank"
              rel="noreferrer"
            >
              {report.title} ↗
            </a>
          </p>
        )}
        {!report && <p>No ERO report yet.</p>}
        {sources.length > 0 && (
          <button
            type="button"
            className="fact-sources"
            onClick={() => onOpen("sources")}
          >
            Where the data comes from ›
          </button>
        )}
      </div>
    </>
  );
}

type FactDetailBodyProps = {
  fact: FactKey;
  school: SchoolDetail;
  data: SchoolDashboard;
};

/** Layer 2: the body of the open detail view. */
function FactDetailBody({ fact, school, data }: FactDetailBodyProps) {
  const area = data.zone_population;
  switch (fact) {
    case "ratio":
      return area && <ChildrenDetail zone={area} />;
    case "income":
      return area && <IncomeDetail zone={area} />;
    case "rent":
      return data.rent_premium && <RentDetail premium={data.rent_premium} />;
    case "students":
      return <StudentsDetail community={data.community} rolls={data.rolls} />;
    case "ethnicity":
      return <EthnicityDetail />;
    case "eqi":
      return <EqiDetail community={data.community} />;
    case "donations":
      return <DonationsDetail community={data.community} />;
    case "zone":
      return <ZoneDetail school={school} />;
    case "enrol":
      return <EnrolDetail school={school} />;
    case "ncea":
      return data.ncea && <NceaDetail ncea={data.ncea} />;
    case "sources":
      return <SourcesDetail sources={data.sources} />;
  }
}

/** Address and contact details, at the end of the panel. */
function Contact({ school }: { school: SchoolDetail }) {
  const address = [school.street, school.suburb, school.city]
    .filter(Boolean)
    .join(", ");
  if (!address && !school.phone && !school.email && !school.website)
    return null;
  return (
    <>
      <h3 className="details__section-title">Contact</h3>
      <dl className="details__facts">
        {address && (
          <>
            <dt>
              <Icon name="address" size={18} className="details__fact-icon" />
              Address
            </dt>
            <dd>{address}</dd>
          </>
        )}
        {school.phone && (
          <>
            <dt>
              <Icon name="phone" size={18} className="details__fact-icon" />
              Phone
            </dt>
            <dd>
              <a href={`tel:${school.phone}`}>{school.phone}</a>
            </dd>
          </>
        )}
        {school.email && (
          <>
            <dt>
              <Icon name="email" size={18} className="details__fact-icon" />
              Email
            </dt>
            <dd>
              <a href={`mailto:${school.email}`}>{school.email}</a>
            </dd>
          </>
        )}
        {school.website && (
          <>
            <dt>
              <Icon name="website" size={18} className="details__fact-icon" />
              Website
            </dt>
            <dd>
              <a
                href={websiteHref(school.website)}
                target="_blank"
                rel="noreferrer"
              >
                {school.website.replace(/^https?:\/\//i, "")}
              </a>
            </dd>
          </>
        )}
      </dl>
    </>
  );
}

/**
 * The MoE type without its year range: "Restricted Composite (Year 7-10)" ->
 * "Restricted Composite". The range is the years a school is ALLOWED to teach;
 * `years` beside it shows the years it really teaches (Y7–8).
 */
function schoolTypeName(schoolType: string): string {
  return schoolType.replace(/\s*\(Year \d+-\d+\)/, "");
}
