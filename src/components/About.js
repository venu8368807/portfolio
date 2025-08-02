
import { motion } from 'framer-motion';

function About() {
  return (
    <section id="about">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>
        <div className="row about-wrapper">
          <motion.div
            className="col-md-6 col-sm-12"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img className="img-fluid rounded shadow-lg" 
            src={"profile.jpg"} alt="Profile" />
          </motion.div>
          <motion.div
            className="col-md-6 col-sm-12"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="about-wrapper__info-text">
              I’m a frontend developer who loves working with startups to create clean, fast, and user-focused web applications. Skilled in React and modern web technologies, I’m eager to contribute to innovative projects and grow as a developer.
            </p>
            <p className="about-wrapper__info-text">
              I love experimenting with new tools and frameworks to create smooth, engaging user experiences. Every project I build is a chance to learn, improve, and deliver something valuable for users.
            </p>
            <a className="cta-btn cta-btn--resume" href="/vb_resume.pdf" target="_blank" rel="noreferrer">
              View Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
