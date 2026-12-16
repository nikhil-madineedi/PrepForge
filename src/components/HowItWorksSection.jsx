const STEPS = [
  {
    num: "01 — Choose a Subject",
    title: "Choose a Subject",
    text: "Select the subject you want to prepare for.",
  },
  {
    num: "02 — Explore the Topics",
    title: "Explore the Topics",
    text: "Go through the topics and subtopics available in the tracker.",
  },
  {
    num: "03 — Learn and Practice",
    title: "Learn and Practice",
    text: "Use YouTube, books, online courses, documentation or any other resources to understand each topic. Practice relevant questions before marking it complete.",
  },
  {
    num: "04 — Track Your Progress",
    title: "Track Your Progress",
    text: "Mark completed topics and monitor your preparation progress.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="section alt" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">How It Works</p>
          <h2 className="section-title">Simple steps. Consistent progress.</h2>
        </div>
        <div className="steps-grid">
          {STEPS.map((step) => (
            <article className="step-card" key={step.num}>
              <div className="step-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
        <p className="supporting-note">
          PrepForge provides the roadmap. Your learning resources and consistency will take you forward.
        </p>
      </div>
    </section>
  );
}
