import { portfolioData } from "../data/portfolioData";

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-head">
        <span className="eyebrow">Selected Work</span>
        <h2>Projects</h2>
        <p>A few practical projects I've built while learning and experimenting.</p>
      </div>

      <div className="project-grid">
        {portfolioData.projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>

            <div className="project-foot">
              <span className="project-tag">Student Project</span>
              <span className="project-arrow" aria-hidden="true">&rarr;</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;