export default function ProjectCard({ project, onOpenPlaceholder }) {
  const isExternal = /^https?:\/\//i.test(project.demoUrl);

  const handleClick = (event) => {
    if (!isExternal) {
      event.preventDefault();
      onOpenPlaceholder(project);
    }
  };

  return (
    <article
      className="project-card"
      style={{ "--project-accent": project.accent }}
      aria-labelledby={`project-title-${project.id}`}
    >
      <div className="project-card-top">
        <div className="project-meta">
          <span className="project-index">{project.number}</span>
          <span className="project-sector">{project.sector}</span>
        </div>
        <span
          className={`deploy-pill ${isExternal ? "is-live" : "is-local"}`}
          aria-label={isExternal ? "Demo desplegada en línea" : "Demo disponible"}
        >
          <span className="deploy-dot" aria-hidden="true" />
          {isExternal ? "En línea" : "En preparación"}
        </span>
      </div>

      <div className="project-body">
        <h3 id={`project-title-${project.id}`} className="project-name">
          {project.name}
        </h3>
        <p className="project-headline">{project.headline}</p>
        <p className="project-problem">{project.problem}</p>
      </div>

      <div className="project-footer">
        <ul className="tag-list" aria-label={`Funciones de ${project.name}`}>
          {project.tags.map((tag) => (
            <li key={tag} className="tag-chip">
              {tag}
            </li>
          ))}
        </ul>

        <a
          href={project.demoUrl}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          onClick={handleClick}
          className="demo-link"
          aria-label={project.ctaLabel ? `${project.ctaLabel} (${project.name})` : `Abrir demo de ${project.name}`}
        >
          <span>{project.ctaLabel || "Abrir demo"}</span>
          <span className="demo-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </article>
  );
}
