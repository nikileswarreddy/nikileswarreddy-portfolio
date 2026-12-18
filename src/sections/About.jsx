
import { motion } from 'framer-motion';

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-subtitle">GET TO KNOW ME</p>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>

          <div className="about-content">
            <div className="about-text">
              <h3>I'm an aspiring Software Engineer.</h3>
              <p>
                I'm a Computer Science Engineering student specializing in
                Artificial Intelligence, passionate about technology and
                software development.
              </p>
              <p>
                I enjoy solving problems, learning new technologies and
                building practical applications. My interests include Java,
                Data Structures and Algorithms, Full-Stack Development and
                Software Engineering.
              </p>
              <p>
                I'm continuously improving my technical skills and looking
                forward to contributing to meaningful projects.
              </p>
            </div>

            <div className="about-stats">
              <div className="stat-card">
                <h3>2027</h3>
                <p>Graduation Year</p>
              </div>
              <div className="stat-card">
                <h3>Java</h3>
                <p>Core Strength</p>
              </div>
              <div className="stat-card">
                <h3>DSA</h3>
                <p>Problem Solving</p>
              </div>
              <div className="stat-card">
                <h3>AI</h3>
                <p>Specialization</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
