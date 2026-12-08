
import type { Member } from "../types/member";

export type AvailabilityFilter =
  | "all"
  | "available"
  | "unavailable";

export function parseAvailabilityFilter(
  value: string | null,
): AvailabilityFilter {
  if (value === "available" || value === "unavailable") {
    return value;
  }

  return "all";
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
