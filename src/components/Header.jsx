import { useEffect, useState } from 'react';
import { navLinks } from '../data/content';
import './Header.css';

export default function Header() {
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 860;
      setIsMobile((prev) => {
        if (mobile !== prev) {
          setMenuOpen(false);
          return mobile;
        }
        return prev;
      });
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__bar">
        <a href="#accueil" className="site-header__brand">
          <span className="site-header__kicker">ristorante &amp; bistrot</span>
          <span className="site-header__name">Là Provenza</span>
        </a>

        {isMobile ? (
          <button
            className="site-header__burger"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        ) : (
          <nav className="site-header__nav">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a href="#reserver" className="site-header__cta">
              Réserver
            </a>
          </nav>
        )}
      </div>

      {isMobile && menuOpen && (
        <div className="site-header__mobile-menu">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a href="#reserver" onClick={closeMenu} className="site-header__mobile-cta">
            Réserver une table
          </a>
        </div>
      )}
    </header>
  );
}
