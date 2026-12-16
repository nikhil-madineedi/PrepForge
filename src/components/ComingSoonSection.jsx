const UPCOMING_CATEGORIES = [
  {
    title: "Programming Fundamentals",
    items: [
      "Programming Basics",
      "Variables and Data Types",
      "Conditions and Loops",
      "Functions and Recursion",
      "Object-Oriented Programming",
      "Exception Handling",
      "Debugging",
    ],
  },
  {
    title: "Data Structures & Algorithms (DSA)",
    items: [
      "Arrays and Strings",
      "Linked Lists",
      "Stacks and Queues",
      "Hashing",
      "Searching and Sorting",
      "Trees and Graphs",
      "Greedy Algorithms",
      "Dynamic Programming",
      "Backtracking",
      "Bit Manipulation",
    ],
  },
  {
    title: "Development",
    items: [
      "HTML, CSS and JavaScript",
      "Responsive Web Design",
      "Frontend Development",
      "Backend Development",
      "React",
      "REST APIs",
      "Database Integration",
      "Git and GitHub",
      "Deployment",
    ],
  },
  {
    title: "Projects & Interview Preparation",
    items: [
      "Beginner and Advanced Projects",
      "Full-Stack Projects",
      "GitHub Portfolio",
      "Resume Preparation",
      "Technical Interviews",
      "HR Interviews",
      "Mock Interviews",
      "Company-Specific Preparation",
    ],
  },
];

export default function ComingSoonSection() {
  return (
    <section className="section alt" id="coming-soon">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Roadmap</p>
          <h2 className="section-title">We&apos;re just getting started.</h2>
          <p className="section-desc">PrepForge will continue to grow with more preparation categories in future updates.</p>
        </div>
        <div className="cards-grid">
          {UPCOMING_CATEGORIES.map((category) => (
            <article className="soon-card" key={category.title}>
              <div className="soon-top">
                <h3>{category.title}</h3>
                <span className="soon-badge">Coming Soon</span>
              </div>
              <ul className="soon-list">
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
