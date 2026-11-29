import { Code2, Gamepad2 } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SocialLinks } from './SocialLinks';

export function Hero() {
  return (
    <section id="top" className="hero-section" aria-label="Hero Introduction">
      <div className="hero-art-banner">
        <span className="hero-tagline-top">{PROFILE.taglineTop}</span>
        <div className="hero-art-fade" />
      </div>

      <div className="hero-body">
        <div className="hero-main">
          <div className="hero-name-row">
            <h1 className="hero-name">{PROFILE.name}</h1>
            <span className="hero-code-badge" aria-hidden="true">
              <Code2 size={26} strokeWidth={2.4} />
            </span>
          </div>

          <p className="hero-role">
            <Gamepad2 size={20} className="hero-role-icon" aria-hidden="true" />
            <span>{PROFILE.role}</span>
          </p>

          <p className="hero-intro">{PROFILE.introduction}</p>

          <SocialLinks links={PROFILE.socialLinks} variant="pill" />
        </div>

        <div className="hero-tagline-right" aria-hidden="true">
          {PROFILE.taglineRight.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
