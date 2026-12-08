import { useId, useState } from "react";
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
  const [tagsOpen, setTagsOpen] = useState(false);
  const [tagsHovered, setTagsHovered] = useState(false);
  const tagsPopupId = useId();
  const showTags = tagsOpen || tagsHovered;

  const builders = members.filter((member) =>
    project.members.includes(member.slug),
  );

  const navigate = useNavigate();
  const location = useLocation();
  const detailsPath = `/projects/${project.id}${location.search}`;
  const visibleTags = project.tags.slice(0, MAX_VISIBLE_TAGS);
  const hiddenTags = project.tags.slice(MAX_VISIBLE_TAGS);

  const projectTitle = t(`projects.items.${project.id}.title`, {
    defaultValue: project.title,
  });

  const projectDescription = t(
    `projects.items.${project.id}.description`,
    { defaultValue: project.description },
  );

  return (
    <article
      className="project-card"
      onClick={() => navigate(detailsPath)}
    >
      {project.image && (
        <img
          className={`project-card__image project-card__image--${project.id}`}
          src={project.image}
          alt={projectTitle}
          loading="lazy"
        />
      )}

      <h2 dir="auto" title={projectTitle}>
        {projectTitle}
      </h2>

      <p
        dir="auto"
        className="project-card__description"
        title={projectDescription}
      >
        {projectDescription}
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
            onClick={(event) => event.stopPropagation()}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") {
                setTagsHovered(true);
              }
            }}
            onPointerLeave={() => setTagsHovered(false)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setTagsOpen(false);
                setTagsHovered(false);
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setTagsOpen(false);
                setTagsHovered(false);
              }
            }}
          >
            <button
              type="button"
              className="project-card__tags-trigger"
              dir="ltr"
              aria-label={t("projectCard.showMoreTags", {
                count: hiddenTags.length,
              })}
              aria-expanded={showTags}
              aria-controls={tagsPopupId}
              onClick={() => {
                setTagsOpen(!showTags);
                setTagsHovered(false);
              }}
            >
              +{hiddenTags.length}
            </button>

            <span
              id={tagsPopupId}
              className="project-card__tags-popup"
              dir="auto"
              hidden={!showTags}
            >
              {hiddenTags.join("، ")}
            </span>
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
        aria-label={`${t("projectCard.viewProjectDetails")} ${projectTitle}`}
        onClick={(event) => event.stopPropagation()}
      >
        {t("projectCard.viewDetails")}
      </Link>
    </article>
  );
}

export default ProjectCard;
