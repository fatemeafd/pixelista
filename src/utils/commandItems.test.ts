
import { describe, expect, it } from "vitest";
import { commandItems, searchCommands } from "./commandItems";

function search(query: string) {
  return searchCommands(query).map((item) => item.id);
}

describe("Bilingual command search", () => {
  it("returns all commands for an empty query", () => {
    expect(searchCommands("")).toEqual(commandItems);
  });

  it("finds the projects page in English", () => {
    expect(search("Projects")).toContain("page-projects");
  });

  it("finds the projects page in Persian", () => {
    expect(search("پروژه‌ها")).toContain("page-projects");
  });

  it("finds translated English project titles", () => {
    expect(search("Orange")).toContain("project-tracer-bullet");
  });

  it("finds Persian project titles", () => {
    expect(search("پرتقال")).toContain("project-tracer-bullet");
  });

  it("finds English member names", () => {
    expect(search("Elena Momeni")).toContain("member-elena");
  });

  it("finds Persian member names", () => {
    expect(search("النا")).toContain("member-elena");
  });

  it("normalizes Arabic character variants", () => {
    expect(search("كيميا")).toContain("member-kimia");
  });

  it("finds translated member roles", () => {
    expect(search("Software Test Engineer")).toContain("member-fateme");
  });

  it("returns no results for unrelated queries", () => {
    expect(search("banana")).toEqual([]);
  });


  it("finds Pixelista by its Persian name", () => {
    expect(search("پیکسلیستا")).toContain("project-pixelista");
  });

  it("finds alternative Persian project spellings", () => {
    expect(search("پیکسلستا")).toContain("project-pixelista");
  });

  it("finds compact Persian project aliases", () => {
    expect(search("فروشگاهتمیز")).toContain("project-clean-code");
  });

  it("finds compact Orange Market aliases", () => {
    expect(search("فروشگاهپرتقال")).toContain("project-tracer-bullet");
  });

  it("finds Freshio by its Persian name", () => {
    expect(search("فرشیو")).toContain("project-Freshio");
  });

});
