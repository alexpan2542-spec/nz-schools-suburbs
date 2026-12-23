import "./ProjectCard.css";
import ProjectLink from "./ProjectLink";
import ProjectPreview from "./ProjectPreview";
import type { Project } from "../types/projects";

const STATUS_LABELS: Record<Project["status"], string> = {
  live: "Live",
  building: "In progress",
  planned: "Planned",
};

type ProjectCardProps = { project: Project };

/** One project: preview card on the left, details and links on the right */
export default function ProjectCard({ project }: ProjectCardProps) {
  const { appUrl, githubUrl } = project;
  const isExternal = appUrl !== null && !appUrl.startsWith("/");
  const titleId = `project-${project.id}`;

  return (
    <article className="project" aria-labelledby={titleId}>
      {/* The preview is a second link to the app, so it's hidden from screen
          readers and the keyboard: the "Open app" button is the real one. */}
      {appUrl ? (
        <ProjectLink href={appUrl} className="project__preview" decorative>
          <ProjectPreview project={project} />
        </ProjectLink>
      ) : (
        <div className="project__preview">
          <ProjectPreview project={project} />
        </div>
      )}

      <div className="project__info">
        <span className={`project__status is-${project.status}`}>
          {STATUS_LABELS[project.status]}
        </span>
        <h2 id={titleId} className="project__name">
          {project.name}
        </h2>
        <p className="project__tagline">{project.tagline}</p>
        <p className="project__summary">{project.summary}</p>

        <ul className="project__features">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <ul className="project__tech" aria-label="Built with">
          {project.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="project__actions">
          {appUrl && (
            <ProjectLink href={appUrl} className="project__button is-primary">
              Open app {isExternal ? "↗" : "→"}
            </ProjectLink>
          )}
          {githubUrl && (
            <ProjectLink href={githubUrl} className="project__button">
              GitHub ↗
            </ProjectLink>
          )}
        </div>
      </div>
    </article>
  );
}
