import SkillCard from "./SkillCard";
import "./Skills.css";
import { FaCss3Alt, FaGitAlt, FaGithub, FaHtml5, FaJava, FaReact } from "react-icons/fa";
import { SiJavascript, SiMysql, SiSpringboot } from "react-icons/si";

function Skills() {
  const skills = [
    { name: "Java", icon: <FaJava /> },
    { name: "Spring Boot", icon: <SiSpringboot /> },
    { name: "React", icon: <FaReact /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "HTML", icon: <FaHtml5 /> },
    { name: "CSS", icon: <FaCss3Alt /> },
    { name: "MySQL", icon: <SiMysql /> },
    { name: "Git", icon: <FaGitAlt /> },
    { name: "GitHub", icon: <FaGithub /> },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-heading">
        <p className="eyebrow">Skills</p>
        <h2>Hands-on expertise across the modern web stack.</h2>
        <p>
          I focus on building reliable interfaces and robust application logic with practical experience
          across frontend, backend, and data-focused workflows.
        </p>
      </div>

      <div className="skills-container">
        {skills.map((skill) => (
          <SkillCard key={skill.name} name={skill.name} icon={skill.icon} />
        ))}
      </div>
    </section>
  );
}

export default Skills;
