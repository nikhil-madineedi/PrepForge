import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { trackEvent } from "../utils/analytics";

export default function Navbar({ isHome = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  function goToSection(sectionId, linkLabel, loc) {
    setMenuOpen(false);
    trackEvent("nav_click", { link_label: linkLabel, link_location: loc });

    if (location.pathname === "/") {
      const target = document.getElementById(sectionId);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: sectionId } });
    }
  }

  function handleExplore(loc) {
    setMenuOpen(false);
    trackEvent("cta_click", { cta_label: "Explore Subjects →", cta_location: loc });
    goToSection("subjects", "Explore Subjects →", loc);
  }

  return (
    <div className="nav-wrap">
      <header className="nav">
        <Link
          className="brand"
          to="/"
          aria-label="PrepForge Home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L4.5 13.5h6.5L10 22l9.5-11.5h-6.5L13 2z" />
            </svg>
          </span>
          <span>PrepForge</span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {isHome ? (
            <>
              <button type="button" className="nav-link" onClick={() => goToSection("home", "Home", "navbar")}>
                Home
              </button>
              <button type="button" className="nav-link" onClick={() => goToSection("subjects", "Subjects", "navbar")}>
                Subjects
              </button>
              <button type="button" className="nav-link" onClick={() => goToSection("how-it-works", "How It Works", "navbar")}>
                How It Works
              </button>
              <button type="button" className="nav-link" onClick={() => goToSection("coming-soon", "Coming Soon", "navbar")}>
                Coming Soon
              </button>
              <Link
                className="nav-link"
                to="/backup"
                onClick={() => trackEvent("nav_click", { link_label: "Export / Import", link_location: "navbar" })}
              >
                Export / Import
              </Link>
              <button type="button" className="nav-cta" onClick={() => handleExplore("navbar")}>
                Explore Subjects →
              </button>
            </>
          ) : (
            <>
              <Link
                className="nav-link"
                to="/"
                onClick={() => trackEvent("nav_click", { link_label: "← Home", link_location: "navbar" })}
              >
                ← Home
              </Link>
              <button type="button" className="nav-link" onClick={() => goToSection("subjects", "Subjects", "navbar")}>
                Subjects
              </button>
              <Link
                className={`nav-link ${location.pathname === "/backup" ? "active" : ""}`}
                to="/backup"
                onClick={() => trackEvent("nav_click", { link_label: "Export / Import", link_location: "navbar" })}
              >
                Export / Import
              </Link>
            </>
          )}
        </nav>

        <button
          className="menu-btn"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </header>

      <nav className={`mobile-menu ${menuOpen ? "open" : ""}`} aria-label="Mobile navigation">
        {isHome ? (
          <>
            <button type="button" className="nav-link" onClick={() => goToSection("home", "Home", "mobile_menu")}>
              Home
            </button>
            <button type="button" className="nav-link" onClick={() => goToSection("subjects", "Subjects", "mobile_menu")}>
              Subjects
            </button>
            <button type="button" className="nav-link" onClick={() => goToSection("how-it-works", "How It Works", "mobile_menu")}>
              How It Works
            </button>
            <button type="button" className="nav-link" onClick={() => goToSection("coming-soon", "Coming Soon", "mobile_menu")}>
              Coming Soon
            </button>
            <Link
              className="nav-link"
              to="/backup"
              onClick={() => {
                setMenuOpen(false);
                trackEvent("nav_click", { link_label: "Export / Import", link_location: "mobile_menu" });
              }}
            >
              Export / Import
            </Link>
            <button type="button" className="nav-cta" onClick={() => handleExplore("mobile_menu")}>
              Explore Subjects →
            </button>
          </>
        ) : (
          <>
            <Link
              className="nav-link"
              to="/"
              onClick={() => {
                setMenuOpen(false);
                trackEvent("nav_click", { link_label: "← Home", link_location: "mobile_menu" });
              }}
            >
              ← Home
            </Link>
            <button type="button" className="nav-link" onClick={() => goToSection("subjects", "Subjects", "mobile_menu")}>
              Subjects
            </button>
            <Link
              className="nav-link"
              to="/backup"
              onClick={() => {
                setMenuOpen(false);
                trackEvent("nav_click", { link_label: "Export / Import", link_location: "mobile_menu" });
              }}
            >
              Export / Import
            </Link>
          </>
        )}
      </nav>
    </div>
  );
}
