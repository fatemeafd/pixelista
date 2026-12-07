
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import AvailabilityBadge from "./AvailabilityBadge";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe("AvailabilityBadge", () => {
  it("renders a badge for available members", () => {
    const html = renderToStaticMarkup(
      <AvailabilityBadge available={true} />
    );

    expect(html).toContain("availability.available");
    expect(html).toContain("availability-badge--available");
  });

  it("hides the badge for unavailable members by default", () => {
    const html = renderToStaticMarkup(
      <AvailabilityBadge available={false} />
    );

    expect(html).toBe("");
  });

  it("shows unavailable status when explicitly requested", () => {
    const html = renderToStaticMarkup(
      <AvailabilityBadge
        available={false}
        showUnavailable
      />
    );

    expect(html).toContain("availability.unavailable");
    expect(html).toContain("availability-badge--unavailable");
  });

  it("keeps the available status when showUnavailable is enabled", () => {
    const html = renderToStaticMarkup(
      <AvailabilityBadge available={true} showUnavailable />
    );

    expect(html).toContain("availability.available");
    expect(html).not.toContain("availability.unavailable");
  });

  it("hides the decorative dot from assistive technology", () => {
    const html = renderToStaticMarkup(
      <AvailabilityBadge available={true} />
    );

    expect(html).toContain('aria-hidden="true"');
  });
});
