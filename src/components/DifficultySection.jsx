const LEVELS = [
  {
    key: "beginner",
    label: "Beginner",
    desc: "Fundamental concepts and basic understanding.",
  },
  {
    key: "medium",
    label: "Medium",
    desc: "Application of concepts and problem-solving.",
  },
  {
    key: "advanced",
    label: "Advanced",
    desc: "In-depth understanding and interview-level concepts.",
  },
];

export default function DifficultySection() {
  return (
    <section className="section" id="difficulty-levels">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Difficulty Guide</p>
          <h2 className="section-title">Structured by depth.</h2>
          <p className="section-desc">Understand the difficulty labels used throughout the trackers.</p>
        </div>
        <div className="levels-grid">
          {LEVELS.map((lvl) => (
            <article className="level-card" key={lvl.key}>
              <span className={`level-pill ${lvl.key}`}>{lvl.label}</span>
              <p>{lvl.desc}</p>
            </article>
          ))}
        </div>
        <p className="supporting-note">
          Start with Beginner topics and gradually progress towards Advanced topics. You do not need to rush.
        </p>
      </div>
    </section>
  );
}
