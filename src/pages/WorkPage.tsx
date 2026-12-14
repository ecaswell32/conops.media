import React from 'react';
import { Link } from 'react-router-dom';
import { TopoBackground } from '../components/TopoBackground';
import { CASE_STUDIES } from '../data/content';

export const WorkPage: React.FC = () => {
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
          <span className="briefing-tag">ARCHIVE // ALL OPERATIONS</span>
          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.4rem, 5vw, 4rem)',
              marginTop: '1.25rem',
              lineHeight: 1.05,
            }}
          >
            Selected Work &amp; Case Studies
          </h1>
          <p
            style={{
              fontSize: '1.08rem',
              color: 'var(--text-secondary)',
              maxWidth: '680px',
              marginTop: '1rem',
              lineHeight: 1.7,
            }}
          >
            Select any operation below to inspect the full master commercial, environment cuts, robotic
            motion sequences, and behind-the-scenes field documentation.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section style={{ padding: '5rem 0 7rem' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {CASE_STUDIES.map((study) => (
            <Link
              key={study.slug}
              to={`/work/${study.slug}`}
              className="reticle-box"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                alignItems: 'center',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 0.25s ease, border-color 0.25s ease',
              }}
            >
              {/* Thumbnail Preview */}
              <div className="video-frame" style={{ border: 'none' }}>
                <img
                  src={study.heroThumbnail}
                  alt={study.client}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>

              {/* Dossier Details */}
              <div
                style={{
                  padding: 'clamp(1.75rem, 3.5vw, 2.75rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: '1.1rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                  <span
                    className="font-mono"
                    style={{ fontSize: '0.72rem', letterSpacing: '0.18em', color: 'var(--accent-tan)' }}
                  >
                    {study.opCode}
                  </span>
                  <span
                    className="font-mono"
                    style={{ fontSize: '0.7rem', letterSpacing: '0.14em', color: 'var(--text-muted)' }}
                  >
                    {study.category}
                  </span>
                </div>

                <h2 className="font-display" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', lineHeight: 1.15 }}>
                  {study.title}
                </h2>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.7 }}>
                  {study.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
