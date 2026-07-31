import "./Projects.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "AI Productivity Dashboard",
      description:
        "A polished dashboard experience focused on data clarity, performance, and intuitive workflows.",
      tags: ["React", "CSS", "JavaScript"],
      github: "#",
      demo: "#",
    },
    {
      title: "Enterprise Admin Console",
      description:
        "A premium admin experience designed for monitoring operations, users, and analytics in one place.",
      tags: ["React", "Java", "Spring Boot"],
      github: "#",
      demo: "#",
    },
    {
      title: "Modern E-Commerce Platform",
      description:
        "A refined storefront experience with product discovery, smooth interactions, and responsive design.",
      tags: ["React", "MySQL", "REST API"],
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>Selected work with a premium, product-driven feel.</h2>
        <p>
          These placeholder projects reflect the kind of polished, scalable interfaces I enjoy building for modern products.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title} style={{ animationDelay: `${index * 120}ms` }}>
            <div className="project-image" aria-hidden="true" />
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-list">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-actions">
                <a className="btn btn-secondary" href={project.github}>
                  <FaGithub /> GitHub
                </a>
                <a className="btn btn-primary" href={project.demo}>
                  <FaExternalLinkAlt /> Live Demo
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
