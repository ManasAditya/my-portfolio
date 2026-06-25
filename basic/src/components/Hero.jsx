function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

<div className="avatar">
  <img src="/manas.png" alt="Manas" />
</div>

        <p className="intro">Hello, I'm</p>

        <h1>
         <span> Manas Aditya Mhatre</span>
        </h1>

        <h3>Big Data & Cloud Computing Student</h3>

        <p>
          Passionate about web development, cloud technologies and building
          practical projects that solve real-world problems.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">
            View Projects
          </a>

          <a href="#contact" className="btn-secondary">
            Contact Me
          </a>
        </div>

      </div>

    </section>
  );
}

export default Hero;