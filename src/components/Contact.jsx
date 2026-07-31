import "./Contact.css";
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h2>Let’s build something meaningful together.</h2>
        <p>
          I’m always interested in high-impact product ideas, collaborative builds, and conversations
          around modern web development.
        </p>
      </div>

      <div className="contact-grid">
        <form className="contact-card contact-form" onSubmit={(event) => event.preventDefault()}>
          <label>
            Name
            <input type="text" placeholder="Your name" aria-label="Your name" />
          </label>
          <label>
            Email
            <input type="email" placeholder="you@example.com" aria-label="Your email" />
          </label>
          <label>
            Message
            <textarea rows="5" placeholder="Tell me about your idea" aria-label="Your message" />
          </label>
          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </form>

        <div className="contact-card contact-details">
          <a href="mailto:saileshwaran350@gmail.com" className="detail-item">
            <FaEnvelope />
            <span>saileshwaran350@gmail.com</span>
          </a>
          <a href="tel:+919444423237" className="detail-item">
            <FaPhoneAlt />
            <span>+91 94444 23237</span>
          </a>
          <a href="https://github.com/saileshwaranganesan" target="_blank" rel="noreferrer" className="detail-item">
            <FaGithub />
            <span>github.com/saileshwaranganesan</span>
          </a>
          <a href="https://www.linkedin.com/in/saileshwaran-ganesan-a8b2a832a/" target="_blank" rel="noreferrer" className="detail-item">
            <FaLinkedin />
            <span>linkedin.com/in/saileshwaran-ganesan</span>
          </a>
          <div className="detail-item">
            <FaMapMarkerAlt />
            <span>Chennai, Tamil Nadu, India</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
