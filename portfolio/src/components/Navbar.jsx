import { useEffect, useState } from 'react';
import { Gamepad2, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Profile', href: '#profile' },
  { label: 'Tech Arsenal', href: '#arsenal' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Experimental', href: '#experimental' },
  { label: 'Education', href: '#education' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 681px)');
    const handleChange = (e) => {
      if (e.matches) setMenuOpen(false);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Primary Navigation">
        <a href="#top" className="navbar-brand" onClick={handleLinkClick}>
          <Gamepad2 size={18} className="navbar-brand-accent" />
          <span>
            PRINCE <span className="navbar-brand-accent">// UNITY</span>
          </span>
        </a>

        <ul className="navbar-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="navbar-link">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="navbar-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="navbar-mobile-menu is-open">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="navbar-link"
              onClick={handleLinkClick}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
