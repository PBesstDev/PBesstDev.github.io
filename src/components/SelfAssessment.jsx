const SKILLS = [
  'React & JavaScript',
  'Java / Android',
  'Data Structures & Algorithms',
  'SQLite & Databases',
  'Secure Software Design',
  'Git & GitHub',
];

export default function SelfAssessment({ onNavigate }) {
  return (
    <section className="hero">
      <p className="eyebrow">Computer Science ePortfolio</p>
      <h1>PBesstDev</h1>
      <p className="tagline">
        Software Engineer focused on full-stack applications, algorithmic efficiency, and secure system design.
      </p>

      <div className="cta">
        <button
          type="button"
          className="btn primary"
          onClick={() => onNavigate('Artifacts')}
        >
          Explore Capstone Artifacts
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => onNavigate('Projects')}
        >
          View Completed Projects
        </button>
      </div>

      <article className="card" style={{ textAlign: 'left', marginTop: '40px' }}>
        <span className="badge">Overview</span>
        <h3>Professional Self-Assessment</h3>
        <p>
          Replace this placeholder with your holistic professional self-assessment. Introduce your
          computer science specialization, explain how your coursework and collaborative projects
          shaped your engineering process, and connect your quantifiable artifact enhancements to
          all five SNHU Computer Science program outcomes: collaboration, technical communication,
          algorithmic trade-offs, industry-standard tools, and a security-first mindset.
        </p>
        <ul className="skills">
          {SKILLS.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}
