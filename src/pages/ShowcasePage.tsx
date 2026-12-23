import "./ShowcasePage.css";
import ProfilePanel from "../components/ProfilePanel";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS } from "../constants/projects";

/**
 * Home page (route /): my CV on the left, the project list on the right.
 * Each project row: preview on the left, info on the right.
 */
export default function ShowcasePage() {
  return (
    <div className="showcase">
      <title>GIS apps · Alex Pan</title>

      <div className="showcase__layout">
        <ProfilePanel />

        <main className="showcase__main">
          <header className="showcase__header">
            <p className="showcase__eyebrow">Portfolio</p>
            <h1 className="showcase__title">
              GIS apps built on New Zealand open data
            </h1>
            <p className="showcase__intro">
              New Zealand shares a lot of excellent open data: school zones,
              rents, tracks, huts and much more. But much of it comes as raw
              files or scattered web pages, which aren&rsquo;t easy for ordinary
              people to use. I have a background in GIS, so I build simple web
              apps that turn this data into maps anyone can use, for Kiwis and
              for people who are new here.
            </p>
            <p className="showcase__open">
              Open to full-stack and GIS developer roles in NZ.
            </p>
          </header>

          <div className="showcase__list">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}

            <section className="showcase__more">
              <h2>More on the way</h2>
              <p>New apps will appear here as they are built.</p>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
