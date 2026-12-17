import { useEffect, useRef, useState } from 'react';
import { LINKS } from '../data.js';
import { CloseIcon, DownloadIcon, MenuIcon, MoonIcon, SunIcon } from './Icons.jsx';

export default function Navbar({ tabs, active, onSelect, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  // Close mobile menu when active tab changes (e.g. via scroll/swipe/keyboard).
  useEffect(() => {
    setMenuOpen(false);
  }, [active]);

  // Close mobile menu on Escape or outside click.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  const handleSelect = (i) => {
    onSelect(i);
    setMenuOpen(false);
  };

  const onTabKeyDown = (e) => {
    // Roving focus inside the tablist (global handler switches the page).
    if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      handleSelect(e.key === 'Home' ? 0 : tabs.length - 1);
    }
  };

  const isDark = theme === 'dark';

  return (
    <header ref={headerRef} className={`nav${menuOpen ? ' is-menu-open' : ''}`}>
      <div className="nav-inner">
        <button
          type="button"
          className="brand"
          onClick={() => handleSelect(0)}
          aria-label="Samyog Subedi — go to Home"
        >
          <span className="brand-mark" aria-hidden="true">SS</span>
          <span className="brand-name">
            Samyog<span className="brand-accent"> Subedi</span>
          </span>
        </button>

        <nav id="nav-menu" className="nav-tabs-wrap" aria-label="Pages">
          <div className="nav-tabs-collapse">
            <div className="nav-tabs" role="tablist" onKeyDown={onTabKeyDown}>
              {tabs.map((t, i) => {
                const selected = i === active;
                return (
                  <button
                    key={t.id}
                    id={`tab-${t.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={selected ? `panel-${t.id}` : undefined}
                    tabIndex={selected ? 0 : -1}
                    className={`nav-tab${selected ? ' is-active' : ''}`}
                    onClick={() => handleSelect(i)}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        <div className="nav-actions">
          <a
            className="nav-cv"
            href={`${import.meta.env.BASE_URL}${LINKS.resume}`}
            download="subedi-samyog-resume.pdf"
            title="Download CV (PDF)"
            aria-label="Download CV (PDF)"
          >
            <DownloadIcon size={15} />
            <span className="nav-cv-label">CV</span>
          </a>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            <span className={`theme-icon${isDark ? '' : ' is-visible'}`}>
              <MoonIcon size={17} />
            </span>
            <span className={`theme-icon${isDark ? ' is-visible' : ''}`}>
              <SunIcon size={17} />
            </span>
          </button>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            title={menuOpen ? 'Close menu' : 'Menu'}
          >
            {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
