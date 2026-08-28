import { portfolioData } from "../data/portfolioData";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="eyebrow">Hello, I'm</span>

        <h1>
          Manas Aditya <span className="accent-text">Mhatre</span>
        </h1>

        <p className="hero-role">Big Data &amp; Cloud Computing Student</p>

        <p className="hero-desc">
          Passionate about web development, cloud technologies and building
          practical projects that solve real-world problems.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn">
            View Projects
          </a>
          <a href="#contact" className="btn-secondary">
            Contact Me
          </a>
        </div>

        <div className="hero-links">
          <a href="https://www.linkedin.com/in/manas-a-02a9653a5" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://www.instagram.com/manas.aditya24?igsh=YW5jdmE4a3I0ODZr" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={`mailto:${portfolioData.email}`}>Email</a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="avatar-frame">
          <img src="/manas.png" alt="Manas Aditya Mhatre" />
        </div>
      </div>
    </section>
  );
}

export default Hero;