import { Link, useLocation, useParams } from "react-router-dom";
import { members } from "../data/members";
import { projects } from "../data/projects";
import NotFound from "./NotFound";
import "./ProjectDetails.css";

function ProjectDetails() {
  const { id } = useParams();
  const location = useLocation();
  const project = projects.find((item) => item.id === id);
  const backUrl = `/projects${location.search}`;

  if (!project) {
    return (
      <NotFound
        title="پروژه پیدا نشد"
        text="این پروژه وجود ندارد یا شناسه‌اش اشتباه است."
        backTo={backUrl}
        backLabel="بازگشت به پروژه‌ها"
        secondaryTo="/"
        secondaryLabel="بازگشت به خانه"
      />
    );
  }

  const builders = members.filter((member) =>
    project.members.includes(member.slug),
  );

  return (
    <main className="project-details">
      <Link className="project-details__back" to={backUrl}>
        بازگشت به پروژه‌ها
        <span className="project-details__back-icon" aria-hidden="true">
          ←
        </span>
      </Link>

      <article className="project-details__content">
        <h1 dir="auto">{project.title}</h1>

        {project.description.trim() && <p>{project.description}</p>}

        {project.image && (
          <img
            className="project-details__image"
            src={project.image}
            alt={project.title}
            loading="lazy"
          />
        )}

        {project.problem.trim() && (
          <section>
            <h2>مسئله</h2>
            <p>{project.problem}</p>
          </section>
        )}

        {project.solution.trim() && (
          <section>
            <h2>راه‌حل</h2>
            <p>{project.solution}</p>
          </section>
        )}

        {project.tools.length > 0 && (
          <section>
            <h2>ابزارها و تکنولوژی‌ها</h2>
            <ul className="project-details__tools">
              {project.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </section>
        )}

        {project.lessonsLearned.trim() && (
          <section>
            <h2>آموخته‌ها</h2>
            <p>{project.lessonsLearned}</p>
          </section>
        )}

        {builders.length > 0 && (
          <section>
            <h2>توسعه‌دهندگان</h2>
            <ul className="project-details__builders">
              {builders.map((member) => (
                <li key={member.slug}>
                  <Link to={`/team/${member.slug}`}>{member.name}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(project.github || project.liveUrl) && (
          <div className="project-details__links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                مشاهده وب‌سایت
              </a>
            )}
          </div>
        )}
      </article>
    </main>
  );
}

export default ProjectDetails;
