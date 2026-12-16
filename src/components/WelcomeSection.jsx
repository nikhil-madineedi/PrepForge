export default function WelcomeSection() {
  return (
    <section className="section alt" id="welcome">
      <div className="container">
        <div className="welcome-grid">
          <div>
            <p className="eyebrow">Overview</p>
            <h2 className="section-title">Welcome to PrepForge.</h2>
          </div>
          <div className="welcome-body">
            <p>PrepForge is a structured placement preparation tracker designed to help students stay organized and consistent.</p>
            <p>It provides a checklist of important topics commonly covered in placement assessments and technical interviews.</p>
            <p>It does not restrict you to any particular learning resource. You are free to learn from YouTube, books, online courses, documentation, college notes or any other resource you prefer.</p>
            <div className="welcome-goal">Know what to learn. Learn at your own pace. Track what you&apos;ve completed.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
