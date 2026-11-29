import { Trophy } from 'lucide-react';
import { EXPERIENCE } from '../data/experience';

export function Experience() {
  return (
    <article id="experience" className="experience-card" aria-labelledby="experience-heading">
      <h2 id="experience-heading" className="hud-section-title experience-title">
        <span className="mobile-section-icon mobile-section-icon--gold" aria-hidden="true">
          <Trophy size={16} color="#fbbf24" />
        </span>
        Experience
      </h2>

      <div className="experience-content">
        {EXPERIENCE.map((item) => (
          <div key={item.id}>
            <div className="exp-header">
              <h3 className="exp-company">{item.company}</h3>
              <span className="exp-period">{item.period}</span>
            </div>
            <p className="exp-role">{item.role}</p>
            <ul className="exp-bullets">
              {item.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}
