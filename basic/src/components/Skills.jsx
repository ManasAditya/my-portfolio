import { portfolioData } from "../data/portfolioData";

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-head">
        <span className="eyebrow">What I Work With</span>
        <h2>Skills</h2>
        <p>Tools and technologies I use to build and ship projects.</p>
      </div>

      <div className="skills-grid">
        {portfolioData.skills.map((skill, index) => (
          <div key={index} className="skill-card">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;