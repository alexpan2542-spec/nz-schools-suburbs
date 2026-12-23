import type { Profile } from "../types/profile";

// Text from linkedin-draft.md (myagenda). Check it before the site goes public.
export const PROFILE: Profile = {
  name: "Alex Pan",
  headline: "Full-stack developer · Spatial data",
  location: "Hamilton, New Zealand",
  // Square, 320 × 320 px (shown at 104 px; 2× for sharp screens)
  portrait: "/portrait.jpg",
  about:
    "15+ years building web systems, including 10 years leading a development team " +
    "at a satellite technology company. Master of IT, University of Waikato. " +
    "I turn messy systems into simple, reliable ones.",
  links: [
    { label: "GitHub", href: "https://github.com/alexpan2542-spec" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/alex-pan-71b6533a4/",
    },
    // Add when ready: a PDF CV: put it in public/ and add { label: "CV (PDF)", href: "/alex-pan-cv.pdf" }
  ],
  jobs: [
    {
      role: "Software Developer Intern",
      company: "Pacala · NZ",
      years: "2026",
      highlight:
        "Offline-first PWA for farmers: local-first data layer, lean CI/CD",
    },
    {
      role: "Senior Developer / Team Lead",
      company: "Changguang Satellite Technology",
      years: "2015 – 2025",
      highlight:
        "Led a 10-person team building the satellite operations platform",
    },
    {
      role: "Senior Developer",
      company: "Isoftstone",
      years: "2010 – 2011",
      highlight: "Java device-management services for Lenovo LePad",
    },
    {
      role: "Java Developer",
      company: "Hi-Think Technology",
      years: "2006 – 2009",
      highlight: "Enterprise Java web applications",
    },
  ],
  education: [
    {
      degree: "Master of Information Technology",
      school: "University of Waikato",
      year: "2026",
    },
    {
      degree: "Master's, Computer Software and Theory",
      school: "Jilin University",
      year: "2015",
    },
    {
      degree: "BSc, Computer Science and Technology",
      school: "Jilin University",
      year: "2006",
    },
  ],
  skills: [
    "React",
    "TypeScript",
    "Java",
    "Python",
    "PostgreSQL",
    "PostGIS",
    "Spring Boot",
    "FastAPI",
    "Docker",
    "CI/CD",
  ],
};
