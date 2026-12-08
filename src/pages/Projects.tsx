import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ProjectCard from "../components/ProjectCard";
import ProjectFilters from "../components/ProjectFilters";
import { projects } from "../data/projects";
import {
  filterProjects,
  type ProjectFilterValues,
} from "../utils/filterProjects";
import "./Projects.css";

const tags = [...new Set(projects.flatMap((project) => project.tags))].sort();

function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useTranslation();
  const filters: ProjectFilterValues = {
    q: searchParams.get("q") ?? "",
    member: searchParams.get("member") ?? "",
    tag: searchParams.get("tag") ?? "",
  };

  function updateFilters(next: ProjectFilterValues) {
    const params = new URLSearchParams(searchParams);

    for (const key of ["q", "member", "tag"] as const) {
      if (next[key]) {
        params.set(key, next[key]);
      } else {
        params.delete(key);
      }
    }

    const onlySearchChanged =
      next.q !== filters.q &&
      next.member === filters.member &&
      next.tag === filters.tag;

    const isClearingFilters =
      next.q === "" && next.member === "" && next.tag === "";

    if (params.toString() !== searchParams.toString()) {
      setSearchParams(params, {
        replace: onlySearchChanged && filters.q !== "" && !isClearingFilters,
      });
    }
  }

  const results = filterProjects(projects, filters);

  return (
    <main className="projects-page">
      <h1>{t("projects.title")}</h1>
       <p className="projects-page__intro">
         {t("projects.description")}
      </p>
      <ProjectFilters filters={filters} tags={tags} onChange={updateFilters} />
      <p className="projects-page__count" role="status">
         {t("projects.count", {
          results: results.length,
          total: projects.length,
         })}
      </p>
      {results.length === 0 ? (
        <div className="projects-page__empty">
           <h2>{t("projects.emptyTitle")}</h2>
           <p>{t("projects.emptyDescription")}</p>
          <button
            type="button"
            className="project-filters__clear"
            onClick={() => updateFilters({ q: "", member: "", tag: "" })}
          >
            {t("projectFilters.clear")}
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {results.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </main>
  );
}

export default Projects;
