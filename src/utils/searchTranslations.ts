
import en from "../i18n/en.json";
import fa from "../i18n/fa.json";

const projectSearchAliases: Record<string, string[]> = {
  pixelista: ["پیکسلیستا", "پیکسلستا", "Pixelistas"],
  "clean-code": ["فروشگاه تمیز", "تمیز مارکت", "Clean Market"],
  "tracer-bullet": ["فروشگاه پرتقال", "Orange Market"],
  "digikala-website": ["دیجی کالا", "Digikala", "DigiKala"],
  "Dastresi-website-JS-project": ["فروشگاه دسترسی", "Dastrasi"],
  "least-surprise": ["فروشگاه کمترین شگفتی", "Least Surprise"],
  Freshio: ["فرشیو", "فرشيو", "فروشگاه فرشیو"],
};

function getTranslation(
  resource: unknown,
  path: string,
): string {
  let value = resource;

  for (const key of path.split(".")) {
    if (
      typeof value !== "object" ||
      value === null ||
      !Object.prototype.hasOwnProperty.call(value, key)
    ) {
      return "";
    }

    value = (value as Record<string, unknown>)[key];
  }

  return typeof value === "string" ? value : "";
}

export function getSearchTranslations(path: string): string[] {
  return [
    getTranslation(fa, path),
    getTranslation(en, path),
  ].filter(Boolean);
}

export function getProjectSearchTranslations(
  projectId: string,
): string[] {
  const fields = [
    "title",
    "description",
    "problem",
    "solution",
    "lessonsLearned",
  ];

  return [
    ...fields.flatMap((field) =>
      getSearchTranslations(`projects.items.${projectId}.${field}`),
    ),
    ...(projectSearchAliases[projectId] ?? []),
  ];
}

export function getMemberNameTranslations(
  memberSlug: string,
): string[] {
  return getSearchTranslations(`members.${memberSlug}.name`);
}

export function getMemberSearchTranslations(
  memberSlug: string,
): string[] {
  return [
    ...getMemberNameTranslations(memberSlug),
    ...getSearchTranslations(`members.${memberSlug}.role`),
  ];
}
