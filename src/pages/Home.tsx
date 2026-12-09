import BlogCard from "../components/BlogCard";
import { posts } from "../data/posts";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ProjectCard from "../components/ProjectCard";
import { members } from "../data/members";
import { projects } from "../data/projects";
import "./Home.css";

const featuredProjects = projects.filter((project) => Boolean(project.image));
const latestPosts = [...posts].reverse();

function Home() {
  const { t } = useTranslation();

  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>{t("home.title")}</h1>
          <p>{t("home.description")}</p>
        </div>
        <div className="hero-image">
          <img
            src="/members/pixelista.webp"
            width={1100}
            height={1100}
            alt={t("home.teamImageAlt")}
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="team-section">
        <h2 className="home-section__title">{t("home.teamTitle")}</h2>
        <div className="team-container">
          {members.map((member) => (
            <Link
              to={`/team/${member.slug}`}
              className={`team${member.image ? "" : " team--no-photo"}`}
              key={member.slug}
            >
              {member.image ? (
                <img
                  src={member.image}
                  width={400}
                  height={400}
                  alt={t(`members.${member.slug}.name`, {
                    defaultValue: member.name,
                  })}
                  loading="lazy"
                />
              ) : null}
              <div className="info">
                <div className="name">
                  {t(`members.${member.slug}.name`, {
                    defaultValue: member.name,
                  })}
                </div>
                {member.role ? (
                  <div className="title">
                    {t(`members.${member.slug}.role`, {
                      defaultValue: member.role,
                    })}
                  </div>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="projects">
        <h2 className="home-section__title">{t("home.projectsTitle")}</h2>

        <div className="projects-container">
          {featuredProjects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>

        <Link className="projects__all-link" to="/projects">
          {t("home.allProjects")}
        </Link>
      </section>
      <section className="latest-posts">
        <h2 className="home-section__title">{t("home.latestPostsTitle")}</h2>

        <p className="latest-posts__description">
          {t("home.latestPostsDescription")}
        </p>

        <div className="latest-posts__container">
          {latestPosts.map((post) => {
            const author = members.find(
              (member) => member.slug === post.authorSlug,
            );

            return <BlogCard post={post} author={author} key={post.slug} />;
          })}
        </div>

        <Link className="projects__all-link" to="/blog">
          {t("home.allPosts")}
        </Link>
      </section>
    </main>
  );
}

export default Home;
