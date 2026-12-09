import AvailabilityBadge from "./AvailabilityBadge";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import type { Member } from "../types/member";
import "./MemberCard.css";
import Toast from "./Toast";

type MemberCardProps = {
  member: Member;
};

const MAX_VISIBLE_SKILLS = 6;

function MemberCard({ member }: MemberCardProps) {
  const [emailMessage, setEmailMessage] = useState("");
  const { t } = useTranslation();
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [skillsHovered, setSkillsHovered] = useState(false);
  const skillsPopupId = useId();
  const showSkills = skillsOpen || skillsHovered;
  const visibleSkills = member.skills.slice(0, MAX_VISIBLE_SKILLS);
  const hiddenSkills = member.skills.slice(MAX_VISIBLE_SKILLS);

  async function copyEmail() {
    if (!member.email) {
      setEmailMessage(t("memberPage.emailMissing"));
      setTimeout(() => setEmailMessage(""), 2000);
      return;
    }

    await navigator.clipboard.writeText(member.email);
    setEmailMessage(t("memberPage.emailCopied"));
    setTimeout(() => setEmailMessage(""), 2000);
  }

  return (
    <article className="member-card">
      <Link to={`/team/${member.slug}`} className="member-card__identity">
        <img
          className="member-avatar"
          src={member.image}
          alt={t(`members.${member.slug}.name`, {
            defaultValue: member.name,
          })}
          loading="lazy"
        />
        <h2>
          {t(`members.${member.slug}.name`, {
            defaultValue: member.name,
          })}
        </h2>
      </Link>

      <p className="member-role">
        {t(`members.${member.slug}.role`, {
          defaultValue: member.role,
        })}
      </p>

      <AvailabilityBadge
        available={member.available}
        showUnavailable={true}
      />

      <ul className="member-skills">
        {visibleSkills.map((skill) => (
          <li key={skill} dir="auto">
            {skill}
          </li>
        ))}
        {hiddenSkills.length > 0 && (
          <li
            className="member-skills__more"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") {
                setSkillsHovered(true);
              }
            }}
            onPointerLeave={() => setSkillsHovered(false)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setSkillsOpen(false);
                setSkillsHovered(false);
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setSkillsOpen(false);
                setSkillsHovered(false);
              }
            }}
          >
            <button
              type="button"
              className="member-skills__trigger"
              dir="ltr"
              aria-label={t("memberPage.showMoreSkills", {
                count: hiddenSkills.length,
              })}
              aria-expanded={showSkills}
              aria-controls={skillsPopupId}
              onClick={() => setSkillsOpen(!skillsOpen)}
            >
              +{hiddenSkills.length}
            </button>

            <span
              id={skillsPopupId}
              className="member-skills__popup"
              dir="auto"
              hidden={!showSkills}
            >
              {hiddenSkills.join("، ")}
            </span>
          </li>
        )}
      </ul>

      <Link className="member-link" to={`/team/${member.slug}`}>
        {t("memberPage.viewResume")}
      </Link>

      <p className="member-card__links">
        <button
          type="button"
          onClick={copyEmail}
          aria-label={t("memberPage.copyEmail")}
        >
          <img src="/svg/email.svg" alt="" width="28" height="28" />
        </button>
        <a
          href={member.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label={t("common.linkedin")}
        >
          <img src="/svg/linkedin.svg" alt="" width="28" height="28" />
        </a>
        <a
          href={member.github}
          target="_blank"
          rel="noreferrer"
          aria-label={t("common.github")}
        >
          <img src="/svg/github.svg" alt="" width="28" height="28" />
        </a>
      </p>

      <Toast message={emailMessage} />
    </article>
  );
}

export default MemberCard;
