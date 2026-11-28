import { SOCIAL_LINKS } from '../data/portfolioData';

export function Contact() {
  return (
    <section id="contact" className="content-section">
      <div className="section-header reveal">
        <h5>GET IN TOUCH</h5>
        <h1>Let&apos;s Connect &amp; Collaborate</h1>
      </div>

      <div className="contact-wrapper">
        <div className="contact-info">
          <div className="contact-card">
            <i className="fa-solid fa-envelope fa-2x" />
            <h3>Email</h3>
            <a href="mailto:harish.t7708@gmail.com">harish.t7708@gmail.com</a>
          </div>

          <div className="contact-card">
            <i className="fa-solid fa-phone fa-2x" />
            <h3>Phone</h3>
            <p>+91 77089 11399</p>
          </div>

          <div className="contact-card">
            <i className="fa-solid fa-location-dot fa-2x" />
            <h3>Location</h3>
            <p>Puducherry, India</p>
          </div>
        </div>

        <div
          className="contact-form-card"
          style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
        >
          <h2>Connect &amp; Collaborate</h2>
          <p>
            I&apos;m always open to discussing new projects, creative ideas, or opportunities.
            Let&apos;s connect on social platforms!
          </p>

          <div className="social-grid">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`social-card-item ${social.variant}`}
              >
                <div className="social-icon-box">
                  <i className={social.cardIconClass ?? social.iconClass} />
                </div>
                <div className="social-details">
                  <h3>{social.name}</h3>
                  <span>{social.handle}</span>
                </div>
                <i className="fas fa-chevron-right arrow-icon" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
