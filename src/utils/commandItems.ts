
import { projects } from "../data/projects";
import { members } from "../data/members";
import { matchesSearch } from "./matchesSearch";
import {
  getSearchTranslations,
  getProjectSearchTranslations,
  getMemberSearchTranslations,
} from "./searchTranslations";

export type CommandCategory = "صفحه" | "پروژه" | "عضو تیم";

export type CommandItem = {
  id: string;
  title: string;
  category: CommandCategory;
  path: string;
  keywords: string[];
};

export const commandItems: CommandItem[] = [
  {
    id: "page-projects",
    title: "پروژه‌ها",
    category: "صفحه",
    path: "/projects",
    keywords: [
      "projects",
      "نمونه کار",
      ...getSearchTranslations("header.projects"),
    ],
  },
  {
    id: "page-team",
    title: "اعضای تیم",
    category: "صفحه",
    path: "/team",
    keywords: [
      "team",
      "members",
      "اعضا",
      ...getSearchTranslations("header.team"),
    ],
  },
  ...projects.map<CommandItem>((project) => ({
    id: `project-${project.id}`,
    title: project.title,
    category: "پروژه",
    path: `/projects/${project.id}`,
    keywords: [
      project.description,
      ...project.tags,
      ...project.tools,
      ...getProjectSearchTranslations(project.id),
    ],
  })),
  ...members.map<CommandItem>((member) => ({
    id: `member-${member.slug}`,
    title: member.name,
    category: "عضو تیم",
    path: `/team/${member.slug}`,
    keywords: [
      member.slug,
      member.role,
      ...member.skills,
      ...getMemberSearchTranslations(member.slug),
    ],
  })),
];

export function searchCommands(query: string): CommandItem[] {
  return commandItems.filter((item) =>
    matchesSearch(
      [item.title, item.category, ...item.keywords].join(" "),
      query,
    ),
  );
}
