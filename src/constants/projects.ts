import type { Project } from "../types/projects";

/** The showcase list, newest first. A new app = one new entry here. */
export const PROJECTS: Project[] = [
  {
    id: "schools-suburbs",
    name: "NZ Schools & Suburbs",
    tagline: "Find the right suburb and school for your kids in NZ",
    summary:
      "When I moved to New Zealand with my two kids, I didn't know which suburb to " +
      "rent in, or which school would suit my daughter. The answers were spread " +
      "across many government websites. This app brings that official open data " +
      "together on one map, to help parents who are new to NZ, like I was.",
    features: [
      "Search 67 districts, 2,159 suburbs and 2,561 schools in the browser",
      "School zones, including upcoming zones",
      "Median rent by suburb, house type and bedrooms (MBIE bond data)",
    ],
    tech: [
      "React",
      "TypeScript",
      "Leaflet",
      "FastAPI",
      "PostgreSQL + PostGIS",
      "Python ETL",
    ],
    status: "building",
    image: null,
    appUrl: "/schools-suburbs",
    // The repo is private until the README is ready
    githubUrl: null,
  },
  {
    id: "kiwitrail",
    name: "KiwiTrail",
    tagline: "Find tracks, huts and campsites across NZ",
    summary:
      "Discover outdoor places from DOC open data. Search by region, read track details, " +
      "and see elevation profiles built from the NZ 8 m DEM.",
    features: [
      "DOC tracks, huts and campsites, searchable by region",
      "Elevation profiles from the NZ 8 m DEM",
      "Links to MetService forecasts and Google Maps directions",
    ],
    tech: [
      "React",
      "FastAPI",
      "PostgreSQL + PostGIS",
      "Docker",
      "DigitalOcean",
      "Vercel",
    ],
    status: "live",
    image: "/projects/kiwitrail.png",
    appUrl: "https://kiwitrail.vercel.app/",
    githubUrl: "https://github.com/alexpan2542-spec/kiwitrail",
  },
];
