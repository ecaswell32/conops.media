import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ConOpsMark } from './ConOpsLogo';
import { TopoBackground } from './TopoBackground';

let hasPlayedHeroSplash = false;

export const HeroSection: React.FC = () => {
  const bgRef = useRef<HTMLImageElement>(null);
  const wordmarkRef = useRef<HTMLImageElement>(null);
  const kitMainRef = useRef<HTMLImageElement>(null);
  const fgStaticRef = useRef<HTMLImageElement>(null);
  const taglineRef = useRef<HTMLImageElement>(null);

  const [splashDone, setSplashDone] = useState(() => {
    if (hasPlayedHeroSplash) return true;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    return false;
  });
  const [splashFade, setSplashFade] = useState(false);
  const [needsGyroPrompt, setNeedsGyroPrompt] = useState(() => {
    if (typeof window === 'undefined') return false;
    const devOrient = window.DeviceOrientationEvent as
      | (typeof DeviceOrientationEvent & { requestPermission?: () => Promise<string> })
      | undefined;
    return typeof devOrient?.requestPermission === 'function';
  });
  const gyroTriggerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (splashDone) return;

    const tFade = window.setTimeout(() => setSplashFade(true), 1350);
    const tDone = window.setTimeout(() => {
      hasPlayedHeroSplash = true;
      setSplashDone(true);
    }, 2850);

    return () => {
      window.clearTimeout(tFade);
      window.clearTimeout(tDone);
    };
  }, [splashDone]);

  // Smooth mouse-cursor parallax only (scroll parallax runs on GPU via CSS animation-timeline)
  useEffect(() => {
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let rafId = 0;

    const applyMouse = () => {
      const dx = targetMouseX - currentMouseX;
      const dy = targetMouseY - currentMouseY;
      currentMouseX += dx * 0.08;
      currentMouseY += dy * 0.08;

      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(${currentMouseX * -0.6}%, ${currentMouseY * -0.4}%, 0) scale(1.03)`;
      }
      if (wordmarkRef.current) {
        wordmarkRef.current.style.transform = `translate3d(${currentMouseX * -1.0}%, ${currentMouseY * -0.7}%, 0)`;
      }
      if (kitMainRef.current) {
        kitMainRef.current.style.transform = `translate3d(${currentMouseX * -2.4}%, ${currentMouseY * -1.6}%, 0) scale(1.05)`;
      }
      if (fgStaticRef.current) {
        fgStaticRef.current.style.transform = `translate3d(${currentMouseX * -1.6}%, ${currentMouseY * -1.1}%, 0) scale(1.04)`;
      }
      if (taglineRef.current) {
        taglineRef.current.style.transform = `translate3d(${currentMouseX * -2.8}%, ${currentMouseY * -1.8}%, 0)`;
      }

      if (Math.abs(dx) > 0.0008 || Math.abs(dy) > 0.0008) {
        rafId = requestAnimationFrame(applyMouse);
      } else {
        rafId = 0;
      }
    };

    const scheduleFrame = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(applyMouse);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      scheduleFrame();
    };

    const onMouseLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
      scheduleFrame();
    };

    // Mobile gyroscope parallax (relative to user's initial resting phone tilt)
    let baseBeta: number | null = null;
    let baseGamma: number | null = null;
    let gyroAttached = false;

    const onDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      if (baseGamma === null || baseBeta === null) {
        baseGamma = e.gamma;
        baseBeta = e.beta;
      }
      // Gently drift baseline so changing posture re-centers naturally
      baseGamma += (e.gamma - baseGamma) * 0.005;
      baseBeta += (e.beta - baseBeta) * 0.005;

      const normX = Math.max(-1, Math.min(1, (e.gamma - baseGamma) / 22));
      const normY = Math.max(-1, Math.min(1, (e.beta - baseBeta) / 22));
      targetMouseX = normX;
      targetMouseY = normY;
      scheduleFrame();
    };

    const attachGyro = () => {
      if (gyroAttached) return;
      gyroAttached = true;
      window.addEventListener('deviceorientation', onDeviceOrientation, { passive: true });
    };

    type IOSDeviceOrientationEvent = typeof DeviceOrientationEvent & {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    const devOrient =
      typeof window !== 'undefined'
        ? (window.DeviceOrientationEvent as IOSDeviceOrientationEvent | undefined)
        : undefined;

    const onFirstTapForGyro = () => {
      if (!devOrient?.requestPermission) return;
      devOrient
        .requestPermission()
        .then((res) => {
          window.removeEventListener('touchend', onFirstTapForGyro);
          window.removeEventListener('click', onFirstTapForGyro);
          setNeedsGyroPrompt(false);
          if (res === 'granted') attachGyro();
        })
        .catch(() => {
          // Keep listener if Safari rejected non-click gesture, hide only if user explicitly dismissed
        });
    };

    gyroTriggerRef.current = onFirstTapForGyro;

    if (devOrient) {
      if (typeof devOrient.requestPermission === 'function') {
        window.addEventListener('touchend', onFirstTapForGyro, { passive: true });
        window.addEventListener('click', onFirstTapForGyro, { passive: true });
      } else {
        setNeedsGyroPrompt(false);
        attachGyro();
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('touchend', onFirstTapForGyro);
      window.removeEventListener('click', onFirstTapForGyro);
      if (gyroAttached) {
        window.removeEventListener('deviceorientation', onDeviceOrientation);
      }
    };
  }, []);

  const layerBaseStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center center',
    pointerEvents: 'none',
    userSelect: 'none',
    willChange: 'transform',
  };

  const wrapperBaseStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
  };

  return (
    <section
      aria-label="ConOps Hero — Strategy in every frame"
      style={{
        position: 'relative',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: '#111111',
      }}
    >
      <div
        style={{
          position: 'relative',
          height: '100%',
          width: '100%',
          overflow: 'hidden',
          backgroundColor: '#111111',
        }}
      >
        {/* Layer 1: Forest Background */}
        <img
          ref={bgRef}
          src="./assets/hero/hero-bg.webp"
          alt=""
          style={{
            ...layerBaseStyle,
            zIndex: 1,
            transform: 'translate3d(0, 0, 0) scale(1.03)',
          }}
        />

        {/* Layer 2: ConOps Wordmark (uncropped 2560x1600 mapped 1:1 to 2400x1600) */}
        <div className="hero-scroll-wordmark" style={{ ...wrapperBaseStyle, zIndex: 2 }}>
          <img
            ref={wordmarkRef}
            src="./assets/hero/hero-wordmark.webp"
            alt="ConOps"
            className="hero-text-layer hero-wordmark-layer"
            style={{
              ...layerBaseStyle,
              left: '-3.3333%',
              width: '106.6667%',
              maxWidth: 'none',
              objectFit: undefined,
            }}
          />
        </div>

        {/* Layer 3: Kit Main */}
        <div className="hero-scroll-kit-main" style={{ ...wrapperBaseStyle, zIndex: 3 }}>
          <img
            ref={kitMainRef}
            src="./assets/hero/hero-kit-main.webp"
            alt="Center tactical operator"
            style={{
              ...layerBaseStyle,
              transform: 'translate3d(0, 0, 0) scale(1.05)',
            }}
          />
        </div>

        {/* Layer 4: Flanking Foreground (Kit left, Kit Right, Channel Seperation, Gradient Fill 4) */}
        <div className="hero-scroll-fg-static" style={{ ...wrapperBaseStyle, zIndex: 4 }}>
          <img
            ref={fgStaticRef}
            src="./assets/hero/hero-fg-static.webp"
            alt="Flanking tactical operators and atmospheric mist"
            style={{
              ...layerBaseStyle,
              transform: 'translate3d(0, 0, 0) scale(1.04)',
            }}
          />
        </div>

        {/* Layer 5: Tagline "Strategy in every frame." */}
        <div className="hero-scroll-tagline" style={{ ...wrapperBaseStyle, zIndex: 5 }}>
          <img
            ref={taglineRef}
            src="./assets/hero/hero-tagline.webp"
            alt="Strategy in every frame."
            className="hero-text-layer"
            style={{
              ...layerBaseStyle,
              objectFit: undefined,
            }}
          />
        </div>

        {/* Subtle bottom vignette blending hero into page */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '24vh',
            background:
              'linear-gradient(to bottom, rgba(17, 17, 17, 0) 0%, rgba(17, 17, 17, 0.85) 72%, #111111 100%)',
            zIndex: 6,
            pointerEvents: 'none',
          }}
        />

        {/* Scroll Prompt */}
        <div
          className="hero-scroll-cue"
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 7,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.45rem',
            pointerEvents: 'none',
          }}
        >
          <span
            className="font-mono"
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: 'var(--accent-tan)',
            }}
          >
            Scroll to Briefing
          </span>
          <ChevronDown size={16} color="#cabe9e" />
        </div>

        {/* Subtle iOS motion permission trigger (only shown on iOS when requestPermission is required) */}
        {needsGyroPrompt && (
          <button
            type="button"
            onClick={() => gyroTriggerRef.current?.()}
            className="font-mono"
            style={{
              position: 'absolute',
              bottom: '1.25rem',
              right: '1.25rem',
              zIndex: 8,
              padding: '0.4rem 0.7rem',
              fontSize: '0.62rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--accent-tan)',
              backgroundColor: 'rgba(17, 17, 17, 0.72)',
              border: '1px solid var(--border-medium)',
              backdropFilter: 'blur(8px)',
            }}
          >
            Enable Motion
          </button>
        )}
      </div>

      {/* Splash Screen Load Animation */}
      {!splashDone && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            pointerEvents: 'none',
          }}
        >
          {/* Charcoal backdrop with realistic topographical contour lines wiping away left-to-right */}
          <div
            className="splash-curtain-reveal"
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#1a1a1a',
              overflow: 'hidden',
            }}
          >
            <TopoBackground opacity={0.22} animateDraw />
          </div>

          {/* Centered stationary ConOpsMark with orbiting loading arcs that sinks back into the page */}
          <div
            className={splashFade ? 'splash-center-exit' : 'splash-center-enter'}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '220px',
              height: '220px',
              marginTop: '-110px',
              marginLeft: '-110px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              width="220"
              height="220"
              viewBox="0 0 220 220"
              fill="none"
              style={{ position: 'absolute', inset: 0 }}
            >
              {/* Outer clockwise segmented loading arc */}
              <circle
                cx="110"
                cy="110"
                r="98"
                stroke="#cabe9e"
                strokeWidth="1.5"
                strokeOpacity="0.65"
                strokeLinecap="round"
                strokeDasharray="110 70 40 90"
                className="splash-arc-cw"
              />
              {/* Inner counter-clockwise loading arc */}
              <circle
                cx="110"
                cy="110"
                r="82"
                stroke="#cabe9e"
                strokeWidth="1"
                strokeOpacity="0.4"
                strokeLinecap="round"
                strokeDasharray="65 55 25 65"
                className="splash-arc-ccw"
              />
            </svg>
            <ConOpsMark size={108} color="#cdbd9a" />
          </div>
        </div>
      )}
    </section>
  );
};
