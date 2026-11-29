import { Wrench } from 'lucide-react';
import { TECH_ARSENAL } from '../data/skills';
import { TechGlyph } from './TechIcons';

export function TechArsenal() {
  return (
    <section id="arsenal" className="arsenal-section" aria-labelledby="arsenal-heading">
      <h2 id="arsenal-heading" className="hud-section-title arsenal-title">
        <span className="mobile-section-icon" aria-hidden="true">
          <Wrench size={16} />
        </span>
        Tech Arsenal
      </h2>

      <div className="arsenal-grid">
        {TECH_ARSENAL.map((skill) => (
          <div key={skill.id} className="arsenal-item">
            <div className="arsenal-icon">
              <TechGlyph name={skill.icon} size={23} />
            </div>
            <span className="arsenal-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
