import { PROJECTS } from '../data/portfolioData';

export function Projects() {
  return (
    <section id="projects" className="content-section">
      <div className="section-header reveal">
        <h5>MY WORK</h5>
        <h1>Featured Projects</h1>
      </div>

      <div className="projects-container">
        {PROJECTS.map((project, idx) => (
          <div
            className={`project-card reveal delay-${(idx % 5) + 1}`}
            key={project.title}
          >
            <div className="project-card-header">
              <div className="project-icon-box">
                <i className={project.iconClass} />
              </div>
              <span className="project-tag">{project.tag}</span>
            </div>

            <h2>{project.title}</h2>

            <div className="project-tech-badges">
              {project.techStack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <p>{project.description}</p>

            <ul className="project-features">
              {project.features.map((feature) => (
                <li key={feature}>
                  <i className="fa-solid fa-circle-check" /> {feature}
                </li>
              ))}
            </ul>

            <div className="project-btn-group">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn"
                >
                  <i className="fas fa-external-link-alt" style={{ marginRight: '8px' }} /> Live
                  Demo
                </a>
              ) : null}

              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn-outline"
              >
                <i className="fab fa-github" style={{ marginRight: '8px' }} /> {project.codeLabel}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
