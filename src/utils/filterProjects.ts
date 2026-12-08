import type { Project } from "../types/project";
import { members } from "../data/members";
import { matchesSearch } from "./matchesSearch";
import {
  getProjectSearchTranslations,
  getMemberNameTranslations,
} from "./searchTranslations";

export type ProjectFilterValues = {
  q: string;
  member: string;
  tag: string;
};

export function filterProjects(
  projects: Project[],
  filters: ProjectFilterValues,
): Project[] {
  return projects.filter((project) => {
    const builders = members.filter((member) =>
      project.members.includes(member.slug),
    );

    const searchableText = [
      project.title,
      project.description,
      project.problem,
      project.solution,
      project.lessonsLearned,
      ...project.tools,
      ...project.tags,
      ...project.members,
      ...builders.map((member) => member.name),
      ...getProjectSearchTranslations(project.id),
      ...builders.flatMap((member) => getMemberNameTranslations(member.slug)),
    ].join(" ");

    const matchesQuery = matchesSearch(searchableText, filters.q);

    const matchesMember =
      !filters.member || project.members.includes(filters.member);

    const matchesTag = !filters.tag || project.tags.includes(filters.tag);

    return matchesQuery && matchesMember && matchesTag;
  });
}
