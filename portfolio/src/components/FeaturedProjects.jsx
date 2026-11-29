import { ArrowRight, Star } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/projects';
import { ProjectCard } from './ProjectCard';

export function FeaturedProjects() {
  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-heading">
      <div className="projects-header">
        <h2 id="projects-heading" className="hud-section-title">
          <span className="mobile-section-icon mobile-section-icon--gold" aria-hidden="true">
            <Star size={16} fill="#fbbf24" color="#fbbf24" />
          </span>
          Featured Projects
        </h2>

        <a href="#experimental" className="projects-view-all">
          <span>View All Projects</span>
          <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>

      <div className="projects-grid">
        {FEATURED_PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
