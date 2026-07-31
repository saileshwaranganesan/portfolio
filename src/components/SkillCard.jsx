import "./SkillCard.css";

function SkillCard({ name, icon }) {
  return (
    <div className="skill-card" role="listitem" aria-label={name}>
      <div className="skill-icon">{icon}</div>
      <h3>{name}</h3>
    </div>
  );
}

export default SkillCard;
