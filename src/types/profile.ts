/** The CV panel on the left of the showcase page */
export type Job = {
  role: string;
  company: string;
  /** e.g. "2015 – 2025" */
  years: string;
  /** One short line: the main thing done there */
  highlight: string;
};

export type Study = {
  degree: string;
  school: string;
  year: string;
};

export type ProfileLink = { label: string; href: string };

export type Profile = {
  name: string;
  headline: string;
  location: string;
  /** Photo in public/ (e.g. "/portrait.jpg"); null = initials in a circle */
  portrait: string | null;
  about: string;
  /** GitHub, LinkedIn, CV PDF… (only add what should be public) */
  links: ProfileLink[];
  jobs: Job[];
  education: Study[];
  skills: string[];
};
