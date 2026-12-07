
import { useTranslation } from "react-i18next";
import "./AvailabilityBadge.css";

type AvailabilityBadgeProps = {
  available: boolean;
  showUnavailable?: boolean;
};

function AvailabilityBadge({
  available,
  showUnavailable = false,
}: AvailabilityBadgeProps) {
  const { t } = useTranslation();

  if (!available && !showUnavailable) {
    return null;
  }

  return (
    <span
      className={`availability-badge ${
        available
          ? "availability-badge--available"
          : "availability-badge--unavailable"
      }`}
    >
      <span className="availability-badge__dot" aria-hidden="true" />
      {t(
        available
          ? "availability.available"
          : "availability.unavailable"
      )}
    </span>
  );
}

export default AvailabilityBadge;
