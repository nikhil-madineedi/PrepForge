import { trackEvent } from "../utils/analytics";

export default function HeroSection() {
  function scrollTo(id, label) {
    trackEvent("cta_click", { cta_label: label, cta_location: "hero" });
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-inner">
          <h1>Build Skills. Track Progress. Get Placement Ready.</h1>
          <p className="hero-lead">Your placement preparation journey, organized in one place.</p>
          <p className="hero-sub">
            Explore essential placement topics, learn from your favorite resources, and track your progress as you move closer to your career goals.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={() => scrollTo("subjects", "Explore Subjects")}>
              Explore Subjects
            </button>
            <button type="button" className="btn-secondary" onClick={() => scrollTo("how-it-works", "How It Works")}>
              How It Works
            </button>
          </div>
          <p className="hero-mantra">YOUR JOURNEY. YOUR PROGRESS. YOUR FUTURE.</p>
        </div>
      </div>
    </section>
  );
}
