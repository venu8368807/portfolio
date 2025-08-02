
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { FaSun, FaMoon } from 'react-icons/fa';

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container nav-container">
        <h2 className="logo">Venu<span>Dev</span></h2>
        <ul className="nav-links">
          <li><Link to="hero" smooth={true} duration={600}>Home</Link></li>
          <li><Link to="about" smooth={true} duration={600}>About</Link></li>
          <li><Link to="projects" smooth={true} duration={600}>Projects</Link></li>
          <li><Link to="contact" smooth={true} duration={600}>Contact</Link></li>
        </ul>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? <FaMoon size={20} /> : <FaSun size={20} />}
        </button>
      </div>
    </motion.nav>
  );
}

export default Navbar;
