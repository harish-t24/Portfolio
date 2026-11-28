import type { MouseEvent } from 'react';
import { MOBILE_BOTTOM_NAV } from '../data/portfolioData';
import { scrollToSection } from '../utils/scrollToSection';

interface MobileBottomNavProps {
  activeSection: string;
}

export function MobileBottomNav({ activeSection }: MobileBottomNavProps) {
  const handleClick = (id: string, e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <div className="mobile-bottom-nav" id="mobileBottomNav">
      {MOBILE_BOTTOM_NAV.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={`mobile-nav-item${activeSection === item.id ? ' active' : ''}`}
          onClick={(e) => handleClick(item.id, e)}
        >
          <i className={item.mobileIcon} />
          <span>{item.label}</span>
        </a>
      ))}
    </div>
  );
}
