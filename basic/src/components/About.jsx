function About() {
  return (
    <section id="about" className="section">
      <div className="section-head">
        <span className="eyebrow">Who I Am</span>
        <h2>About Me</h2>
      </div>

      <div className="about-grid">
        <p className="about-lead">
          I am currently pursuing a Diploma in Big Data and Cloud Computing at
          Bhausaheb Vartak Polytechnic. I enjoy building web applications,
          learning new technologies and improving my development skills through
          practical, real-world projects.
        </p>

        <div className="about-facts">
          <div className="fact-card">
            <span className="fact-label">College</span>
            <span className="fact-value">Bhausaheb Vartak Polytechnic</span>
          </div>
          <div className="fact-card">
            <span className="fact-label">Branch</span>
            <span className="fact-value">Big Data &amp; Cloud Computing</span>
          </div>
          <div className="fact-card">
            <span className="fact-label">Focus</span>
            <span className="fact-value">Web Apps &amp; Cloud</span>
          </div>
          <div className="fact-card">
            <span className="fact-label">Status</span>
            <span className="fact-value">Actively Building</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;