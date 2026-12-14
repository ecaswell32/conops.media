import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TopoBackground } from '../components/TopoBackground';
import { ConOpsMark } from '../components/ConOpsLogo';
import { SITE_INFO, TEAM_MEMBERS } from '../data/content';

export const AboutPage: React.FC = () => {
  return (
    <div style={{ paddingTop: '68px' }}>
      {/* Header */}
      <section
        className="tactical-grid-bg"
        style={{
          padding: '5.5rem 0 4rem',
          borderBottom: '1px solid var(--border-subtle)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <TopoBackground opacity={0.12} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="briefing-tag">PERSONNEL // CONCEPT OF OPERATIONS</span>
          <h1
            className="font-display"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', marginTop: '1.25rem', lineHeight: 1.05 }}
          >
            Strategy in Every Frame.
          </h1>
          <p
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-secondary)',
              maxWidth: '720px',
              marginTop: '1.1rem',
              lineHeight: 1.75,
            }}
          >
            ConOps ({SITE_INFO.fullName}) was built on a simple premise: tactical and defense brands deserve
            filmmaking that respects both the craft of cinema and the reality of the field. From pre-production
            logistics to robotic motion control and post-production, every frame serves a strategic objective.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section style={{ padding: '5.5rem 0 7rem' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem',
            }}
          >
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="reticle-box"
                style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
              >
                <div
                  style={{
                    aspectRatio: '1 / 1',
                    backgroundColor: '#1f1f1f',
                    position: 'relative',
                    overflow: 'hidden',
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center top',
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.85rem',
                        background:
                          'radial-gradient(circle at center, rgba(202,190,158,0.14) 0%, rgba(20,20,20,0.95) 70%)',
                      }}
                    >
                      <ConOpsMark size={64} />
                      <span
                        className="font-mono"
                        style={{ fontSize: '0.72rem', letterSpacing: '0.2em', color: 'var(--text-muted)' }}
                      >
                        HEADSHOT PENDING // {member.callsign}
                      </span>
                    </div>
                  )}
                  <span
                    className="font-mono"
                    style={{
                      position: 'absolute',
                      top: '0.85rem',
                      left: '0.85rem',
                      fontSize: '0.66rem',
                      letterSpacing: '0.16em',
                      padding: '0.28rem 0.6rem',
                      backgroundColor: 'rgba(17, 17, 17, 0.85)',
                      border: '1px solid var(--border-medium)',
                      color: 'var(--accent-tan)',
                    }}
                  >
                    {member.callsign}
                  </span>
                </div>

                <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', flex: 1 }}>
                  <h2 style={{ fontSize: '1.35rem', fontWeight: 600 }}>{member.name}</h2>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.72rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-tan)',
                    }}
                  >
                    {member.role}
                  </div>
                  <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginTop: '0.4rem' }}>
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center' }}>
            <Link to="/contact" className="btn-tactical">
              Work With ConOps <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
