const INFO_POINTS = [
  "PrepForge contains topics to be covered, not complete study material.",
  "It does not provide video lectures, notes or explanations for every topic.",
  "Students can use any external learning resource they prefer.",
  "Completing a checkbox should mean that you have understood and practiced the topic.",
  "The difficulty labels are intended to guide your learning sequence.",
  "Consistency matters more than speed.",
];

export default function ImportantInfoSection() {
  return (
    <section className="section alt" id="important-info">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Good to Know</p>
          <h2 className="section-title">A few things to know.</h2>
        </div>
        <div className="info-panel">
          <ul className="info-list">
            {INFO_POINTS.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
