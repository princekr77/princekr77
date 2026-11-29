import { SocialGlyph } from './TechIcons';

export function SocialLinks({ links, variant = 'pill' }) {
  if (variant === 'icon') {
    return (
      <div className="social-icons-row">
        {links.map((item) => (
          <a
            key={item.id}
            href={item.href}
            aria-label={item.label}
            title={item.label}
            className="social-icon-btn"
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
          >
            <SocialGlyph id={item.id} size={17} />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="social-pills">
      {links.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className="social-pill"
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noopener noreferrer' : undefined}
        >
          <SocialGlyph id={item.id} size={16} />
          <span>{item.label}</span>
        </a>
      ))}
    </div>
  );
}
