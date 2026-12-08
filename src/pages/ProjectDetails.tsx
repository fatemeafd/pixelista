import { useTranslation } from "react-i18next";
import { Link, useLocation, useParams } from "react-router-dom";
import { members } from "../data/members";
import { projects } from "../data/projects";
import NotFound from "./NotFound";
import "./ProjectDetails.css";

function ProjectDetails() {
  const { t } = useTranslation();
  const { id } = useParams();
  const location = useLocation();
  const project = projects.find((item) => item.id === id);
  const backUrl = `/projects${location.search}`;

  if (!project) {
    return (
      <NotFound
        title={t("projectDetails.notFoundTitle")}
        text={t("projectDetails.notFoundText")}
        backTo={backUrl}
        backLabel={t("projectDetails.backToProjects")}
        secondaryTo="/"
        secondaryLabel={t("projectDetails.backToHome")}
      />
    );
  }

  const projectTitle = t(`projects.items.${project.id}.title`, {
    defaultValue: project.title,
  });

  const projectDescription = t(`projects.items.${project.id}.description`, {
    defaultValue: project.description,
  });

  const projectProblem = t(`projects.items.${project.id}.problem`, {
    defaultValue: project.problem,
  });

  const projectSolution = t(`projects.items.${project.id}.solution`, {
    defaultValue: project.solution,
  });

  const projectLessonsLearned = t(
    `projects.items.${project.id}.lessonsLearned`,
    {
      defaultValue: project.lessonsLearned,
    },
  );

  const builders = members.filter((member) =>
    project.members.includes(member.slug),
  );
  return (
    <main className="project-details">
      <Link className="project-details__back" to={backUrl}>
        {t("projectDetails.backToProjects")}
        <span className="project-details__back-icon" aria-hidden="true">
          {document.documentElement.dir === "rtl" ? "→" : "←"}
        </span>
      </Link>

      <article className="project-details__content">
        <h1 dir="auto">{projectTitle}</h1>

        {projectDescription.trim() && <p>{projectDescription}</p>}

        {project.image && (
          <img
            className="project-details__image"
            src={project.image}
            alt={projectTitle}
            loading="lazy"
          />
        )}

        {projectProblem.trim() && (
          <section>
            <h2>{t("projectDetails.problem")}</h2>
            <p>{projectProblem}</p>
          </section>
        )}
        {projectSolution.trim() && (
          <section>
            <h2>{t("projectDetails.solution")}</h2>
            <p>{projectSolution}</p>
          </section>
        )}

        {project.tools.length > 0 && (
          <section>
            <h2>{t("projectDetails.tools")}</h2>
            <ul className="project-details__tools">
              {project.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </section>
        )}

        {projectLessonsLearned.trim() && (
          <section>
            <h2>{t("projectDetails.lessonsLearned")}</h2>
            <p>{projectLessonsLearned}</p>
          </section>
        )}

        {builders.length > 0 && (
          <section>
            <h2>{t("projectDetails.developers")}</h2>
            <ul className="project-details__builders">
              {builders.map((member) => (
                <li key={member.slug}>
                  <Link to={`/team/${member.slug}`}>
                    {t(`members.${member.slug}.name`, {
                      defaultValue: member.name,
                    })}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(project.github || project.liveUrl) && (
          <div className="project-details__links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer">
                {t("common.github")}
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                {t("projectDetails.viewWebsite")}
              </a>
            )}
          </div>
        )}
      </article>
    </main>
  );
}

export default ProjectDetails;
