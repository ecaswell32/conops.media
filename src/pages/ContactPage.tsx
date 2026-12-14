import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { TopoBackground } from '../components/TopoBackground';
import { SITE_INFO } from '../data/content';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`ConOps Briefing Request — ${company || name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany/Brand: ${company}\n\nMission Brief:\n${brief}`
    );
    window.location.href = `mailto:vy@conops.media,zach@conops.media?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.85rem 1rem',
    backgroundColor: 'rgba(17, 17, 17, 0.85)',
    border: '1px solid var(--border-medium)',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-body)',
    fontSize: '0.95rem',
    outline: 'none',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.7rem',
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    color: 'var(--accent-tan)',
    marginBottom: '0.45rem',
  };

  return (
    <div style={{ paddingTop: '68px' }}>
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
          <span className="briefing-tag">COMMS // INITIATE BRIEFING</span>
          <h1
            className="font-display"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', marginTop: '1.25rem', lineHeight: 1.05 }}
          >
            Contact ConOps
          </h1>
          <p
            style={{
              fontSize: '1.08rem',
              color: 'var(--text-secondary)',
              maxWidth: '660px',
              marginTop: '1rem',
              lineHeight: 1.7,
            }}
          >
            Reach out directly to our partners or send a mission brief below to kick off your next tactical
            production.
          </p>
        </div>
      </section>

      <section style={{ padding: '5rem 0 7rem' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '2.5rem',
            alignItems: 'start',
          }}
        >
          {/* Direct Comms & Location */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="reticle-box" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Mail size={18} color="#cabe9e" />
                <span className="font-mono" style={{ fontSize: '0.74rem', letterSpacing: '0.16em', color: 'var(--accent-tan)' }}>
                  DIRECT EMAIL
                </span>
              </div>

              {SITE_INFO.contacts.map((c) => (
                <div
                  key={c.email}
                  style={{
                    paddingBottom: '1rem',
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: '1.02rem' }}>{c.name}</div>
                  <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    {c.role}
                  </div>
                  <a
                    href={`mailto:${c.email}`}
                    className="font-mono"
                    style={{
                      display: 'inline-block',
                      marginTop: '0.4rem',
                      fontSize: '0.9rem',
                      color: 'var(--accent-tan)',
                    }}
                  >
                    {c.email}
                  </a>
                </div>
              ))}
            </div>

            <div className="reticle-box" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <MapPin size={18} color="#cabe9e" />
                <span className="font-mono" style={{ fontSize: '0.74rem', letterSpacing: '0.16em', color: 'var(--accent-tan)' }}>
                  HEADQUARTERS // {SITE_INFO.coordinates}
                </span>
              </div>
              <p style={{ fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: 1.7, marginTop: '0.25rem' }}>
                {SITE_INFO.address.street}
                <br />
                {SITE_INFO.address.suite}
                <br />
                {SITE_INFO.address.cityStateZip}
              </p>
            </div>
          </div>

          {/* Briefing Form */}
          <form
            onSubmit={handleSubmit}
            className="reticle-box"
            style={{
              padding: 'clamp(1.75rem, 4vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
            }}
          >
            <div className="font-mono" style={{ fontSize: '0.75rem', letterSpacing: '0.18em', color: 'var(--accent-tan)' }}>
              MISSION BRIEFING DISPATCH
            </div>

            <div>
              <label htmlFor="name" style={labelStyle}>
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="email" style={labelStyle}>
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="company" style={labelStyle}>
                Brand / Organization
              </label>
              <input
                id="company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company or agency"
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="brief" style={labelStyle}>
                Project Scope &amp; Timeline
              </label>
              <textarea
                id="brief"
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Tell us about your product, campaign goals, environments, and target delivery date..."
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            <button type="submit" className="btn-tactical" style={{ marginTop: '0.5rem' }}>
              <Send size={15} /> Transmit Briefing
            </button>

            {submitted && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.85rem 1rem',
                  backgroundColor: 'var(--accent-tan-dim)',
                  border: '1px solid var(--border-medium)',
                  fontSize: '0.88rem',
                  color: 'var(--accent-tan)',
                }}
              >
                <CheckCircle2 size={16} />
                <span>Your email client has been opened with the briefing addressed to ConOps.</span>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
};
