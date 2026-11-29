import { FlaskConical, Play } from 'lucide-react';
import { EXPERIMENTAL_PROJECTS } from '../data/projects';

export function ExperimentalProjects() {
  return (
    <section
      id="experimental"
      className="experimental-section"
      aria-labelledby="experimental-heading"
    >
      <h2 id="experimental-heading" className="hud-section-title experimental-title">
        <span className="mobile-section-icon" aria-hidden="true">
          <FlaskConical size={16} />
        </span>
        Experimental Projects
      </h2>

      <div className="experimental-grid">
        {EXPERIMENTAL_PROJECTS.map((project) => (
          <article key={project.id} className="exp-project-card">
            <div className="exp-project-thumb-wrap">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="exp-project-thumb"
                loading="lazy"
              />
            </div>

            <div className="exp-project-info">
              <div className="exp-project-heading">
                <Play
                  size={13}
                  fill="#38d9ff"
                  className="project-play-tri"
                  aria-hidden="true"
                />
                <h3 className="exp-project-name">{project.title}</h3>
              </div>
              <p className="exp-project-desc">{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
