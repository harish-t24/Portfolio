import { SERVICES } from '../data/portfolioData';

export function Services() {
  return (
    <section id="services" className="content-section">
      <div className="section-header reveal">
        <h5>WHAT I DO</h5>
        <h1>Services &amp; Offerings</h1>
      </div>

      <div className="services-grid">
        {SERVICES.map((service, idx) => (
          <div
            className={`service-card reveal delay-${(idx % 5) + 1}`}
            key={service.title}
          >
            <div className="service-icon">
              <i className={service.iconClass} />
            </div>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
