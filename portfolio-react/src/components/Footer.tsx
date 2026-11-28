import { SOCIAL_LINKS } from '../data/portfolioData';

export function Footer() {
  return (
    <footer>
      <div className="footer-logo">Harish T</div>
      <p>Full Stack Developer • Python • Cloud • AI</p>

      <div className="footer-social">
        {SOCIAL_LINKS.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
          >
            <i className={social.iconClass} />
          </a>
        ))}
      </div>

      <p>© 2026 Harish T All Rights Reserved.</p>
    </footer>
  );
}
