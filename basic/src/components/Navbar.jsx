function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <img src="M.png" alt="logo" className="logo-img" />
      </div>

      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

    </nav>
  );
}

export default Navbar;