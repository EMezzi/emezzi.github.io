import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AiFillGithub } from "react-icons/ai";

const links = {
  "/about": "About",
  "/project": "Publications",
  "/talks": "Talks",
  "/resume": "Resume",
};

function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-nav">
      <div className="wrap site-nav-row">
        <Link to="/" className="site-name" onClick={closeMenu}>
          Emanuele Mezzi
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
            <path d="M2 6.5h16" />
            <path d="M2 13.5h16" />
          </svg>
        </button>
        <nav id="site-menu" className={menuOpen ? "site-menu open" : "site-menu"}>
          {Object.entries(links).map(([path, label]) => (
            <NavLink key={path} to={path} onClick={closeMenu}>
              {label}
            </NavLink>
          ))}
          <a
            href="https://github.com/EMezzi"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-github"
            aria-label="GitHub"
            onClick={closeMenu}
          >
            <AiFillGithub aria-hidden="true" /> <span>GitHub</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

export default SiteNav;
