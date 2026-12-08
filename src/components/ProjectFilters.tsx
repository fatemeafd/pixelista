import { members } from "../data/members";
import { useTranslation } from "react-i18next";
import type { ProjectFilterValues } from "../utils/filterProjects";
import "./ProjectFilters.css";

type ProjectFiltersProps = {
  filters: ProjectFilterValues;
  tags: string[];
  onChange: (filters: ProjectFilterValues) => void;
};

function ProjectFilters({ filters, tags, onChange }: ProjectFiltersProps) {
  const { t } = useTranslation();
  const hasActiveFilters = Boolean(filters.q || filters.member || filters.tag);

  return (
    <section
      className="project-filters"
      aria-label={t("projectFilters.sectionLabel")}
    >
      <div className="project-filters__field">
        <label htmlFor="project-search">{t("projectFilters.search")}</label>
        <input
          id="project-search"
          type="search"
          dir="auto"
          value={filters.q}
          placeholder={t("projectFilters.searchPlaceholder")}
          onChange={(e) => onChange({ ...filters, q: e.target.value })}
        />
      </div>
      <div className="project-filters__field">
        <label htmlFor="project-member">{t("projectFilters.member")}</label>
        <select
          id="project-member"
          value={filters.member}
          onChange={(e) => onChange({ ...filters, member: e.target.value })}
        >
          <option value="">{t("projectFilters.allMembers")}</option>
          {filters.member &&
            !members.some((member) => member.slug === filters.member) && (
              <option value={filters.member}>
                {t("projectFilters.invalidMember")} {filters.member}
              </option>
            )}
          {members.map((member) => (
            <option key={member.slug} value={member.slug}>
              {t(`members.${member.slug}.name`, {
                defaultValue: member.name,
              })}
            </option>
          ))}
        </select>
      </div>
      <div className="project-filters__field">
        <label htmlFor="project-tag">{t("projectFilters.tag")}</label>
        <select
          id="project-tag"
          value={filters.tag}
          onChange={(e) => onChange({ ...filters, tag: e.target.value })}
        >
          <option value="">{t("projectFilters.allTags")}</option>
          {filters.tag && !tags.includes(filters.tag) && (
            <option value={filters.tag}>
              {t("projectFilters.invalidTag")} {filters.tag}
            </option>
          )}
          {tags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>
      <button
        type="button"
        className="project-filters__clear"
        disabled={!hasActiveFilters}
        onClick={() => onChange({ q: "", member: "", tag: "" })}
      >
        {t("projectFilters.clear")}
      </button>
    </section>
  );
}

export default ProjectFilters;
