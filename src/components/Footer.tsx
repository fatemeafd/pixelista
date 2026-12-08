import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__main">
          <div className="footer-brand">
            <h2>Pixelista</h2>
            <p>{t("footer.description")}</p>
          </div>

          <div className="footer-links">
            <h3>{t("footer.quickLinks")}</h3>
            <nav
              className="footer-links__list"
              aria-label={t("footer.quickLinksLabel")}
            >
              <Link to="/">{t("footer.home")}</Link>
              <Link to="/team">{t("footer.team")}</Link>
              <Link to="/projects">{t("footer.projects")}</Link>
              <Link to="/blog">{t("footer.blog")}</Link>
            </nav>
          </div>

          <div className="footer-social">
            <h3>{t("footer.followUs")}</h3>
            <a
              href="https://github.com/fatemeafd/Pixelista"
              target="_blank"
              rel="noreferrer"
            >
              {t("common.github")}
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-bottom__meta">
            <span>{t("footer.copyright")}</span>
            <span className="footer-bottom__tagline" dir="ltr">
              {t("footer.tagline")}
            </span>
          </p>
          <Link to="/team">{t("footer.fullTeam")}</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
