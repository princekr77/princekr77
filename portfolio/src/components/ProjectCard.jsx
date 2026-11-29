import { ExternalLink, Github, Play } from 'lucide-react';
import { ItchIoIcon, TechGlyph } from './TechIcons';

export function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-thumb-wrap">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="project-thumb"
          loading="lazy"
        />
      </div>

      <div className="project-title-row">
        <Play
          size={13}
          fill="#38d9ff"
          className="project-play-tri"
          aria-hidden="true"
        />
        <h3 className="project-title">{project.title}</h3>
        {project.badge && <span className="project-badge">{project.badge}</span>}
      </div>

      <p className="project-desc">{project.description}</p>

      <div className="project-footer">
        <div className="project-tech-list">
          {project.technologies.map((tech) => (
            <span key={tech.label} className="project-tech-chip">
              <TechGlyph name={tech.icon} size={14} />
              <span>{tech.label}</span>
            </span>
          ))}
        </div>

        {project.links && project.links.length > 0 && (
          <div className="project-links">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-btn"
              >
                {link.type === 'itchio' ? (
                  <ItchIoIcon size={12} />
                ) : link.type === 'github' ? (
                  <Github size={12} />
                ) : (
                  <ExternalLink size={12} />
                )}
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
