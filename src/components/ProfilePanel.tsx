import "./ProfilePanel.css";
import { PROFILE } from "../constants/profile";

/** "Alex Pan" → "AP", shown until there is a photo */
function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/** Left column of the showcase page: photo, short CV and links */
export default function ProfilePanel() {
  const {
    name,
    headline,
    location,
    portrait,
    about,
    links,
    jobs,
    education,
    skills,
  } = PROFILE;

  return (
    <aside className="profile" aria-label="About me">
      <div className="profile__intro">
        {portrait ? (
          <img className="profile__portrait" src={portrait} alt={name} />
        ) : (
          <div className="profile__portrait is-initials" aria-hidden>
            {initials(name)}
          </div>
        )}
        <h2 className="profile__name">{name}</h2>
        <p className="profile__headline">{headline}</p>
        <p className="profile__location">{location}</p>
      </div>

      <p className="profile__about">{about}</p>

      {links.length > 0 && (
        <ul className="profile__links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.label} ↗
              </a>
            </li>
          ))}
        </ul>
      )}

      <section className="profile__section">
        <h3>Experience</h3>
        <ol className="profile__timeline">
          {jobs.map((job) => (
            <li key={`${job.company}-${job.years}`}>
              <div className="profile__row">
                <strong>{job.role}</strong>
                <span className="profile__years">{job.years}</span>
              </div>
              <div className="profile__place">{job.company}</div>
              <div className="profile__note">{job.highlight}</div>
            </li>
          ))}
        </ol>
      </section>

      <section className="profile__section">
        <h3>Education</h3>
        <ul className="profile__plain">
          {education.map((study) => (
            <li key={study.degree}>
              <div className="profile__row">
                <strong>{study.degree}</strong>
                <span className="profile__years">{study.year}</span>
              </div>
              <div className="profile__place">{study.school}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="profile__section">
        <h3>Skills</h3>
        <ul className="profile__skills">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
