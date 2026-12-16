import { trackEvent } from "../utils/analytics";

export default function Footer() {
  function scrollHome() {
    trackEvent("nav_click", { link_label: "Home", link_location: "footer" });
    document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">PrepForge</div>
            <p className="footer-tag">Build Skills. Track Progress. Get Placement Ready.</p>
            <p className="footer-mantra">YOUR JOURNEY. YOUR PROGRESS. YOUR FUTURE.</p>
            <p className="footer-note">Made for students preparing for placements.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <button type="button" onClick={scrollHome}>
              Home
            </button>
            <a
              href="https://github.com/nikhil-madineedi/PrepForge"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("nav_click", { link_label: "GitHub", link_location: "footer" })}
            >
              GitHub
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
