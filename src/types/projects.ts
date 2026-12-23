/** One project card on the showcase page */
export type Project = {
  id: string;
  name: string;
  /** One line under the name */
  tagline: string;
  /** Two or three sentences: what it does and for whom */
  summary: string;
  features: string[];
  tech: string[];
  status: "live" | "building" | "planned";
  /** Screenshot in public/ (e.g. "/projects/kiwitrail.png"); null = drawn placeholder */
  image: string | null;
  /** Starts with "/" = a page in this app; otherwise a full URL to another site */
  appUrl: string | null;
  githubUrl: string | null;
};
