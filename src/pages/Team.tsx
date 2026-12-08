
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import MemberCard from "../components/MemberCard";
import AvailabilityFilter from "../components/AvailabilityFilter";
import { members } from "../data/members";
import {
  availabilityToSearchParam,
  filterMembers,
  parseAvailabilityFilter,
  type AvailabilityFilter as FilterValue,
} from "../utils/filterMembers";
import "./Team.css";

function Team() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  const availability = parseAvailabilityFilter(
    searchParams.get("available"),
  );

  const results = filterMembers(members, availability);

  function updateAvailability(next: FilterValue) {
    const params = new URLSearchParams(searchParams);
    const availableParam = availabilityToSearchParam(next);

    params.delete("availability");

    if (availableParam === null) {
      params.delete("available");
    } else {
      params.set("available", availableParam);
    }

    if (params.toString() !== searchParams.toString()) {
      setSearchParams(params);
    }
  }

  return (
    <main className="team-page">
      <h1>{t("team.title")}</h1>

      <AvailabilityFilter
        value={availability}
        onChange={updateAvailability}
      />

      <p className="team-page__count" role="status">
        {t("team.count", {
          results: results.length,
          total: members.length,
        })}
      </p>

      {results.length === 0 ? (
        <div className="team-page__empty">
          <h2>{t("team.emptyTitle")}</h2>
          <p>{t("team.emptyDescription")}</p>
          <button
            type="button"
            className="team-page__reset"
            onClick={() => updateAvailability("all")}
          >
            {t("team.clearFilter")}
          </button>
        </div>
      ) : (
        <div className="team-grid">
          {results.map((member) => (
            <MemberCard key={member.slug} member={member} />
          ))}
        </div>
      )}
    </main>
  );
}

export default Team;
