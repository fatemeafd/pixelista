import { describe, expect, it } from "vitest";
import { shouldResetScroll } from "./shouldResetScroll";

describe("shouldResetScroll", () => {
  it("resets scroll when navigating to a different page", () => {
    expect(
      shouldResetScroll("/", "/team", "PUSH", ""),
    ).toBe(true);
  });

  it("resets scroll when opening project details", () => {
    expect(
      shouldResetScroll("/projects", "/projects/1", "PUSH", ""),
    ).toBe(true);
  });

  it("resets scroll when replacing the current route", () => {
    expect(
      shouldResetScroll("/team", "/projects", "REPLACE", ""),
    ).toBe(true);
  });

  it("preserves scroll when the pathname is unchanged", () => {
    expect(
      shouldResetScroll("/projects", "/projects", "PUSH", ""),
    ).toBe(false);
  });

  it("preserves scroll during search parameter replacement", () => {
    expect(
      shouldResetScroll("/projects", "/projects", "REPLACE", ""),
    ).toBe(false);
  });

  it("does not override browser back and forward restoration", () => {
    expect(
      shouldResetScroll("/projects/1", "/projects", "POP", ""),
    ).toBe(false);
  });

  it("does not override anchor navigation", () => {
    expect(
      shouldResetScroll("/", "/blog", "PUSH", "#article"),
    ).toBe(false);
  });

  it("does not reset scroll on initial page load", () => {
    expect(
      shouldResetScroll("/team", "/team", "POP", ""),
    ).toBe(false);
  });
});