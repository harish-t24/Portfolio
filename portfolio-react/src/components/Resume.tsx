export function Resume() {
  return (
    <section id="resume" className="content-section">
      <div className="section-header reveal">
        <h5>DOWNLOAD</h5>
        <h1>Resume</h1>
      </div>

      <div className="resume-wrapper">
        <img src="Resume_page1.png" alt="Harish T Resume Page 1" className="resume-preview" loading="lazy" />
        <img src="Resume_page2.png" alt="Harish T Resume Page 2" className="resume-preview" loading="lazy" />
      </div>

      <div className="resume-download">
        <a href="Harish_Resume.pdf" download className="btn btn-primary">
          <i className="fas fa-download" /> Download Resume
        </a>
      </div>
    </section>
  );
}
