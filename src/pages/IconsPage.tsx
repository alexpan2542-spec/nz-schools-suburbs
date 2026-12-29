import type { ReactNode } from "react";
import Icon from "../icons/Icon";
import { ICON_SHAPES, MARKER_COLOURS, type IconGroup, type IconName } from "../icons/iconShapes";
import { HOUSE_ICON_PATH, SCHOOL_ICON_PATH } from "../constants/icons";
import "../components/MapMarker.css";
import SchoolIconChoices from "./SchoolIconChoices";
import "./IconsPage.css";

// TEMPORARY design page for choosing the new icons: /icons (not linked from the
// app). Each icon is shown the way the app would use it: map markers, search
// rows, fact rows, and the whole set. Delete this page (and its route in
// App.tsx) once the icons are chosen and used in the app.

type MarkerKind = "school" | "suburb";

// A map marker like the real one (utils/markerIcon.ts + MapMarker.css): `today`
// draws the old filled Material icon, otherwise a line icon of the new set.
function Marker({
  kind,
  icon,
  label,
  state = "normal",
}: {
  kind: MarkerKind;
  icon: IconName | "today";
  label?: string;
  state?: "normal" | "compact" | "focused";
}) {
  const size = state === "focused" ? 34 : state === "compact" ? 20 : 26;
  const classes = [
    "map-marker",
    `map-marker--${kind}`,
    state === "focused" ? "is-focused" : "",
    state === "compact" ? "is-compact" : "",
  ].join(" ");
  return (
    <span className="icons-page__marker-slot">
      <span className={classes} style={{ width: size, height: size }}>
        {icon === "today" ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {/* style beats the marker CSS (fill: none): the old icons are filled */}
            <path
              d={kind === "school" ? SCHOOL_ICON_PATH : HOUSE_ICON_PATH}
              style={{ fill: "currentColor" }}
            />
          </svg>
        ) : (
          <Icon name={icon} className="line-icon" strokeWidth={state === "compact" ? 2.2 : 2} />
        )}
        {label && state !== "compact" && <span className="map-marker__label">{label}</span>}
      </span>
    </span>
  );
}

// One option: a name, an idea, and the markers on a map-coloured strip
function MarkerOption({
  id,
  name,
  idea,
  children,
}: {
  id: string;
  name: string;
  idea: string;
  children: ReactNode;
}) {
  return (
    <div className="icons-page__option">
      <h3>
        <span className="icons-page__option-id">{id}</span> {name}
      </h3>
      <p>{idea}</p>
      <div className="icons-page__map">{children}</div>
    </div>
  );
}

function MarkerStates({ kind, icon, label }: { kind: MarkerKind; icon: IconName | "today"; label: string }) {
  return (
    <>
      <Marker kind={kind} icon={icon} label={label} />
      <Marker kind={kind} icon={icon} label={label} state="focused" />
      <Marker kind={kind} icon={icon} state="compact" />
    </>
  );
}

type Row = { icon: IconName; label: string; value: string };

const SCHOOL_ROWS: Row[] = [
  { icon: "students", label: "Students", value: "1,412 (Years 9–13)" },
  { icon: "equity", label: "Equity Index", value: "421: fewer barriers than most" },
  { icon: "zone", label: "Zone", value: "You live in the zone" },
  { icon: "enrol", label: "How to enrol", value: "In zone: you have the right to enrol" },
  { icon: "ncea", label: "NCEA", value: "Level 2: 86% pass" },
  { icon: "donations", label: "Donations", value: "$400 a year (asked, not required)" },
  { icon: "compare", label: "Students vs local children", value: "1.3 students per local child" },
  { icon: "ethnicity", label: "Asian students", value: "28%" },
  { icon: "roll", label: "Roll every 1 July", value: "Up 12% in 5 years" },
];

const SUBURB_ROWS: Row[] = [
  { icon: "population", label: "Population", value: "6,240" },
  { icon: "born-overseas", label: "Born overseas", value: "34%" },
  { icon: "new-arrivals", label: "New arrivals", value: "6% arrived in the last 5 years" },
  { icon: "income", label: "Household income", value: "$118,000 (median)" },
  { icon: "education", label: "Education", value: "41% have a degree" },
  { icon: "own-rent", label: "Own vs rent", value: "58% own" },
  { icon: "crowded", label: "Crowded homes", value: "4%" },
  { icon: "bed", label: "3-bed rent, inside vs outside", value: "$650 vs $590 a week" },
];

const CONTACT_ROWS: Row[] = [
  { icon: "address", label: "Address", value: "1 Example Road, Hillcrest" },
  { icon: "phone", label: "Phone", value: "07 000 0000" },
  { icon: "email", label: "Email", value: "office@example.school.nz" },
  { icon: "website", label: "Website", value: "example.school.nz" },
];

