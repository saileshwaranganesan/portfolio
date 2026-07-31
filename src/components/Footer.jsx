import "./Footer.css";
import { FaArrowUp, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <h3>Saileshwaran G.</h3>
          <p>Crafting thoughtful digital experiences with modern frontend engineering.</p>
        </div>
        <div className="footer-socials" aria-label="Social links">
          <a href="https://github.com/saileshwaranganesan" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/saileshwaran-ganesan-a8b2a832a/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="mailto:saileshwaran350@gmail.com" aria-label="Email">
            <FaEnvelope />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Saileshwaran Ganesan. All rights reserved.</p>
        <a className="back-to-top" href="#home" aria-label="Back to top">
          <FaArrowUp />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
