import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Crosshair, MapPin, Mail, ShieldCheck } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { TopoBackground } from '../components/TopoBackground';
import { CAPABILITIES, CASE_STUDIES, SITE_INFO } from '../data/content';

export const HomePage: React.FC = () => {
  return (
    <div>
      {/* 1. Layered PSD Hero Section */}
      <HeroSection />

      {/* 2. Mission Briefing / Concept of Operations */}
      <section
        className="tactical-grid-bg"
        style={{
          position: 'relative',
          padding: '7rem 0',
          borderTop: '1px solid var(--border-subtle)',
          overflow: 'hidden',
        }}
      >
        <TopoBackground opacity={0.11} undulate />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '880px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
              <span className="briefing-tag">SEC-01 // CONCEPT OF OPERATIONS</span>
              <span
                className="font-mono"
                style={{ fontSize: '0.72rem', letterSpacing: '0.16em', color: 'var(--text-muted)' }}
              >
                CLASSIFICATION: UNCLASSIFIED // PUBLIC BRIEF
              </span>
            </div>

            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.1rem, 4.5vw, 3.6rem)',
                lineHeight: 1.06,
                letterSpacing: '-0.01em',
                color: 'var(--text-primary)',
              }}
            >
              Tactical &amp; Military Media Built Around{' '}
              <span style={{ color: 'var(--accent-tan)' }}>Operational Authenticity.</span>
            </h2>

            <p style={{ fontSize: '1.12rem', color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: '740px' }}>
              ConOps—short for Concept of Operations—is a specialized media production house built for defense,
              firearms, and tactical gear brands. We don&apos;t stage generic action. We pair cinema-grade
              production with real SWAT, Army Special Forces, and Navy SEAL
              operators in authentic environments.
            </p>
          </div>

          {/* 3 Capabilities Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '1.5rem',
              marginTop: '3.75rem',
            }}
          >
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="reticle-box"
                style={{
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.72rem',
                      letterSpacing: '0.18em',
                      color: 'var(--accent-tan)',
                    }}
                  >
                    {cap.code}
                  </span>
                  <Crosshair size={16} color="#cabe9e" style={{ opacity: 0.7 }} />
                </div>
                <h3 style={{ fontSize: '1.22rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {cap.title}
                </h3>
                <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Work / Operations */}
      <section
        style={{
          padding: '6.5rem 0',
          backgroundColor: '#121212',
          borderTop: '1px solid var(--border-subtle)',
          position: 'relative',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1.5rem',
              marginBottom: '3.25rem',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <span className="briefing-tag">SEC-02 // SELECTED OPERATIONS</span>
              <h2
                className="font-display"
                style={{ fontSize: 'clamp(1.9rem, 3.8vw, 2.9rem)', lineHeight: 1.1 }}
              >
                Field-Tested Case Studies
              </h2>
            </div>
            <Link to="/work" className="btn-tactical-outline">
              View All Work <ArrowRight size={15} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '2rem',
            }}
          >
            {CASE_STUDIES.map((study) => (
              <Link
                key={study.slug}
                to={`/work/${study.slug}`}
                className="reticle-box"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  transition: 'transform 0.25s ease, border-color 0.25s ease',
                }}
              >
                {/* Header bar */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem 1.15rem',
                    borderBottom: '1px solid var(--border-subtle)',
                    backgroundColor: 'rgba(17, 17, 17, 0.9)',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{ fontSize: '0.72rem', letterSpacing: '0.16em', color: 'var(--accent-tan)' }}
                  >
                    {study.opCode}
                  </span>
                  <span
                    className="font-mono"
                    style={{ fontSize: '0.68rem', letterSpacing: '0.14em', color: 'var(--text-muted)' }}
                  >
                    {study.category}
                  </span>
                </div>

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
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(to top, rgba(17,17,17,0.8) 0%, rgba(17,17,17,0) 45%)',
                      pointerEvents: 'none',
                    }}
                  />
                </div>

                {/* Body */}
                <div
                  style={{
                    padding: '1.6rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                    flex: 1,
                  }}
                >
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {study.client}
                  </h3>
                  <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                    {study.summary}
                  </p>

                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: '1rem',
                      borderTop: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.74rem',
                        letterSpacing: '0.16em',
                        color: 'var(--accent-tan)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        textTransform: 'uppercase',
                      }}
                    >
                      Open Case Study <ArrowRight size={14} />
                    </span>
                    <span
                      className="font-mono"
                      style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}
                    >
                      {study.deliverables.length} ASSETS
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Contact / Briefing CTA */}
      <section
        className="tactical-grid-bg"
        style={{
          padding: '6.5rem 0',
          borderTop: '1px solid var(--border-subtle)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <TopoBackground opacity={0.07} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div
            className="reticle-box"
            style={{
              padding: 'clamp(2rem, 5vw, 4rem)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '3rem',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <span className="briefing-tag">SEC-03 // INITIATE BRIEFING</span>
              <h2
                className="font-display"
                style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)', lineHeight: 1.1 }}
              >
                Ready to Deploy Your Next Campaign?
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7 }}>
                From full-scale tactical commercials and product overviews to robotic motion-control builds,
                let&apos;s plan the operation.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem' }}>
                <Link to="/contact" className="btn-tactical">
                  Schedule a Briefing <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                padding: '1.75rem',
                backgroundColor: 'rgba(17, 17, 17, 0.7)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <MapPin size={18} color="#cabe9e" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                <div>
                  <div
                    className="font-mono"
                    style={{ fontSize: '0.7rem', letterSpacing: '0.16em', color: 'var(--accent-tan)' }}
                  >
                    CONOPS HQ
                  </div>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    {SITE_INFO.address.street}, {SITE_INFO.address.suite}
                    <br />
                    {SITE_INFO.address.cityStateZip}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <Mail size={18} color="#cabe9e" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                <div>
                  <div
                    className="font-mono"
                    style={{ fontSize: '0.7rem', letterSpacing: '0.16em', color: 'var(--accent-tan)' }}
                  >
                    DIRECT LINES
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginTop: '0.25rem' }}>
                    {SITE_INFO.contacts.map((c) => (
                      <a
                        key={c.email}
                        href={`mailto:${c.email}`}
                        className="font-mono"
                        style={{ fontSize: '0.86rem', color: 'var(--text-primary)' }}
                      >
                        {c.email}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', paddingTop: '0.5rem' }}>
                <ShieldCheck size={16} color="#cabe9e" />
                <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  STRATEGY IN EVERY FRAME.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
