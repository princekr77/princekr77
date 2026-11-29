import { PROFILE } from '../data/profile';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  return (
    <footer className="footer-section" aria-label="Footer">
      <p className="footer-motto">{PROFILE.footer.motto}</p>

      <div className="footer-connect">
        <span className="footer-connect-label">{PROFILE.footer.connectLabel}</span>
        <SocialLinks links={PROFILE.socialLinks} variant="icon" />
      </div>
    </footer>
  );
}
