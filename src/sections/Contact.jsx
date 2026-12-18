
import { motion } from 'framer-motion';

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">

        <p className="section-subtitle">LET'S CONNECT</p>

        <h2 className="section-title">
          Get In <span className="gradient-text">Touch</span>
        </h2>

        <div className="contact-content">

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Let's build something together.</h3>

            <p>
              I'm open to opportunities, collaborations and interesting
              software development projects. Feel free to connect with me.
            </p>

            <div className="contact-item">
              <span>Email</span>
              <a href="mailto:nikileswarreddy728@gmil.com">
                nikileswarreddy728@gmail.com
              </a>
            </div>

            <div className="contact-item">
              <span>GitHub</span>
              <a href="https://github.com/nikileswarreddy" target="_blank" rel="noreferrer">
                github.com/nikileswarreddy ↗
              </a>
            </div>

            <div className="contact-item">
              <span>LinkedIn</span>
              <a href="https://www.linkedin.com/in/nikil728" target="_blank" rel="noreferrer">
                Connect on LinkedIn ↗
              </a>
            </div>
          </motion.div>

          <motion.div
            className="contact-message"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Have a project in mind?</h3>
            <p>I'd love to hear from you.</p>

            <a
              href="mailto:your-email@example.com"
              className="primary-btn"
            >
              Send Me an Email ↗
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
