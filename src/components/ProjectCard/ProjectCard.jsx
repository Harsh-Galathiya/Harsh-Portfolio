import './ProjectCard.css';

export default function ProjectCard({ title, description, tags, githubLink, demoLink, imageSrc }) {
  return (
    <div className="project-card glass-panel">
      {imageSrc ? (
        <div className="project-image-container">
          <img src={imageSrc} alt={title} className="project-image" />
        </div>
      ) : (
        <div className="project-image-placeholder">
          <span className="text-gradient font-semibold">&lt; /&gt; {title}</span>
        </div>
      )}
      
      <div className="project-info">
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>
        
        <div className="project-tags">
          {tags.map((tag, idx) => (
            <span key={idx} className="project-tag">{tag}</span>
          ))}
        </div>
        
        <div className="project-links">
          {githubLink && (
            <a 
              href={githubLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-link github"
              aria-label={`View source code for ${title}`}
            >
              GitHub
            </a>
          )}
          {demoLink && (
            <a 
              href={demoLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-link demo"
              aria-label={`View live demo for ${title}`}
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
