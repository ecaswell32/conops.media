import React from 'react';
import type { VideoAsset } from '../data/content';

interface VideoCardProps {
  video: VideoAsset;
  autoPlayLoop?: boolean;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, autoPlayLoop = false }) => {
  return (
    <article
      className="reticle-box"
      style={{
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Top tactical telemetry bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.65rem 1rem',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'rgba(17, 17, 17, 0.85)',
        }}
      >
        <span
          className="font-mono"
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'var(--accent-tan)',
          }}
        >
          {video.category}
        </span>
        <span
          className="font-mono"
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.14em',
            color: 'var(--text-muted)',
          }}
        >
          DUR // {video.duration}
        </span>
      </div>

      {/* Video Player */}
      <div className="video-frame" style={{ border: 'none' }}>
        <video
          src={video.src}
          poster={video.poster}
          controls
          playsInline
          preload="metadata"
          autoPlay={autoPlayLoop}
          loop={autoPlayLoop}
          muted={autoPlayLoop}
        />
      </div>

      {/* Metadata */}
      <div style={{ padding: '1.25rem 1.35rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
        <div
          className="font-mono"
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
          }}
        >
          {video.subtitle}
        </div>
        <h3
          style={{
            fontSize: '1.12rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            lineHeight: 1.3,
          }}
        >
          {video.title}
        </h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginTop: '0.2rem' }}>
          {video.description}
        </p>
      </div>
    </article>
  );
};
