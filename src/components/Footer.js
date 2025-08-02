
import { FaLinkedin, FaGithub } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer navbar-static-bottom">
      <div className="container">
        <div className="social-links">
          <a href="https://www.linkedin.com/in/venubellamkonda8368/" target="_blank" rel="noreferrer">
            <FaLinkedin size={30} />
          </a>
          <a href="https://github.com/venu8368807" target="_blank" rel="noreferrer">
            <FaGithub size={30} />
          </a>
        </div>
        <hr />
        <p className="footer__text">
          © 2025 - Designed and Developed by Venu Bellamkonda
        </p>
      </div>
    </footer>
  );
}

export default Footer;
