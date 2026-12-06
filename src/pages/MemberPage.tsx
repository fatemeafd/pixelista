import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Toast from "../components/Toast";
import { members } from "../data/members";
import NotFound from "./NotFound";
import "./MemberPage.css";

function MemberPage() {
  const { slug } = useParams();
  const member = members.find((item) => item.slug === slug);
  const [emailMessage, setEmailMessage] = useState("");

  if (!member) {
    return (
      <NotFound
        title="عضو پیدا نشد"
        text="این عضو وجود ندارد یا آدرسش اشتباه است."
        backTo="/team"
        backLabel="اعضای تیم"
        secondaryTo="/"
        secondaryLabel="بازگشت به خانه"
      />
    );
  }

  const currentMember = member;

  async function copyEmail() {
    if (!currentMember.email) {
      setEmailMessage("ایمیل ندارد");
      setTimeout(() => setEmailMessage(""), 2000);
      return;
    }

    await navigator.clipboard.writeText(currentMember.email);
    setEmailMessage("ایمیل کپی شد");
    setTimeout(() => setEmailMessage(""), 2000);
  }

  return (
    <main className="member-page">
      <aside className="member-sidebar">
        <img
          className="member-page__avatar"
          src={member.image}
          alt={member.name}
        />
        <h1>{member.name}</h1>
        <p className="member-page__role">{member.role}</p>

        <a className="member-page__resume" href={member.resume} download>
          دانلود رزومه (PDF) ⬇
        </a>
        <button
          className="member-page__resume member-page__print"
          type="button"
          onClick={() => window.print()}
        >
          نسخه چاپی رزومه 🖨
        </button>
        <p className="member-page__links">
          <button type="button" onClick={copyEmail} aria-label="کپی ایمیل">
            <img src="/svg/email.svg" alt="" width="28" height="28" />
          </button>
          <a
            href={member.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <img src="/svg/linkedin.svg" alt="" width="28" height="28" />
          </a>
          <a
            href={member.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <img src="/svg/github.svg" alt="" width="28" height="28" />
          </a>
        </p>

        <Toast message={emailMessage} />
      </aside>

      <div className="member-content">
        <section>
          <h2>درباره من</h2>
          <p>{member.bio}</p>
        </section>

        <section>
          <h2>مهارت‌ها</h2>
          <ul className="member-page__skills">
            {member.skills.map((skill) => (
              <li key={skill} dir="auto">
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>تحصیلات و سوابق</h2>
          <ul className="member-page__education">
            {member.education.map((item) => (
              <li key={item} dir="auto">
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section className="member-page__projects">
          <h2>پروژه‌ها</h2>
          {member.projects.length === 0 ? (
            <p className="member-page__empty">هنوز پروژه‌ای ثبت نشده.</p>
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
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="member-page__posts">
          <h2>نوشته‌ها</h2>
          {member.posts.length === 0 ? (
            <p className="member-page__empty">هنوز نوشته‌ای ثبت نشده.</p>
          ) : (
            <ul className="member-page__post-list">
              {member.posts.map((post) => (
                <li key={post.slug} className="member-page__post-card">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  <span className="member-page__post-date">{post.date}</span>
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
