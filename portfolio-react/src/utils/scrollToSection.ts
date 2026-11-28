/**
 * Smoothly scrolls to a section by ID, accounting for the fixed navbar height.
 */
export function scrollToSection(sectionId: string): void {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const nav = document.querySelector('nav');
  const navHeight = nav ? nav.offsetHeight : 80;
  const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight + 10;

  window.scrollTo({
    top: Math.max(0, targetPos),
    behavior: 'smooth',
  });
}
