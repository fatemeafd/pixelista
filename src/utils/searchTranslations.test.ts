
import { describe, expect, it } from "vitest";
import {
  getSearchTranslations,
  getMemberNameTranslations,
  getMemberSearchTranslations,
  getProjectSearchTranslations,
} from "./searchTranslations";

describe("Search translations", () => {
  it("returns translations from both languages", () => {
    expect(getMemberNameTranslations("elena")).toEqual([
      "النا مومنی",
      "Elena Momeni",
    ]);
  });

  it("ignores missing translation keys", () => {
    expect(getSearchTranslations("unknown.key")).toEqual([]);
  });

  it("ignores non-string translation objects", () => {
    expect(getSearchTranslations("members")).toEqual([]);
  });

  it("handles unknown projects", () => {
    expect(getProjectSearchTranslations("unknown")).toEqual([]);
  });

  it("includes member roles for command search", () => {
    expect(getMemberSearchTranslations("fateme")).toContain(
      "Software Test Engineer",
    );
  });

  it("excludes member roles from name-only translations", () => {
    expect(getMemberNameTranslations("fateme")).not.toContain(
      "Software Test Engineer",
    );
  });
});
