import type { MouseEvent } from 'react';
import {
  ABOUT_HIGHLIGHTS,
  CAREER_JOURNEY,
  CERTIFICATES,
  LEADERSHIP_ITEMS,
} from '../data/portfolioData';
import { scrollToSection } from '../utils/scrollToSection';

export function About() {
  const handleContactClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection('contact');
  };

  return (
    <section id="about" className="content-section">
      <div className="section-header reveal">
        <h5>WHO AM I</h5>
        <h1>About Me</h1>
        <p>
          A passionate Full Stack Developer who enjoys creating modern, scalable and user-friendly
          web applications.
        </p>
      </div>

      <div className="about-container">
        <div className="about-left">
          <div className="glass-card">
            <h2>Harish T</h2>
            <h3>Full Stack Developer</h3>

            <p>
              I am currently pursuing my Bachelor of Technology in Computer Science and Engineering.
              I specialize in{' '}
              <strong>
                Python, Flask, React, JavaScript, Cloud Computing, REST APIs, SQL, AI Applications
              </strong>{' '}
              and modern web development.
            </p>

            <p>
              My passion is transforming innovative ideas into beautiful digital products with
              responsive design, excellent performance and seamless user experience.
            </p>

            <div className="about-buttons">
              <a href="Harish_Resume.pdf" className="btn btn-primary" download>
                <i className="fa-solid fa-download" style={{ marginRight: '8px' }} /> Download
                Resume
              </a>

              <a href="#contact" className="btn btn-outline" onClick={handleContactClick}>
                <i className="fa-solid fa-comments" style={{ marginRight: '8px' }} /> Let&apos;s
                Talk
              </a>
            </div>
          </div>
        </div>

        <div className="about-right">
          <div className="profile-card">
            <div className="profile-top">
              <img src="profile1.jpeg" alt="Harish" />
            </div>

            <div className="profile-info">
              <div>
                <i className="fas fa-user" />
                <span>Harish T</span>
              </div>
              <div>
                <i className="fas fa-location-dot" />
                <span>Puducherry, India</span>
              </div>
              <div>
                <i className="fas fa-graduation-cap" />
                <span>B.Tech CSE (CGPA: 8.84)</span>
              </div>
              <div>
                <i className="fas fa-laptop-code" />
                <span>Full Stack Developer</span>
              </div>
              <div>
                <i className="fas fa-language" />
                <span>English, Tamil</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="highlight-grid">
        {ABOUT_HIGHLIGHTS.map((item, idx) => (
          <div
            className={`highlight-card reveal delay-${(idx % 5) + 1}`}
            key={item.label}
          >
            <i className={item.iconClass} />
            <h2>{item.value}</h2>
            <p>{item.label}</p>
          </div>
        ))}
      </div>

      <div className="section-header reveal" style={{ marginTop: '50px' }}>
        <h5>ACHIEVEMENTS</h5>
        <h1>Certificates &amp; Trainings</h1>
      </div>

      <div className="certificate-grid">
        {CERTIFICATES.map((cert, idx) => (
          <div
            className={`certificate-card reveal delay-${(idx % 5) + 1}`}
            key={cert.title}
          >
            <i className={cert.iconClass} />
            <h2>{cert.title}</h2>
            <p>{cert.description}</p>
            {cert.certificateUrl ? (
              <a
                href={encodeURI(cert.certificateUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn certificate-view-btn"
              >
                <i className="fa-solid fa-certificate" />
                View Certificate
              </a>
            ) : null}
          </div>
        ))}
      </div>

      <div className="section-header reveal" style={{ marginTop: '50px' }}>
        <h5>RESPONSIBILITIES &amp; RECOGNITION</h5>
        <h1>Leadership &amp; Achievements</h1>
      </div>

      <div className="leadership-grid">
        {LEADERSHIP_ITEMS.map((item, idx) => (
          <div
            className={`leadership-card reveal delay-${(idx % 5) + 1}`}
            key={item.title}
          >
            <div className="leadership-icon">
              <i className={item.iconClass} />
            </div>
            <div className="leadership-content">
              <span className="leadership-tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.certificateUrl ? (
                <a
                  href={encodeURI(item.certificateUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn certificate-view-btn leadership-cert-btn"
                >
                  <i className="fa-solid fa-certificate" />
                  View Certificate
                </a>
              ) : null}
            </div>
          </div>
        ))}
      </div>

      <div className="section-header reveal" style={{ marginTop: '50px' }}>
        <h5>MY JOURNEY</h5>
        <h1>Career Timeline</h1>
      </div>

      <div className="journey-line">
        {CAREER_JOURNEY.map((item) => (
          <div className="journey-item" key={item.year}>
            <div className="circle" />
            <div className="journey-content">
              <h2>{item.year}</h2>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
