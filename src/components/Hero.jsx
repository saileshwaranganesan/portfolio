import "./Hero.css";
import profile from "../assets/profile.png";
import resume from "../assets/Resume.pdf";
import { FaArrowRight, FaDownload, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-copy fade-in-up">
          <p className="eyebrow">Full Stack Developer • AI Enthusiast</p>
          <h1>Building elegant digital experiences with modern web technologies.</h1>
          <h3>React • Java • Spring Boot • MySQL</h3>
          <p>
            I craft fast, accessible, and polished web applications that combine thoughtful UI,
            scalable architecture, and a strong product mindset.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href={resume} download>
              <FaDownload /> Download Resume
            </a>
            <a className="btn btn-secondary" href="#projects">
              Explore Projects <FaArrowRight />
            </a>
          </div>

          <div className="social-links" role="list" aria-label="Social links">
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

        <div className="hero-visual fade-in-up">
          <div className="hero-image-card">
            <img src={profile} alt="Portrait of Saileshwaran Ganesan" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
