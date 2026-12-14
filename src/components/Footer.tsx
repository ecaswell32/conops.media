import React from 'react';
import { Link } from 'react-router-dom';
import { ConOpsWordmark } from './ConOpsLogo';
import { SITE_INFO } from '../data/content';

export const Footer: React.FC = () => {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        backgroundColor: '#0e0e0e',
        padding: '4rem 0 2.5rem',
        position: 'relative',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2.5rem',
            paddingBottom: '3rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.9rem' }}>
            <ConOpsWordmark />
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: '280px' }}>
              {SITE_INFO.fullName}. {SITE_INFO.tagline}
            </p>
            <span
              className="font-mono"
              style={{ fontSize: '0.7rem', letterSpacing: '0.14em', color: 'var(--text-muted)' }}
            >
              {SITE_INFO.coordinates}
            </span>
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <span
              className="font-mono"
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--accent-tan)',
                marginBottom: '0.25rem',
              }}
            >
              Navigation
            </span>
            <Link to="/" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Mission Briefing
            </Link>
            <Link to="/work" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Work &amp; Case Studies
            </Link>
            <Link to="/about" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              About ConOps
            </Link>
            <Link to="/contact" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Contact
            </Link>
          </div>

          {/* HQ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span
              className="font-mono"
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--accent-tan)',
                marginBottom: '0.25rem',
              }}
            >
              Headquarters
            </span>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {SITE_INFO.address.street}
              <br />
              {SITE_INFO.address.suite}
              <br />
              {SITE_INFO.address.cityStateZip}
            </p>
          </div>

          {/* Direct Comms */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <span
              className="font-mono"
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--accent-tan)',
                marginBottom: '0.25rem',
              }}
            >
              Direct Comms
            </span>
            {SITE_INFO.contacts.map((c) => (
              <a
                key={c.email}
                href={`mailto:${c.email}`}
                className="font-mono"
                style={{ fontSize: '0.84rem', color: 'var(--text-primary)' }}
              >
                {c.email}
              </a>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingTop: '1.75rem',
          }}
        >
          <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.12em' }}>
            &copy; {new Date().getFullYear()} CONOPS MEDIA // CONCEPT OF OPERATIONS. ALL RIGHTS RESERVED.
          </span>
          <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.12em' }}>
            STATUS // OPERATIONAL
          </span>
        </div>
      </div>
    </footer>
  );
};
