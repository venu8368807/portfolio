
import { motion } from 'framer-motion';

function Hero() {
  return (
    <section id="hero" className="jumbotron">
      <div className="container">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-title"
        >
          Hi, my name is <span className="text-color-main">Venu Bellamkonda</span>
          <br />
          I'm a Frontend Developer.
        </motion.h1>
        <p className="hero-cta">
          <a className="cta-btn cta-btn--hero" href="#about">Know more</a>
        </p>
      </div>
    </section>
  );
}

export default Hero;
