import MemberCard from "../components/MemberCard";
import { useTranslation } from "react-i18next";
import { members } from "../data/members";
import "./Team.css";

function Team() {
  const { t } = useTranslation();
  return (
    <main className="team-page">
      <h1>{t("team.title")}</h1>
      <div className="team-grid">
        {members.map((member) => (
          <MemberCard key={member.slug} member={member} />
        ))}
      </div>
    </main>
  );
}

export default Team;
