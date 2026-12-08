
import { describe, expect, it } from "vitest";
import type { Member } from "../types/member";
import {
  availabilityToSearchParam,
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
  it("accepts available=true", () => {
    expect(parseAvailabilityFilter("true")).toBe("available");
  });

  it("accepts available=false", () => {
    expect(parseAvailabilityFilter("false")).toBe("unavailable");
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

  it("rejects legacy availability values", () => {
    expect(parseAvailabilityFilter("available")).toBe("all");
    expect(parseAvailabilityFilter("unavailable")).toBe("all");
  });

  it("rejects unsupported casing", () => {
    expect(parseAvailabilityFilter("TRUE")).toBe("all");
  });
});

describe("availabilityToSearchParam", () => {
  it("maps available to true", () => {
    expect(availabilityToSearchParam("available")).toBe("true");
  });

  it("maps unavailable to false", () => {
    expect(availabilityToSearchParam("unavailable")).toBe("false");
  });

  it("maps all to null", () => {
    expect(availabilityToSearchParam("all")).toBeNull();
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
