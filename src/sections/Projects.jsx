
import { motion } from 'framer-motion';

const projects = [
  {
    number: '01',
    title: 'Student Database Management System',
    category: 'Database Management',
    description:
      'A system designed to manage student information efficiently, including student records, data organization, searching and updating student details.',
    technologies: ['Java', 'MySQL', 'JDBC'],
    github: 'https://github.com/nikileswarreddy'
  },
  {
    number: '02',
    title: 'SmartHire – Job Recruitment Platform',
    category: 'Full-Stack Development',
    description:
      'A job recruitment platform connecting job seekers and recruiters. Features include job posting, job searching, applications, saved jobs and applicant management with role-based access.',
    technologies: ['React.js', 'Spring Boot', 'MySQL', 'JPA', 'JWT'],
    github: 'https://github.com/nikileswarreddy'
  }
];

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">

        <p className="section-subtitle">WHAT I'VE BUILT</p>

        <h2 className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="project-top">
                <span>{project.number}</span>
                <span>{project.category}</span>
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>⌘</span> GitHub ↗
                </a>
              </div>

            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
