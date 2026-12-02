import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';
import { scrollToSection } from '../utils/scrollToSection';

interface NavbarProps {
  progress: number;
  isScrolled: boolean;
  activeSection: string;
}

export function Navbar({ progress, isScrolled, activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (e: globalThis.MouseEvent) => {
      if (menuOpen && navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [menuOpen]);

  const handleNavClick = (id: string, e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <div id="progressBar" style={{ width: `${progress}%` }} />
      <nav
        ref={navRef}
        style={{
          background: isScrolled ? 'rgba(10, 10, 15, 0.92)' : 'rgba(10, 10, 15, 0.8)',
          boxShadow: isScrolled
            ? '0 10px 30px rgba(0, 0, 0, 0.5)'
            : '0 8px 40px rgba(0, 0, 0, 0.35)',
        }}
      >
        <div className="logo">
          Harish <span>T</span>
        </div>

        <a
          href="Harish_Resume.pdf"
          download
          className="mobile-top-resume"
          aria-label="Download Resume"
        >
          <i className="fa-solid fa-file-arrow-down" />
          <span>Resume</span>
        </a>

        <div
          id="menu-toggle"
          className={menuOpen ? 'open' : ''}
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen((prev) => !prev);
          }}
          role="button"
          tabIndex={0}
          aria-label="Toggle navigation menu"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setMenuOpen((prev) => !prev);
            }
          }}
        >
          <span />
          <span />
          <span />
        </div>

        <ul id="nav-links" className={menuOpen ? 'active' : ''}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                onClick={(e) => handleNavClick(item.id, e)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
