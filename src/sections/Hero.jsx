
import { motion } from 'framer-motion';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="availability">
            <span className="status-dot"></span>
            Open to opportunities
          </div>

          <p className="hero-greeting">HELLO, I'M</p>

          <h1>
            Kokkanti <br />
            <span className="gradient-text">Nikileswar Reddy</span>
          </h1>

          <h2>Aspiring Software Engineer</h2>

          <p className="hero-description">
            Computer Science Engineering student passionate about building
            impactful software solutions. Exploring Java, Data Structures,
            Full-Stack Development and problem solving.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work ↗
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>

            <a href="/resume.pdf" download className="secondary-btn">
              Download Resume ↓
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/nikileswarreddy" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>

            <a href="https://www.linkedin.com/in/nikil728" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="hero-glow"></div>

          <div className="profile-card">
            <div className="profile-top">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="profile-symbol">{"</>"}</div>

            <h3>Building the Future</h3>
            <p>One line of code at a time.</p>

            <div className="profile-tags">
              <span>Java</span>
              <span>React</span>
              <span>Spring Boot</span>
              <span>DSA</span>
            </div>
          </div>

          <div className="floating-tag tag-one">
            ☕ Java Developer
          </div>

          <div className="floating-tag tag-two">
            ✦ Problem Solver
          </div>
        </motion.div>

      </div>

      <div className="scroll-indicator">
        Scroll to explore
      </div>
    </section>
  );
}

export default Hero;
