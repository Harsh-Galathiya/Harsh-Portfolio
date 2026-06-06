import './SkillBadge.css';

export default function SkillBadge({ name, icon }) {
  return (
    <div className="skill-badge glass-panel">
      {icon && <span className="skill-icon">{icon}</span>}
      <span className="skill-name">{name}</span>
    </div>
  );
}
