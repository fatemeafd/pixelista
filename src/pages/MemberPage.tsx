import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import Toast from "../components/Toast";
import { members } from "../data/members";
import NotFound from "./NotFound";
import "./MemberPage.css";
import AvailabilityBadge from "../components/AvailabilityBadge";

function MemberPage() {
 const { t, i18n } = useTranslation();
  const { slug } = useParams();
  const member = members.find((item) => item.slug === slug);

  const [emailMessage, setEmailMessage] = useState("");

  if (!member) {
    return (
      <NotFound
        title={t("memberPage.notFoundTitle")}
        text={t("memberPage.notFoundText")}
        backTo="/team"
        backLabel={t("memberPage.team")}
        secondaryTo="/"
        secondaryLabel={t("memberPage.home")}
      />
    );
  }

  const currentMember = member;

  async function copyEmail() {
    if (!currentMember.email) {
      setEmailMessage(t("memberPage.emailMissing"));
      setTimeout(() => setEmailMessage(""), 2000);
      return;
    }

    await navigator.clipboard.writeText(currentMember.email);
    setEmailMessage(t("memberPage.emailCopied"));
    setTimeout(() => setEmailMessage(""), 2000);
  }

  return (
    <main className="member-page">
      <aside className="member-sidebar">
        <img
          className="member-page__avatar"
          src={member.image}
          alt={t(`members.${member.slug}.name`, {
            defaultValue: member.name,
          })}
        />
        <h1>
          {t(`members.${member.slug}.name`, {
            defaultValue: member.name,
          })}
        </h1>

        <p className="member-page__role">
          {t(`members.${member.slug}.role`, {
            defaultValue: member.role,
          })}
        </p>

        <AvailabilityBadge
          available={member.available}
          showUnavailable
        />

        <a className="member-page__resume" href={member.resume} download>
          {t("memberPage.resume")} ⬇
        </a>
        
        <button
          className="member-page__resume member-page__print"
          type="button"
          onClick={() => window.print()}
        >
          {t("memberPage.printResume")} 🖨
        </button>
        <p className="member-page__links">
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
      </aside>

      <div className="member-content">
        <section>
          <h2>{t("memberPage.about")}</h2>
          <p>
            {t(`members.${member.slug}.bio`, {
              defaultValue: member.bio,
            })}
          </p>
        </section>

        <section>
          <h2>{t("memberPage.skills")}</h2>
          <ul className="member-page__skills">
            {member.skills.map((skill) => (
              <li key={skill} dir="auto">
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{t("memberPage.education")}</h2>
          <ul className="member-page__education">
            {member.education.map((item, index) => (
              <li key={item} dir={i18n.language === "fa" ? "rtl" : "ltr"}> 
                {t(`members.${member.slug}.education.${index}`, {
                  defaultValue: item,
                })}
              </li>
            ))}
          </ul>
        </section>
        <section className="member-page__projects">
          <h2>{t("memberPage.projects")}</h2>
          {member.projects.length === 0 ? (
            <p className="member-page__empty">{t("memberPage.noProjects")}</p>
          ) : (
            <ul className="member-page__project-list">
              {member.projects.map((project) => (
                <li key={project.id}>
                  <Link
                    to={`/projects/${project.id}`}
                    className="member-page__project-card"
                  >
                    {project.image ? (
                      <img
                        className="member-page__project-thumb"
                        src={project.image}
                        alt=""
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className="member-page__project-thumb member-page__project-thumb--empty"
                        aria-hidden="true"
                      />
                    )}
                    <h3>
                      {t(
                        `members.${member.slug}.projects.${project.id}.title`,
                        {
                          defaultValue: project.title,
                        },
                      )}
                    </h3>
                    <p>
                      {t(
                        `members.${member.slug}.projects.${project.id}.summary`,
                        {
                          defaultValue: project.summary,
                        },
                      )}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="member-page__posts">
          <h2>{t("memberPage.posts")}</h2>
          {member.posts.length === 0 ? (
            <p className="member-page__empty">{t("memberPage.noPosts")}</p>
          ) : (
            <ul className="member-page__post-list">
              {member.posts.map((post) => (
                <li key={post.slug} className="member-page__post-card">
                  <Link to={`/blog/${post.slug}`}>
                    {t(`blogPosts.${post.slug}.title`, {
                      defaultValue: post.title,
                    })}
                  </Link>
                  <span className="member-page__post-date">
                    {t(`blogPosts.${post.slug}.date`, {
                      defaultValue: post.date,
                    })}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

export default MemberPage;
