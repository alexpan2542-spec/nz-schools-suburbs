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
    status: "live",
    image: "/projects/schools-suburbs.jpg",
    appUrl: "/schools-suburbs",
    githubUrl: "https://github.com/alexpan2542-spec/nz-schools-suburbs",
  },
  {
    id: "kiwitrail",
    name: "KiwiTrail",
    tagline: "Find tracks, huts and campsites across NZ",
    summary:
      "Discover outdoor places from DOC open data on one map. Search as you type, " +
      "filter, read each place's details with credited photos, and see a track in 3D.",
    features: [
      "1,349 tracks, 929 huts and 312 campsites, clustered on the map",
      "Typo-tolerant search over 45,000 NZ place names",
      "Sign in with Google to save, like and comment",
    ],
    tech: [
      "React",
      "TypeScript",
      "Leaflet",
      "MapLibre GL",
      "FastAPI",
      "PostgreSQL + PostGIS",
      "Docker",
      "GitHub Actions",
    ],
    status: "live",
    image: "/projects/kiwitrail.jpg",
    appUrl: "https://kiwitrail.vercel.app/",
    githubUrl: "https://github.com/alexpan2542-spec/kiwitrail-frontend",
  },
];
