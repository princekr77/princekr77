import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/experience';

export function Education() {
  return (
    <section id="education" className="education-section" aria-labelledby="education-heading">
      <h2 id="education-heading" className="hud-section-title education-title">
        <span className="mobile-section-icon" aria-hidden="true">
          <GraduationCap size={16} />
        </span>
        Education
      </h2>

      <div className="education-list">
        {EDUCATION.map((item) => (
          <div key={item.id} className="education-item">
            <span className="education-degree">{item.degree}:</span>
            <span className="education-meta-group">
              {item.period && (
                <>
                  <span className="education-meta">{item.period}</span>
                  <span className="education-separator" aria-hidden="true">
                    {' | '}
                  </span>
                </>
              )}
              <span className="education-meta">{item.metric}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
