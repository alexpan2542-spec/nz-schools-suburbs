// The NZ Schools & Suburbs icon set: the drawings only (no React), so the app
// and the preview page (/icons) use exactly the same shapes.
//
// Same style as KiwiTrail's icons: line icons on a 24 × 24 grid, one stroke
// width, round ends and corners, no fill, in `currentColor` (CSS colours them).
// All drawn for this app (no outside icon library).

export type IconName =
  // ---- Map markers and search ----
  | "school"
  | "primary"
  | "intermediate"
  | "high"
  | "suburb"
  | "house"
  | "rent"
  | "city"
  | "district"
  | "address"
  | "my-location"
  | "recent"
  | "zone"
  | "zone-new"
  // ---- School facts ----
  | "students"
  | "equity"
  | "enrol"
  | "ncea"
  | "donations"
  | "compare"
  | "ethnicity"
  | "roll"
  // ---- Contact ----
  | "phone"
  | "email"
  | "website"
  // ---- Suburb facts ----
  | "population"
  | "born-overseas"
  | "new-arrivals"
  | "income"
  | "education"
  | "own-rent"
  | "crowded"
  | "bed"
  // ---- Controls ----
  | "search"
  | "filter"
  | "info"
  | "close"
  | "account";

export type IconGroup = "Map & search" | "School facts" | "Contact" | "Suburb facts" | "Controls";

export type IconShape = {
  label: string; // what it means, for screen readers and tooltips
  group: IconGroup;
  usedFor: string; // where the app shows it (for the preview page)
  paths: string[]; // SVG path data
  circles?: [cx: number, cy: number, r: number][];
  dashedPaths?: string[]; // drawn with a dashed line (a zone's border)
  dots?: [cx: number, cy: number, r: number][]; // filled dots
};

