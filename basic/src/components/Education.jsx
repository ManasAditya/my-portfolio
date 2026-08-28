import { portfolioData } from "../data/portfolioData";

function Education() {
  return (
    <section id="education" className="section">
      <div className="section-head">
        <span className="eyebrow">Education</span>
        <h2>Where I Study</h2>
      </div>

      <div className="education-card">
        <div className="education-dot"></div>

        <div className="education-content">
          <span className="education-year">2026 — Present</span>

          <h3>{portfolioData.college}</h3>

          <h4>{portfolioData.branch}</h4>

          <p>
            Currently pursuing a Diploma in Big Data and Cloud Computing,
            focusing on web development, cloud technologies, databases,
            and software development.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Education;