
import { describe, expect, it } from "vitest";
import type { Member } from "../types/member";
import {
  filterMembers,
  parseAvailabilityFilter,
} from "./filterMembers";

function createMember(
  slug: string,
  available: boolean,
): Member {
  return {
    slug,
    available,
    name: slug,
    role: "",
    skills: [],
    image: "",
    bio: "",
    github: "",
    linkedin: "",
    resume: "",
    education: [],
    email: "",
    projects: [],
    posts: [],
  };
}

const members = [
  createMember("member-a", true),
  createMember("member-b", false),
  createMember("member-c", true),
  createMember("member-d", false),
];

describe("parseAvailabilityFilter", () => {
  it("accepts available", () => {
    expect(parseAvailabilityFilter("available")).toBe("available");
  });

  it("accepts unavailable", () => {
    expect(parseAvailabilityFilter("unavailable")).toBe("unavailable");
  });

  it("accepts all", () => {
    expect(parseAvailabilityFilter("all")).toBe("all");
  });

  it("defaults to all for missing values", () => {
    expect(parseAvailabilityFilter(null)).toBe("all");
  });

  it("defaults to all for empty values", () => {
    expect(parseAvailabilityFilter("")).toBe("all");
  });

  it("defaults to all for invalid values", () => {
    expect(parseAvailabilityFilter("banana")).toBe("all");
  });

  it("rejects unsupported casing", () => {
    expect(parseAvailabilityFilter("AVAILABLE")).toBe("all");
  });
});

describe("filterMembers", () => {
  it("returns every member for all", () => {
    expect(filterMembers(members, "all")).toEqual(members);
  });

  it("returns only available members", () => {
    expect(filterMembers(members, "available")).toEqual([
      members[0],
      members[2],
    ]);
  });

  it("returns only unavailable members", () => {
    expect(filterMembers(members, "unavailable")).toEqual([
      members[1],
      members[3],
    ]);
  });

  it("handles an empty member list", () => {
    expect(filterMembers([], "available")).toEqual([]);
  });

  it("returns an empty result when nobody matches", () => {
    expect(
      filterMembers([createMember("a", false)], "available"),
    ).toEqual([]);
  });

  it("does not modify the original member list", () => {
    const original = [...members];

    filterMembers(members, "available");

    expect(members).toEqual(original);
  });

  it("preserves the original member order", () => {
    expect(
      filterMembers(members, "available").map((m) => m.slug),
    ).toEqual(["member-a", "member-c"]);
  });
});
