# NZ Schools & Suburbs

A map for families who are new to New Zealand: compare schools, school zones, rent and
suburb facts in one place.

**Live:** https://alexpan-nz.vercel.app/schools-suburbs ·
**API:** [nz-data-backend](https://github.com/alexpan2542-spec/nz-data-backend)

[![CI](https://github.com/alexpan2542-spec/nz-schools-suburbs/actions/workflows/ci.yml/badge.svg)](https://github.com/alexpan2542-spec/nz-schools-suburbs/actions/workflows/ci.yml)

![NZ Schools & Suburbs: Hillcrest High School's facts, school markers and typical rents in Hamilton](docs/screenshot.jpg)

## Why

New families usually ask three things at once: *which schools can my children go to,
what are they like, and what does it cost to live near them?* The answers sit on
different government websites. This app puts them on one map.

## What it does

- **Schools on the map:** about 2,560 open schools, labelled with the years they teach,
  with quick filters for primary, intermediate and high schools, and each school's
  **enrolment zone** (about 1,300 schools have one).
- **School facts:** Equity Index, roll over the years, ethnic mix, NCEA results, ERO
  report links, and how many local children attend. Every number has a short
  "how we got this" note.
- **Suburbs:** typical weekly rent (by number of bedrooms), and census facts such as
  population, household income, people born overseas and new arrivals.
- **One search box** for cities, about 2,160 suburbs and schools.
- **Sign in with Google** to keep your recent searches (built; not switched on on the
  live site yet).

## Tech

React 19 · TypeScript · Vite · React Router · Leaflet (react-leaflet) · oxlint ·
GitHub Actions (lint + build) · Vercel

The backend is a separate repo, [nz-data-backend](https://github.com/alexpan2542-spec/nz-data-backend)
(FastAPI, PostgreSQL + PostGIS, Docker), shared with my other app,
[KiwiTrail](https://github.com/alexpan2542-spec/kiwitrail-frontend).

## How it works

```
Browser ──> Vercel (this React app)
              │  /api/*  (rewrite in vercel.json)
              v
            api.kiwitrail.com ──> FastAPI ──> PostgreSQL + PostGIS
```

The data is imported and joined in the backend (for example, rent by Statistical
Area 2, and census numbers summed up to suburbs and school zones), so the app only
asks for what one screen needs. The app calls relative URLs (`/api/...`): Vite's proxy
sends them to the local API in development, and a Vercel rewrite sends them to the live
API.

The home page, [alexpan-nz.vercel.app](https://alexpan-nz.vercel.app), is my portfolio
page that links my projects; the app itself is at `/schools-suburbs`.

## Run it locally

You need Node 26 and the backend running on port 8001 (see its README).

```bash
npm install
cp .env.example .env.local   # optional: a Google client ID for sign-in
npm run dev                  # http://localhost:5173/schools-suburbs
```

Checks (the same as CI): `npm run lint` and `npm run build`.

## Data and credits

| Source | What |
|---|---|
| [Ministry of Education](https://www.educationcounts.govt.nz) | school directory, enrolment zones, school rolls, Equity Index groups |
| [NZQA](https://www.nzqa.govt.nz) | NCEA results |
| [Education Review Office](https://www.ero.govt.nz) | links to school reports |
| [Stats NZ](https://www.stats.govt.nz) | 2023 Census, suburb and area boundaries |
| [MBIE Tenancy Services](https://www.tenancy.govt.nz) | rental bond data (typical rents) |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors | the street map (ODbL) |

Government data is used under each source's licence, which is CC BY 4.0 for most of
it. The numbers in the app are summaries; check the source before making decisions.

## Licence

The code is under the [MIT licence](LICENSE). The data keeps its own licences
(see above).
