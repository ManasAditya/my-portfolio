import { useEffect, useState } from "react";

import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 250);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    <div className={`app ${scrolled ? "scrolled" : ""}`}>

      <div className="blur3"></div>

      {/* Thunder Effects */}

      <div className="star star1">
        <img src="/thunder.png" alt="" />
      </div>

      <div className="star star2">
        <img src="/thunder.png" alt="" />
      </div>

      <div className="star star3">
        <img src="/thunder.png" alt="" />
      </div>

      <div className="star star4">
        <img src="/thunder.png" alt="" />
      </div>

      <div className="star star5">
        <img src="/thunder.png" alt="" />
      </div>

      <Navbar />

      <Hero />

      <About />

      <Skills />

      <Projects />

      <Education />

      <Contact />

      <Footer />

    </div>
  );
}

export default App;