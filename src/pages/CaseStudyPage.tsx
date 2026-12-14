import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { VideoCard } from '../components/VideoCard';
import { CASE_STUDIES } from '../data/content';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = CASE_STUDIES.find((c) => c.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!study) {
    return (
      <div className="container" style={{ paddingTop: '10rem', paddingBottom: '8rem' }}>
        <span className="briefing-tag">ERROR 404 // DOSSIER NOT FOUND</span>
        <h1 className="font-display" style={{ fontSize: '2.5rem', marginTop: '1.25rem' }}>
          Operation Not Found
        </h1>
        <Link to="/work" className="btn-tactical" style={{ marginTop: '2rem' }}>
          <ArrowLeft size={15} /> Return to Work
        </Link>
      </div>
    );
  }

  const otherStudies = CASE_STUDIES.filter((c) => c.slug !== study.slug);

  return (
    <div style={{ paddingTop: '68px' }}>
      {/* Dossier Header */}
      <section
        style={{
          padding: '4.5rem 0 3.5rem',
          borderBottom: '1px solid var(--border-subtle)',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#111111',
        }}
      >
        {/* Hero Background */}
        <img
          src={study.heroImage}
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
            zIndex: 0,
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        />
        {/* Dark tactical scrim for text legibility */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              study.slug === 'tactical-overview'
                ? 'linear-gradient(180deg, rgba(17, 17, 17, 0.38) 0%, rgba(17, 17, 17, 0.52) 100%)'
                : 'linear-gradient(180deg, rgba(17, 17, 17, 0.74) 0%, rgba(17, 17, 17, 0.88) 100%)',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        />
        {/* Grid lines over hero image */}
        <div
          aria-hidden="true"
          className="tactical-grid-bg"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Link
            to="/work"
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.74rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
              marginBottom: '1.75rem',
            }}
          >
            <ArrowLeft size={14} color="#cabe9e" /> Back to All Work
          </Link>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
            <span className="briefing-tag">{study.opCode}</span>
            <span
              className="font-mono"
              style={{ fontSize: '0.72rem', letterSpacing: '0.15em', color: 'var(--text-muted)' }}
            >
              {study.category}
            </span>
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)',
              lineHeight: 1.08,
              marginTop: '1.25rem',
              maxWidth: '960px',
            }}
          >
            {study.title}
          </h1>

          <p
            style={{
              fontSize: '1.08rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.75,
              maxWidth: '780px',
              marginTop: '1.15rem',
            }}
          >
            {study.summary}
          </p>

          {/* Specs & Deliverables Bar */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '1.25rem',
              marginTop: '2.5rem',
              padding: '1.5rem',
              backgroundColor: 'rgba(17, 17, 17, 0.78)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {study.specs.map((spec) => (
              <div key={spec.label}>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.66rem',
                    letterSpacing: '0.16em',
                    color: 'var(--accent-tan)',
                    textTransform: 'uppercase',
                  }}
                >
                  {spec.label}
                </div>
                <div style={{ fontSize: '0.94rem', color: 'var(--text-primary)', fontWeight: 500, marginTop: '0.25rem' }}>
                  {spec.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Video Theater */}
      <section style={{ padding: '4rem 0', backgroundColor: '#0e0e0e', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '1.25rem',
            }}
          >
            <div>
              <span
                className="font-mono"
                style={{ fontSize: '0.7rem', letterSpacing: '0.18em', color: 'var(--accent-tan)' }}
              >
                PRIMARY DELIVERABLE // {study.heroVideo.subtitle}
              </span>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 600, marginTop: '0.25rem' }}>
                {study.heroVideo.title}
              </h2>
            </div>
          </div>

          <div className="reticle-box" style={{ overflow: 'hidden' }}>
            <div className="video-frame" style={{ border: 'none' }}>
              <video
                src={study.heroVideo.src}
                poster={study.heroThumbnail}
                controls
                playsInline
                preload="metadata"
              />
            </div>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', marginTop: '1.15rem', maxWidth: '760px' }}>
            {study.heroVideo.description}
          </p>
        </div>
      </section>

      {/* Sub-sections (Environment cuts, Robotic Gun Build, Logo Outro, or Field Case Study) */}
      {study.sections.map((section, idx) => (
        <section
          key={section.heading}
          className={idx % 2 === 0 ? 'tactical-grid-bg' : ''}
          style={{
            padding: '5rem 0',
            borderBottom: '1px solid var(--border-subtle)',
            backgroundColor: idx % 2 === 0 ? 'var(--bg-obsidian)' : '#121212',
          }}
        >
          <div className="container">
            <div style={{ maxWidth: '740px', marginBottom: '2.75rem' }}>
              <span className="briefing-tag">{section.tag}</span>
              <h2
                className="font-display"
                style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.5rem)', marginTop: '1rem', lineHeight: 1.12 }}
              >
                {section.heading}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.7, marginTop: '0.75rem' }}>
                {section.description}
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns:
                  section.videos.length === 1
                    ? 'minmax(0, 920px)'
                    : 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '1.75rem',
              }}
            >
              {section.videos.map((vid) => (
                <VideoCard
                  key={vid.id}
                  video={vid}
                  autoPlayLoop={vid.id === 'b4-gun-build' || vid.id === 'b4-outro'}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Next Case Study */}
      {otherStudies.length > 0 && (
        <section style={{ padding: '4rem 0' }}>
          <div className="container">
            <div className="dossier-divider" style={{ marginBottom: '2rem' }}>
              NEXT OPERATION
            </div>
            <Link
              to={`/work/${otherStudies[0].slug}`}
              className="reticle-box"
              style={{
                padding: '2rem',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.5rem',
              }}
            >
              <div>
                <div className="font-mono" style={{ fontSize: '0.72rem', letterSpacing: '0.16em', color: 'var(--accent-tan)' }}>
                  {otherStudies[0].opCode}
                </div>
                <h3 className="font-display" style={{ fontSize: '1.65rem', marginTop: '0.35rem' }}>
                  {otherStudies[0].title}
                </h3>
              </div>
              <span className="btn-tactical-outline">
                View Operation <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};