function FactRows({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <div className="icons-page__panel">
      <h3>{title}</h3>
      <ul>
        {rows.map((row) => (
          <li key={row.label}>
            <span className="icons-page__fact-icon">
              <Icon name={row.icon} size={20} />
            </span>
            <span className="icons-page__fact-label">{row.label}</span>
            <span className="icons-page__fact-value">{row.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const GROUPS: IconGroup[] = ["Map & search", "School facts", "Contact", "Suburb facts", "Controls"];
const NAMES = Object.keys(ICON_SHAPES) as IconName[];

export default function IconsPage() {
  return (
    <main className="icons-page">
      <h1>New icons for NZ Schools &amp; Suburbs</h1>
      <p className="icons-page__intro">
        A temporary page to choose the icons. They are line icons in the same style as
        KiwiTrail (24 px grid, one line width, round ends), all drawn for this app. Nothing
        in the app has changed yet.
      </p>

      <SchoolIconChoices />

      <section>
        <h2>1. School markers</h2>
        <p className="icons-page__hint">Each strip: normal with its label, clicked, zoomed out.</p>
        <div className="icons-page__options">
          <MarkerOption id="Now" name="Graduation cap (today)" idea="Material icon, filled. Every school looks the same.">
            <MarkerStates kind="school" icon="today" label="Y1–8" />
          </MarkerOption>
          <MarkerOption id="A" name="School building" idea="One icon for every school: clear, and says 'school' at any size.">
            <MarkerStates kind="school" icon="school" label="Y1–8" />
          </MarkerOption>
          <MarkerOption
            id="B"
            name="By school type"
            idea="Bag = primary, pencil = intermediate, cap = high. The map shows the kind at a glance."
          >
            <Marker kind="school" icon="primary" label="Y1–6" />
            <Marker kind="school" icon="intermediate" label="Y7–8" />
            <Marker kind="school" icon="high" label="Y9–13" />
            <Marker kind="school" icon="school" label="Y1–13" />
          </MarkerOption>
        </div>
        <p className="icons-page__hint">
          In B, a school that covers several types (Years 1–13) uses the school building.
        </p>
      </section>

      <section>
        <h2>2. Suburb markers</h2>
        <div className="icons-page__options">
          <MarkerOption id="Now" name="House (today)" idea="Material icon, filled.">
            <MarkerStates kind="suburb" icon="today" label="$620" />
          </MarkerOption>
          <MarkerOption id="A" name="House" idea="The same idea as today, as a line icon.">
            <MarkerStates kind="suburb" icon="house" label="$620" />
          </MarkerOption>
          <MarkerOption id="B" name="Two houses" idea="A neighbourhood: says 'suburb', not 'one house'.">
            <MarkerStates kind="suburb" icon="suburb" label="$620" />
          </MarkerOption>
          <MarkerOption id="C" name="House with $" idea="Says 'rent', which is what the label shows.">
            <MarkerStates kind="suburb" icon="rent" label="$620" />
          </MarkerOption>
        </div>
      </section>

      <section>
        <h2>3. In the search list</h2>
        <div className="icons-page__dropdown">
          <p className="icons-page__dropdown-heading">Places</p>
          <DropdownRow icon="city" colour="#5f6368" name="Hamilton City" subtitle="District" />
          <DropdownRow icon="suburb" colour={MARKER_COLOURS.suburb} name="Hillcrest" subtitle="Hamilton" />
          <p className="icons-page__dropdown-heading">Schools</p>
          <DropdownRow icon="high" colour={MARKER_COLOURS.school} name="Hillcrest High School" subtitle="Hillcrest, Hamilton · Years 9–13" />
          <DropdownRow icon="primary" colour={MARKER_COLOURS.school} name="Hillcrest Normal School" subtitle="Hillcrest, Hamilton · Years 1–6" />
        </div>
      </section>

      <section>
        <h2>4. In the school and suburb panels</h2>
        <div className="icons-page__panels">
          <FactRows title="School facts" rows={SCHOOL_ROWS} />
          <FactRows title="Suburb facts" rows={SUBURB_ROWS} />
          <FactRows title="Contact" rows={CONTACT_ROWS} />
        </div>
        <p className="icons-page__hint">The numbers here are made up: only the icons matter.</p>
      </section>

      <section>
        <h2>5. The whole set</h2>
        {GROUPS.map((group) => (
          <div key={group} className="icons-page__group">
            <h3>{group}</h3>
            <div className="icons-page__grid">
              {NAMES.filter((name) => ICON_SHAPES[name].group === group).map((name) => (
                <figure key={name} className="icons-page__cell">
                  <div className="icons-page__sizes">
                    <Icon name={name} size={40} />
                    <Icon name={name} size={24} />
                    <Icon name={name} size={16} />
                  </div>
                  <figcaption>
                    <strong>{ICON_SHAPES[name].label}</strong>
                    <code>{name}</code>
                    <span>{ICON_SHAPES[name].usedFor}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}

function DropdownRow({
  icon,
  colour,
  name,
  subtitle,
}: {
  icon: IconName;
  colour: string;
  name: string;
  subtitle: string;
}) {
  return (
    <div className="icons-page__dropdown-row">
      <span className="icons-page__dropdown-icon" style={{ color: colour }}>
        <Icon name={icon} size={20} />
      </span>
      <span>
        <span className="icons-page__dropdown-name">{name}</span>
        <span className="icons-page__dropdown-subtitle">{subtitle}</span>
      </span>
    </div>
  );
}
