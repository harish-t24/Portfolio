interface FloatingButtonsProps {
  showTopBtn: boolean;
}

export function FloatingButtons({ showTopBtn }: FloatingButtonsProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <button
        id="topBtn"
        type="button"
        aria-label="Back to top"
        style={{ display: showTopBtn ? 'flex' : 'none' }}
        onClick={scrollToTop}
      >
        <i className="fa-solid fa-arrow-up-long" />
      </button>

      <a href="Harish_Resume.pdf" download className="floating-resume">
        <i className="fas fa-download" /> Resume
      </a>
    </>
  );
}
