import { Code2, GraduationCap, Target, User } from 'lucide-react';
import { PROFILE } from '../data/profile';

function ProfileItemIcon({ type }) {
  switch (type) {
    case 'education':
      return <GraduationCap size={22} className="profile-item-icon" aria-hidden="true" />;
    case 'code':
      return <Code2 size={22} className="profile-item-icon" aria-hidden="true" />;
    case 'target':
      return <Target size={22} className="profile-item-icon" aria-hidden="true" />;
    case 'status':
      return <span className="profile-status-dot" aria-hidden="true" />;
    default:
      return null;
  }
}

export function PlayerProfile() {
  return (
    <section id="profile" className="profile-section" aria-labelledby="profile-heading">
      <h2 id="profile-heading" className="hud-section-title profile-title">
        <span className="mobile-section-icon" aria-hidden="true">
          <User size={16} />
        </span>
        Player Profile
      </h2>

      <div className="profile-grid">
        {PROFILE.playerProfile.map((item) => (
          <div key={item.id} className="profile-item">
            <ProfileItemIcon type={item.icon} />
            <div>
              <div className="profile-item-label">{item.label}</div>
              <div className="profile-item-value">{item.value}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
