import { useEffect, useState, type MouseEvent } from 'react';
import { HERO_STATS, SOCIAL_LINKS, TYPING_WORDS } from '../data/portfolioData';
import { scrollToSection } from '../utils/scrollToSection';

export function Hero() {
  const [text, setText] = useState('');

  useEffect(() => {
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timerId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = TYPING_WORDS[wordIndex];

      if (!deleting) {
        charIndex += 1;
        setText(current.substring(0, charIndex));

        if (charIndex > current.length) {
          deleting = true;
          timerId = setTimeout(tick, 1200);
          return;
        }
      } else {
        charIndex -= 1;
        setText(current.substring(0, Math.max(0, charIndex)));

        if (charIndex < 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % TYPING_WORDS.length;
        }
      }

      timerId = setTimeout(tick, deleting ? 50 : 100);
    };

    tick();

    return () => clearTimeout(timerId);
  }, []);

  const handleNavClick = (sectionId: string, e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <section id="home" className="content-section">
      <div className="hero">
        <div className="hero-left">
          <h3>Hello 👋 I&apos;m</h3>

          <h1>
            Harish <span className="gradient-text">T</span>
          </h1>

          <h2>
            <span id="typing-text" className="highlight-purple">
              {text}
            </span>
          </h2>

          <p>
            A passionate Full Stack Developer focused on building modern web applications,
            cloud-native systems, AI-powered solutions, and seamless user experiences.
          </p>

          <div className="hero-buttons">
            <a
              className="btn btn-primary"
              href="#projects"
              onClick={(e) => handleNavClick('projects', e)}
            >
              <i className="fa-solid fa-rocket" style={{ marginRight: '8px' }} /> View Projects
            </a>

            <a
              className="btn btn-outline"
              href="#contact"
              onClick={(e) => handleNavClick('contact', e)}
            >
              <i className="fa-solid fa-paper-plane" style={{ marginRight: '8px' }} /> Contact Me
            </a>
          </div>

          <div className="social-icons">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                title={social.name}
              >
                <i className={social.iconClass} />
              </a>
            ))}
          </div>

          <div className="hero-stats">
            {HERO_STATS.map((stat) => (
              <div className="stat" key={stat.label}>
                <h2 className="counter">{stat.value}</h2>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-right">
          <div className="profile-frame">
            <img src="profile1.jpeg" alt="Harish T" />
          </div>
        </div>
      </div>
    </section>
  );
}
