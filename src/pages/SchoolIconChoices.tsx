// TEMPORARY (part of the /icons design page): new designs for the school icon,
// each shown the ways the app uses it. Delete with IconsPage once one is chosen
// (the chosen drawing then goes into ICON_SHAPES.school).

type Design = {
  id: string;
  name: string;
  idea: string;
  paths: string[];
  circles?: [cx: number, cy: number, r: number][];
  dots?: [cx: number, cy: number, r: number][];
};

const DESIGNS: Design[] = [
  {
    id: "Now",
    name: "Building with flag (in the app now)",
    idea: "Busy when small: the flag, clock and door crowd together.",
    paths: [
      "M3 20.5h18",
      "M5 20.5V11l7-4.5 7 4.5v9.5",
      "M10 20.5V16h4v4.5",
      "M12 6.5v-4",
      "M12 2.5h4l-1 1.25 1 1.25h-4",
    ],
    circles: [[12, 11.5, 1.6]],
  },
  {
    id: "1",
    name: "Graduation cap",
    idea: "The best-known 'education' sign (Google Maps uses it too). Clear at any size.",
    paths: [
      "M2.5 9 12 4.5 21.5 9 12 13.5z",
      "M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11",
      "M21.5 9v5",
    ],
  },
  {
    id: "2",
    name: "Schoolhouse with bell tower",
    idea: "A classic small school: a roof, a bell tower and an arched door. Few lines.",
    paths: [
      "M3 20.5h18",
      "M5 20.5V11l7-5.5 7 5.5v9.5",
      "M10 7.1V3h4v4.1",
      "M10.5 20.5V17a1.5 1.5 0 0 1 3 0v3.5",
    ],
  },
  {
    id: "3",
    name: "House with a book",
    idea: "A building for learning: the house shape (like suburbs) with an open book inside.",
    paths: [
      "M4 20.5v-9.5L12 4l8 7v9.5z",
      "M12 13.2c-1-.8-2.5-1-4-.8v5c1.5-.2 3 0 4 .8 1-.8 2.5-1 4-.8v-5c-1.5-.2-3 0-4 .8z",
      "M12 13.2v5",
    ],
  },
  {
    id: "4",
    name: "Open book",
    idea: "Simple and friendly. (The suburb panel's Education row would need another icon.)",
    paths: [
      "M12 6.5c-2-1.5-5-2-8.5-1.5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z",
      "M12 6.5v13",
    ],
  },
  {
    id: "5",
    name: "Pencil",
    idea: "Bold and unusual, so it stands out among the house markers. Less obviously 'school'.",
    paths: ["M15.5 4.5l4 4L9 19l-5 1 1-5z", "M13 7l4 4"],
  },
];

const GREEN = "#188038";

function DesignIcon({ design, size, strokeWidth = 1.75 }: { design: Design; size: number; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {design.paths.map((d) => (
        <path key={d} d={d} />
      ))}
      {design.circles?.map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
      ))}
      {design.dots?.map(([cx, cy, r]) => (
        <circle key={`d-${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}

// The real marker look (MapMarker.css), with this design inside
function DesignMarker({ design, state, label }: { design: Design; state: "normal" | "focused" | "compact"; label?: string }) {
  const size = state === "focused" ? 34 : state === "compact" ? 20 : 26;
  const classes = [
    "map-marker",
    "map-marker--school",
    state === "focused" ? "is-focused" : "",
    state === "compact" ? "is-compact" : "",
  ].join(" ");
  return (
    <span className="icons-page__marker-slot">
      <span className={classes} style={{ width: size, height: size }}>
        <DesignIcon design={design} size={size} strokeWidth={state === "compact" ? 2.4 : 2.1} />
        {label && state !== "compact" && <span className="map-marker__label">{label}</span>}
      </span>
    </span>
  );
}

export default function SchoolIconChoices() {
  return (
    <section>
      <h2>School icon: pick one</h2>
      <p className="icons-page__hint">
        Each card: map markers (normal, clicked, zoomed out), a search
        row, and the line icon at 32 / 20 / 16 px.
      </p>
      <div className="icons-page__options">
        {DESIGNS.map((design) => (
          <div key={design.id} className="icons-page__option">
            <h3>
              <span className="icons-page__option-id">{design.id}</span> {design.name}
            </h3>
            <p>{design.idea}</p>
            <div className="icons-page__map">
              <DesignMarker design={design} state="normal" label="Y9–13" />
              <DesignMarker design={design} state="focused" label="Y1–8" />
              <DesignMarker design={design} state="compact" />
            </div>
            <div className="icons-page__dropdown-row school-choice__row">
              <span className="icons-page__dropdown-icon" style={{ color: GREEN }}>
                <DesignIcon design={design} size={20} />
              </span>
              <span>
                <span className="icons-page__dropdown-name">Hillcrest High School</span>
                <span className="icons-page__dropdown-subtitle">Hillcrest, Hamilton</span>
              </span>
            </div>
            <div className="icons-page__sizes school-choice__sizes">
              <DesignIcon design={design} size={32} />
              <DesignIcon design={design} size={20} />
              <DesignIcon design={design} size={16} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
