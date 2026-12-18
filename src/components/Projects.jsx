const PROJECTS = [
  {
    badge: 'Featured',
    title: 'StudyApp',
    description:
      'Interactive flashcard study application featuring swipe-based review, semantic AI search, and local save/load support.',
    url: 'https://github.com/PBesstDev/StudyApp',
    tags: ['React', 'Semantic Search', 'UI/UX'],
  },
  {
    badge: 'Mobile',
    title: 'Android Inventory App',
    description:
      'Native Android inventory tracker with user authentication, SQLite CRUD persistence, and low-stock SMS alerts.',
    url: 'https://github.com/PBesstDev/Android_Inventory_App',
    tags: ['Android', 'SQLite', 'Mobile Dev'],
  },
];

export default function Projects() {
  return (
    <section>
      <h2>Completed Projects</h2>
      <p className="muted">
        Selected repositories showcasing full-stack web and mobile application development.
      </p>

      <div className="grid">
        {PROJECTS.map((project) => (
          <a
            key={project.title}
            className="card"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="badge">{project.badge}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="meta">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
