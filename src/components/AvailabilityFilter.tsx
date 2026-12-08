
import { useId } from "react";
import { useTranslation } from "react-i18next";
import type { AvailabilityFilter as FilterValue } from "../utils/filterMembers";
import "./AvailabilityFilter.css";

type AvailabilityFilterProps = {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
};

const options = [
  { value: "all", label: "team.allMembers" },
  { value: "available", label: "team.availableMembers" },
  { value: "unavailable", label: "team.unavailableMembers" },
] as const;

function AvailabilityFilter({
  value,
  onChange,
}: AvailabilityFilterProps) {
  const { t } = useTranslation();
  const labelId = useId();

  return (
    <div
      className="availability-filter"
      role="group"
      aria-labelledby={labelId}
    >
      <p id={labelId} className="availability-filter__label">
        {t("team.availabilityFilter")}
      </p>

      <div className="availability-filter__options">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className="availability-filter__button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {t(option.label)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default AvailabilityFilter;
