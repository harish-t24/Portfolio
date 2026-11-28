import { EDUCATION_ITEMS } from '../data/portfolioData';

export function Education() {
  return (
    <section id="education" className="content-section">
      <div className="section-header reveal">
        <h5>EDUCATION</h5>
        <h1>Academic Journey</h1>
      </div>

      <div className="timeline">
        {EDUCATION_ITEMS.map((edu, idx) => (
          <div
            className={`timeline-card reveal delay-${(idx % 5) + 1}`}
            key={edu.degree}
          >
            <span>{edu.period}</span>
            <h2>{edu.degree}</h2>
            <h3>{edu.institution}</h3>
            <p>{edu.details}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
