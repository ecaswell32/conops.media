import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ConOpsWordmark } from './ConOpsLogo';

const NAV_LINKS = [
  { label: 'Mission', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setPastHero(window.scrollY > window.innerHeight * 0.75);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hideLogo = location.pathname === '/' && !pastHero;

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={hideLogo && !mobileOpen ? 'navbar-mobile-clear' : undefined}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: scrolled || mobileOpen ? 'rgba(17, 17, 17, 0.9)' : 'rgba(17, 17, 17, 0.35)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-subtle)',
        transition: 'background-color 0.35s ease, backdrop-filter 0.35s ease, border-color 0.35s ease',
      }}
    >
      <div
        className="container"
        style={{
          height: '68px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '2rem',
        }}
      >
        <Link
          to="/"
          aria-label="ConOps Home"
          style={{
            display: 'flex',
            alignItems: 'center',
            opacity: hideLogo ? 0 : 1,
            pointerEvents: hideLogo ? 'none' : 'auto',
            transition: 'opacity 0.35s ease',
          }}
        >
          <ConOpsWordmark />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2.25rem',
          }}
          className="desktop-nav"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className="font-mono"
                style={{
                  fontSize: '0.75rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: active ? 'var(--accent-tan)' : 'var(--text-secondary)',
                  position: 'relative',
                  padding: '0.25rem 0',
                  transition: 'color 0.2s ease',
                }}
              >
                {item.label}
                {active && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '-2px',
                      left: 0,
                      right: 0,
                      height: '1px',
                      backgroundColor: 'var(--accent-tan)',
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link
            to="/contact"
            className="btn-tactical"
            style={{ padding: '0.55rem 1.15rem', fontSize: '0.7rem' }}
          >
            Contact
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="mobile-nav-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          style={{
            display: 'none',
            padding: '0.4rem',
            color: 'var(--accent-tan)',
          }}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            backgroundColor: 'rgba(17, 17, 17, 0.98)',
            borderTop: '1px solid var(--border-subtle)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.15rem',
          }}
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="font-mono"
              style={{
                fontSize: '0.9rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: isActive(item.to) ? 'var(--accent-tan)' : 'var(--text-primary)',
                padding: '0.4rem 0',
              }}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contact" className="btn-tactical" style={{ marginTop: '0.5rem' }}>
            Contact
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-nav-toggle {
            display: inline-flex !important;
          }
          .navbar-mobile-clear {
            background-color: transparent !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
            border-bottom-color: transparent !important;
          }
        }
      `}</style>
    </header>
  );
};