export const ICON_SHAPES: Record<IconName, IconShape> = {
  // ---------------- Map & search ----------------
  // A graduation cap: the best-known sign for education, clear at any size
  // (chosen 2026-12-29 over a building with a flag, which was busy when small)
  school: {
    label: "School",
    group: "Map & search",
    usedFor: "School markers on the map and schools in the search",
    paths: [
      "M2.5 9 12 4.5 21.5 9 12 13.5z",
      "M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11",
      "M21.5 9v5",
    ],
  },
  // A school bag: the youngest children
  primary: {
    label: "Primary school",
    group: "Map & search",
    usedFor: "Marker for a school that teaches Years 1–6 or 1–8; the Primary chip",
    paths: [
      "M6.5 10a5.5 5.5 0 0 1 11 0v9a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 19z",
      "M10 4.8V3.5h4v1.3",
      "M9.5 14.5h5v3.5h-5z",
      "M6.5 12h11",
    ],
  },
  // A pencil: Years 7–8
  intermediate: {
    label: "Intermediate school",
    group: "Map & search",
    usedFor: "Marker for a Years 7–8 school; the Intermediate chip",
    paths: [
      "M15.5 4.5l4 4L9 19l-5 1 1-5z",
      "M13 7l4 4",
      "M5 15l4 4",
    ],
  },
  // A graduation cap: high schools and colleges
  high: {
    label: "High school",
    group: "Map & search",
    usedFor: "Marker for a Years 9–13 school; the High chip",
    paths: [
      "M2.5 9 12 4.5 21.5 9 12 13.5z",
      "M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11",
      "M21.5 9v5",
    ],
  },
  // Two houses side by side: a neighbourhood
  suburb: {
    label: "Suburb",
    group: "Map & search",
    usedFor: "Suburb marker, suburbs in the search (Places)",
    paths: [
      "M2 20.5h20",
      "M3.5 20.5V12l5-4.5 5 4.5v8.5",
      "M13.5 20.5v-6l4-3.5 4 3.5v6",
      "M7 20.5V17h3v3.5",
    ],
  },
  // One house with a door: the simplest "home"
  house: {
    label: "House",
    group: "Map & search",
    usedFor: "Option for the suburb marker (closest to today's icon)",
    paths: ["M4 20.5v-10L12 4l8 6.5v10z", "M10 20.5v-5h4v5"],
  },
  // A house with a dollar sign: what renters pay
  rent: {
    label: "Rent",
    group: "Map & search",
    usedFor: "Suburb markers on the map (they show the typical rent) and suburbs in the search",
    paths: [
      "M4 20.5v-10L12 4l8 6.5v10z",
      "M13.8 12.3c-.4-.6-1-.9-1.8-.9-1 0-1.8.5-1.8 1.3 0 1.9 3.6 1 3.6 2.9 0 .8-.8 1.4-1.8 1.4-.9 0-1.6-.4-2-1",
      "M12 10.4v1",
      "M12 17v1",
    ],
  },
  // Three tall buildings: a city
  city: {
    label: "City",
    group: "Map & search",
    usedFor: "Cities in the search (Places), e.g. Hamilton City, Auckland",
    paths: [
      "M3 20.5h18",
      "M9.5 20.5V4H15v16.5",
      "M4.5 20.5V10h5",
      "M15 12.5h4.5v8",
    ],
    dots: [
      [12.25, 7.5, 0.8],
      [12.25, 11, 0.8],
      [12.25, 14.5, 0.8],
      [7, 13.5, 0.8],
      [17.25, 15.5, 0.8],
    ],
  },
  // Hills under the sun: a district (towns and countryside)
  district: {
    label: "District",
    group: "Map & search",
    usedFor: "Districts in the search (Places), e.g. Waikato District",
    paths: ["M2 20.5h20", "M2 20.5 8.5 11l4 5.5 3-3.5 6.5 7.5"],
    circles: [[17, 6.5, 2]],
  },
  // A map pin: a street address
  address: {
    label: "Address",
    group: "Map & search",
    usedFor: "A school's address; a picked address later",
    paths: ["M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"],
    circles: [[12, 10, 2.3]],
  },
  // A crosshair: "where I am"
  "my-location": {
    label: "My location",
    group: "Map & search",
    usedFor: "The My location button",
    paths: ["M12 2.5V5", "M12 19v2.5", "M2.5 12H5", "M19 12h2.5"],
    circles: [[12, 12, 7]],
    dots: [[12, 12, 2.2]],
  },
  // A clock with an arrow going back round: a recent search
  recent: {
    label: "Recent search",
    group: "Map & search",
    usedFor: "Rows in Recent searches (the search box, when it is empty)",
    paths: ["M4 12a8 8 0 1 0 2.3-5.6", "M4 4.5V8h3.5", "M12 8v4l2.8 1.8"],
  },
  // A dashed border with the school in the middle: a school zone
  zone: {
    label: "School zone",
    group: "Map & search",
    usedFor: "Zone section and fact row; the zone tag in the search",
    paths: [],
    dashedPaths: ["M4 7.5 11 3.5l9 3.5.5 9-7 5L4 17z"],
    dots: [[12, 12, 2]],
  },
  // The zone border with a clock: a zone that starts later
  "zone-new": {
    label: "Upcoming zone",
    group: "Map & search",
    usedFor: "The notice about a new zone that starts later",
    paths: ["M12 10.2V12l1.3 1"],
    dashedPaths: ["M4 7.5 11 3.5l9 3.5.5 9-7 5L4 17z"],
    circles: [[12, 12, 3.6]],
  },

  // ---------------- School facts ----------------
  // Two people: the students
  students: {
    label: "Students",
    group: "School facts",
    usedFor: "Students section and fact row (the roll)",
    paths: ["M3.5 20a5.5 5.5 0 0 1 11 0", "M15.5 14.2c3 0 5 2.2 5 5.3"],
    circles: [
      [9, 8.5, 3],
      [16.5, 9.5, 2.4],
    ],
  },
  // A balance: the Equity Index (fairness of funding)
  equity: {
    label: "Equity Index",
    group: "School facts",
    usedFor: "Equity Index fact row",
    paths: [
      "M12 4v16",
      "M8.5 20h7",
      "M5 7h14",
      "M2.5 13 5 7l2.5 6",
      "M2.5 13a2.5 2.5 0 0 0 5 0",
      "M16.5 13 19 7l2.5 6",
      "M16.5 13a2.5 2.5 0 0 0 5 0",
    ],
  },
  // A clipboard with a tick: how to enrol
  enrol: {
    label: "How to enrol",
    group: "School facts",
    usedFor: "How to enrol fact row",
    paths: [
      "M7.5 4.5h-2v16h13v-16h-2",
      "M8.5 3h7v3h-7z",
      "M9 13.5l2 2 4-4",
    ],
  },
  // A certificate with a rosette: NCEA results
  ncea: {
    label: "NCEA",
    group: "School facts",
    usedFor: "NCEA fact row",
    paths: [
      "M12 16.5H3.5v-12h17v7",
      "M7 8.5h10",
      "M7 12h4",
      "M15.3 16.3 14.6 21l2.4-1.3 2.4 1.3-.7-4.7",
    ],
    circles: [[17, 14.2, 2.6]],
  },
  // A hand holding up a coin: donations
  donations: {
    label: "Donations",
    group: "School facts",
    usedFor: "Donations fact row",
    paths: [
      "M2.5 13.5H6l2.5-1H13a1.5 1.5 0 0 1 0 3h-3",
      "M6 19.5h7.5l6.3-4.6a1.6 1.6 0 0 0-2-2.5l-3.3 2.2",
      "M2.5 13.5v6H6",
    ],
    circles: [[15, 6.5, 3]],
  },
  // Two bars side by side: a comparison
  compare: {
    label: "Compare",
    group: "School facts",
    usedFor: "Students vs local children",
    paths: ["M3.5 20.5h17", "M6.5 20.5V11h4v9.5", "M13.5 20.5V5.5h4v15"],
  },
  // A donut chart: the ethnic groups
  ethnicity: {
    label: "Ethnic groups",
    group: "School facts",
    usedFor: "Asian students / ethnic groups (the donut chart)",
    paths: ["M12 4v4.5", "M15 14l4 2.7", "M9 14l-4 2.7"],
    circles: [
      [12, 12, 8],
      [12, 12, 3.5],
    ],
  },
  // A line chart: the roll over the years
  roll: {
    label: "Roll over time",
    group: "School facts",
    usedFor: "Roll every 1 July (the line chart)",
    paths: ["M4 4v16h16", "M7.5 15l3.5-4 3 2.5 4.5-6"],
  },

  // ---------------- Contact ----------------
  phone: {
    label: "Phone",
    group: "Contact",
    usedFor: "Contact: phone",
    paths: [
      "M20.5 16.4V19a1.8 1.8 0 0 1-2 1.8A17.5 17.5 0 0 1 3.2 5.5a1.8 1.8 0 0 1 1.8-2h2.6a1.8 1.8 0 0 1 1.8 1.5c.1.9.4 1.7.7 2.5a1.8 1.8 0 0 1-.4 1.9l-1.1 1.1a14 14 0 0 0 5.2 5.2l1.1-1.1a1.8 1.8 0 0 1 1.9-.4c.8.3 1.6.6 2.5.7a1.8 1.8 0 0 1 1.5 1.8z",
    ],
  },
  email: {
    label: "Email",
    group: "Contact",
    usedFor: "Contact: email",
    paths: ["M3.5 6h17v12h-17z", "M3.5 6.5 12 13l8.5-6.5"],
  },
  // A chain link: a website (the globe means "born overseas")
  website: {
    label: "Website",
    group: "Contact",
    usedFor: "Contact: website; Find out more links",
    paths: [
      "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1",
      "M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
    ],
  },

  // ---------------- Suburb facts ----------------
  // Three people: everyone who lives here
  population: {
    label: "Population",
    group: "Suburb facts",
    usedFor: "Population fact row",
    paths: [
      "M7.5 19.5a4.5 4.5 0 0 1 9 0",
      "M2.5 17.5a3 3 0 0 1 5-2.2",
      "M21.5 17.5a3 3 0 0 0-5-2.2",
    ],
    circles: [
      [12, 8, 2.8],
      [5.5, 10.5, 2],
      [18.5, 10.5, 2],
    ],
  },
  // A globe: born in another country
  "born-overseas": {
    label: "Born overseas",
    group: "Suburb facts",
    usedFor: "Born overseas fact row",
    paths: [
      "M3.5 12h17",
      "M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z",
    ],
    circles: [[12, 12, 8.5]],
  },
  // A suitcase: recently arrived (a turned plane looked like a boot)
  "new-arrivals": {
    label: "New arrivals",
    group: "Suburb facts",
    usedFor: "New arrivals fact row (arrived in NZ in the last few years)",
    paths: [
      "M3.5 8h17v11.5h-17z",
      "M9 8V5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V8",
      "M8 8v11.5",
      "M16 8v11.5",
    ],
  },
  // A wallet: household income
  income: {
    label: "Household income",
    group: "Suburb facts",
    usedFor: "Household income fact row",
    paths: [
      "M16 7.5V5.5a1 1 0 0 0-1-1H5.5A1.5 1.5 0 0 0 4 6",
      "M4 6v12.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V9a1.5 1.5 0 0 0-1.5-1.5h-13A1.5 1.5 0 0 1 4 6",
      "M20 12h-3.5a1.75 1.75 0 0 0 0 3.5H20",
    ],
  },
  // An open book: education
  education: {
    label: "Education",
    group: "Suburb facts",
    usedFor: "Education fact row (qualifications)",
    paths: [
      "M12 6.5c-2-1.5-5-2-8.5-1.5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z",
      "M12 6.5v13",
    ],
  },
  // A key: owning or renting a home
  "own-rent": {
    label: "Own vs rent",
    group: "Suburb facts",
    usedFor: "Own vs rent fact row",
    paths: ["M10 14 19.5 4.5", "M16.5 7.5 19 10", "M14 10l2 2"],
    circles: [[7.5, 16.5, 3.5]],
  },
  // A house with three people in it: crowded homes
  crowded: {
    label: "Crowded homes",
    group: "Suburb facts",
    usedFor: "Crowded homes fact row",
    paths: [
      "M3.5 20.5V11L12 4l8.5 7v9.5z",
      "M7.5 18.5a1.5 1.5 0 0 1 3 0",
      "M10.5 18.5a1.5 1.5 0 0 1 3 0",
      "M13.5 18.5a1.5 1.5 0 0 1 3 0",
    ],
    dots: [
      [9, 14.3, 1.1],
      [12, 14.3, 1.1],
      [15, 14.3, 1.1],
    ],
  },
  // A bed: the rent of a 3-bedroom house
  bed: {
    label: "Bedrooms",
    group: "Suburb facts",
    usedFor: "3-bed rent, inside vs outside the zone",
    paths: [
      "M3 18.5v-12",
      "M3 14h18v4.5",
      "M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5",
    ],
    circles: [[7, 11.5, 1.8]],
  },

  // ---------------- Controls ----------------
  search: {
    label: "Search",
    group: "Controls",
    usedFor: "The search box",
    paths: ["M15 15l5.5 5.5"],
    circles: [[10.5, 10.5, 6]],
  },
  filter: {
    label: "Filters",
    group: "Controls",
    usedFor: "The filter chips' heading",
    paths: ["M3.5 5h17l-6.5 8v6l-4 2v-8z"],
  },
  info: {
    label: "More information",
    group: "Controls",
    usedFor: "The (i) tips next to facts",
    paths: ["M12 11v5.5"],
    circles: [[12, 12, 9]],
    dots: [[12, 7.8, 1.1]],
  },
  close: {
    label: "Close",
    group: "Controls",
    usedFor: "Close a panel or clear the search",
    paths: ["M6 6l12 12", "M18 6 6 18"],
  },
  // A person in a circle: the account menu when signed out
  account: {
    label: "Account",
    group: "Controls",
    usedFor: "The account button (top right) when you are signed out",
    paths: ["M6.2 18.4a7 7 0 0 1 11.6 0"],
    circles: [
      [12, 12, 9],
      [12, 10, 3.2],
    ],
  },
};

/** The marker colours the app uses today (MapMarker.css) */
export const MARKER_COLOURS = {
  school: "#188038",
  suburb: "#1a73e8",
} as const;
