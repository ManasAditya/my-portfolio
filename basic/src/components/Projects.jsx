import { portfolioData } from "../data/portfolioData";

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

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

          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;