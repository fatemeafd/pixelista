import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import CommandPalette from "./CommandPalette";
import "./Header.css";

function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(
    () => document.documentElement.dataset.theme === "dark",
  );

  function toggleTheme() {
    const next = !dark;
    setDark(next);

    if (next) {
      document.documentElement.dataset.theme = "dark";
    } else {
      delete document.documentElement.dataset.theme;
    }

    try {
      localStorage.setItem("pixelista-theme", next ? "dark" : "light");
    } catch {
      /* storage can be blocked */
    }
  }

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__top">
          <Link to="/" className="brand" onClick={closeMenu}>
            <img src="/svg/logo.svg" alt="" width="40" height="40" />
            <span>Pixelista</span>
          </Link>

          <div className="header__actions">
            <CommandPalette />

            <button
              className="theme-toggle"
              type="button"
              aria-pressed={dark}
              aria-label={dark ? "روشن کردن سایت" : "تیره کردن سایت"}
              onClick={toggleTheme}
            >
              <img
                src={dark ? "/svg/light.svg" : "/svg/dark.svg"}
                alt=""
                width="20"
                height="20"
              />
            </button>

            <button
              className="menu-btn"
              type="button"
              aria-label={open ? "بستن منو" : "باز کردن منو"}
              aria-expanded={open}
              aria-controls="main-nav"
              onClick={() => setOpen(!open)}
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>

        <nav
          id="main-nav"
          className={open ? "nav nav--open" : "nav"}
          aria-label="منوی اصلی"
        >
          <NavLink to="/" end onClick={closeMenu}>
            خانه
          </NavLink>
          <NavLink to="/team" onClick={closeMenu}>
            اعضا
          </NavLink>
          <NavLink to="/projects" onClick={closeMenu}>
            پروژه‌ها
          </NavLink>
          <NavLink to="/blog" onClick={closeMenu}>
            وبلاگ
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
