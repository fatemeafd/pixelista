import { describe, expect, it } from "vitest";
import { projects } from "../data/projects";
import { filterProjects } from "./filterProjects";

function search(q: string, member = "", tag = "") {
  return filterProjects(projects, { q, member, tag }).map(
    (project) => project.id,
  );
}

describe("Bilingual project search", () => {
  it("finds projects by English translated title", () => {
    expect(search("Orange")).toContain("tracer-bullet");
  });

  it("finds projects by Persian title", () => {
    expect(search("پرتقال")).toContain("tracer-bullet");
  });

  it("finds projects by translated English description", () => {
    expect(search("online supermarket")).toContain("tracer-bullet");
  });

  it("finds projects by English member name", () => {
    expect(search("Elena Momeni")).toContain("tracer-bullet");
  });

  it("finds projects by Persian member name", () => {
    expect(search("النا")).toContain("tracer-bullet");
  });

  it("supports mixed-language queries", () => {
    expect(search("React النا")).toContain("tracer-bullet");
  });

  it("combines translated search with member filters", () => {
    expect(search("Orange", "elena")).toContain("tracer-bullet");
  });

  it("respects incompatible member filters", () => {
    expect(search("Orange", "kimia")).not.toContain("tracer-bullet");
  });

  it("returns no results for unrelated queries", () => {
    expect(search("banana")).toEqual([]);
  });

  it("finds Pixelista by its Persian name", () => {
    expect(search("پیکسلیستا")).toContain("pixelista");
  });

  it("supports alternative Persian project spellings", () => {
    expect(search("پیکسلستا")).toContain("pixelista");
  });

  it("finds compact Persian project aliases", () => {
    expect(search("تمیز مارکت")).toContain("clean-market");
  });

  it("finds compact Orange Market aliases", () => {
    expect(search("فروشگاهپرتقال")).toContain("tracer-bullet");
  });

  it("finds Freshio by its Persian name", () => {
    expect(search("فرشیو")).toContain("Freshio");
  });

  it("includes Freshio in the Frontend category", () => {
    expect(search("", "", "Frontend")).toContain("Freshio");
  });

  it("includes Freshio in the E-commerce category", () => {
    expect(search("", "", "E-commerce")).toContain("Freshio");
  });
});
