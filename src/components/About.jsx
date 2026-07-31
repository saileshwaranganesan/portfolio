import "./About.css";

function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-heading">
        <p className="eyebrow">About</p>
        <h2>Designing thoughtful products with a strong engineering foundation.</h2>
        <p>
          I’m an AI & Data Science student who loves building modern, user-centered web experiences
          with clean architecture, thoughtful interaction design, and reliable performance.
        </p>
      </div>

      <div className="about-grid">
        <article className="about-card about-card-large">
          <h3>Professional Snapshot</h3>
          <p>
            My focus is creating full-stack applications that feel polished from the first interaction
            to the final deployment. I enjoy working across frontend and backend systems with a strong
            emphasis on maintainability and quality.
          </p>
          <ul className="quick-facts">
            <li>Second-year AI & Data Science student</li>
            <li>Passionate about clean UI and scalable architecture</li>
            <li>Interested in products that solve real problems</li>
          </ul>
        </article>

        <div className="about-stack">
          <article className="about-card">
            <h3>Education</h3>
            <p>AI & Data Science undergraduate with a strong interest in software engineering.</p>
          </article>
          <article className="about-card">
            <h3>Experience</h3>
            <p>Building personal projects, web apps, and polished interfaces with React and Java.</p>
          </article>
          <article className="about-card">
            <h3>Technologies</h3>
            <p>React, JavaScript, Java, Spring Boot, MySQL, Git, GitHub and modern CSS.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default About;
