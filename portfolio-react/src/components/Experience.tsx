import { EXPERIENCES } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="content-section">
      <div className="section-header reveal">
        <h5>CAREER</h5>
        <h1>Work Experience</h1>
      </div>

      <div className="experience-grid">
        {EXPERIENCES.map((exp, idx) => (
          <div
            className={`experience-card reveal delay-${(idx % 5) + 1}`}
            key={`${exp.company}-${exp.period}`}
          >
            <h2>{exp.role}</h2>
            <h3>{exp.company}</h3>
            <span>{exp.period}</span>

            <ul>
              {exp.bullets.map((bullet, bIdx) => (
                <li key={bIdx}>
                  {bullet.boldPrefix ? <strong>{bullet.boldPrefix} </strong> : null}
                  {bullet.text}
                </li>
              ))}
            </ul>

            {exp.techTags && exp.techTags.length > 0 ? (
              <div className="project-tech-badges experience-tech-tags">
                {exp.techTags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            ) : null}

            {exp.certificateUrl ? (
              <div className="experience-cert-actions">
                <a
                  href={encodeURI(exp.certificateUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn experience-cert-btn"
                >
                  <i className="fa-solid fa-certificate" style={{ marginRight: '8px' }} />
                  {exp.certificateLabel ?? 'View Certificate'}
                </a>
                <a
                  href={encodeURI(exp.certificateUrl)}
                  download
                  className="project-btn-outline experience-cert-btn"
                >
                  <i className="fa-solid fa-download" style={{ marginRight: '8px' }} />
                  Download
                </a>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
