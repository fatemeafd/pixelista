
import type { Member } from "../types/member";

export type AvailabilityFilter =
  | "all"
  | "available"
  | "unavailable";

export function parseAvailabilityFilter(
  value: string | null,
): AvailabilityFilter {
  if (value === "true") {
    return "available";
  }

  if (value === "false") {
    return "unavailable";
  }

  return "all";
}

export function availabilityToSearchParam(
  availability: AvailabilityFilter,
): string | null {
  if (availability === "available") {
    return "true";
  }

  if (availability === "unavailable") {
    return "false";
  }

  return null;
}

export function filterMembers(
  members: Member[],
  availability: AvailabilityFilter,
): Member[] {
  if (availability === "all") {
    return members;
  }

  return members.filter((member) =>
    availability === "available"
      ? member.available
      : !member.available,
  );
}
