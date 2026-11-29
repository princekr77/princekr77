import { Award } from 'lucide-react';
import { EXTRACURRICULAR } from '../data/experience';

export function Achievements() {
  return (
    <article id="extracurricular" className="achievements-card" aria-labelledby="extracurricular-heading">
      <h2 id="extracurricular-heading" className="hud-section-title achievements-title">
        <span className="mobile-section-icon mobile-section-icon--gold" aria-hidden="true">
          <Award size={16} color="#fbbf24" />
        </span>
        Extracurricular
      </h2>

      <div className="achievements-content">
        {EXTRACURRICULAR.map((item) => (
          <div key={item.id}>
            <div className="ach-header">
              <h3 className="ach-title">{item.title}</h3>
              <span className="ach-period">{item.period}</span>
            </div>
            <p className="ach-role">{item.role}</p>
            <p className="ach-desc">{item.description}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
