import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { members } from "../data/members";
import type { Project } from "../types/project";
import "./ProjectCard.css";

type ProjectCardProps = {
  project: Project;
};

const MAX_VISIBLE_TAGS = 2;

function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useTranslation();
  const builders = members.filter((member) =>
    project.members.includes(member.slug),
  );
  const navigate = useNavigate();
  const location = useLocation();
  const detailsPath = `/projects/${project.id}${location.search}`;
  const visibleTags = project.tags.slice(0, MAX_VISIBLE_TAGS);
  const hiddenTags = project.tags.slice(MAX_VISIBLE_TAGS);

  return (
    <article className="project-card" onClick={() => navigate(detailsPath)}>
      {project.image && (
        <img
          className="project-card__image"
          src={project.image}
          alt={project.title}
          loading="lazy"
        />
      )}

       <h2
          title={t(`projects.items.${project.id}.title`, {
         defaultValue: project.title,
          })}
        >
         {t(`projects.items.${project.id}.title`, {
         defaultValue: project.title,
         })}
     </h2>
      <p
        className="project-card__description"
        title={t(`projects.items.${project.id}.description`, {
        defaultValue: project.description,
        })}
       >
        {t(`projects.items.${project.id}.description`, {
         defaultValue: project.description,
        })}
      </p>

      <ul
        className="project-card__tags"
        aria-label={t("projectCard.tags")}
      >
        {visibleTags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
        {hiddenTags.length > 0 && (
          <li
            className="project-card__tags-more"
            title={hiddenTags.join("، ")}
          >
            +{hiddenTags.length}
          </li>
        )}
      </ul>

            {builders.length > 0 && (
            <p className="project-card__members">
            {t("projectCard.members")}{" "}
            {builders.map((member, index) => (
            <span key={member.slug}>
              {index > 0 && "، "}
              <Link
                className="project-card__member-link"
                to={`/team/${member.slug}`}
                onClick={(event) => event.stopPropagation()}
              >
                {t(`members.${member.slug}.name`, {
                     defaultValue: member.name,
                })}
              </Link>
            </span>
          ))}
        </p>
      )}

      <Link
        className="project-card__link"
        to={detailsPath}
        aria-label={`${t("projectCard.viewProjectDetails")} ${project.title}`}
        onClick={(event) => event.stopPropagation()}
      >
        {t("projectCard.viewDetails")}
      </Link>
    </article>
  );
}

export default ProjectCard;
