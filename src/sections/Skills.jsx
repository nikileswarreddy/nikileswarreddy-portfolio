
import { motion } from 'framer-motion';

const skillGroups = [
  {
    title: 'Programming Languages',
    skills: ['Java', 'JavaScript', 'Python']
  },
  {
    title: 'Frontend Development',
    skills: ['HTML', 'CSS', 'React.js']
  },
  {
    title: 'Backend Development',
    skills: ['Spring Boot', 'REST APIs', 'MySQL']
  },
  {
    title: 'Tools & Concepts',
    skills: ['Git', 'GitHub', 'Data Structures', 'OOP']
  }
];

function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <p className="section-subtitle">MY TECHNICAL EXPERTISE</p>
        <h2 className="section-title">
          Skills & <span className="gradient-text">Technologies</span>
        </h2>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <motion.div
              className="skill-card"
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
