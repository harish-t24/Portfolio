import type { CSSProperties } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export function Skills() {
  return (
    <section id="skills" className="content-section">
      <div className="section-header reveal">
        <h5>MY SKILLS</h5>
        <h1>Technical Expertise</h1>
      </div>

      <div className="skills-grid">
        {SKILL_CATEGORIES.map((category, idx) => (
          <div
            className={`skill-card reveal delay-${(idx % 5) + 1}`}
            key={category.title}
          >
            <div className="skill-card-header">
              <div className="skill-icon-box">
                <i className={category.headerIconClass} />
              </div>
              <h3>{category.title}</h3>
            </div>

            {category.type === 'bars' && category.bars ? (
              <div className="skill-list">
                {category.bars.map((skill) => (
                  <div className="skill-item" key={skill.name}>
                    <div className="skill-info">
                      <span>
                        <i className={skill.iconClass} /> {skill.name}
                      </span>
                      <span>{skill.percentage}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="fill"
                        style={{ '--width': `${skill.percentage}%` } as CSSProperties}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            {category.type === 'badges' && category.badges ? (
              <div className="skill-badges">
                {category.badges.map((badge) => (
                  <div className="skill-badge" key={badge.name}>
                    <i className={badge.iconClass} /> {badge.name}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
