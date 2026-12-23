import type { Project } from "../types/projects";

/** The showcase list, newest first. A new app = one new entry here. */
export const PROJECTS: Project[] = [
  {
    id: "schools-suburbs",
    name: "I am new here",
    tagline: "Local answers for students and families new to NZ",
    summary:
      "Built on NZ open data for people who have just arrived. It answers local " +
      "questions that are hard to find with a web search: which school zone a street " +
      "is in, and what renters really pay in each suburb.",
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
