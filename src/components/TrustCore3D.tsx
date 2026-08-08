import React, { Suspense, useState, useEffect, lazy } from 'react';

// Three.js / R3F are code-split into their own chunk since they are only
// needed on the auth screens and the dashboard hero, not the rest of the app.
const Core3DInner = lazy(() => import('./TrustCoreInner'));

interface TrustCore3DProps {
  /** 0-100 posture score drives ring completion + core color temperature */
  score?: number;
  /** visual intensity — 'ambient' for background use, 'hero' for focal use */
  variant?: 'ambient' | 'hero';
  interactive?: boolean;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

export const TrustCore3D: React.FC<TrustCore3DProps> = ({ score = 96, variant = 'hero' }) => {
  const reduced = usePrefersReducedMotion();
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
  }, []);

  if (!webglOk) {
    // CSS/SVG fallback — static ring, no WebGL dependency.
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <div
          className="rounded-full core-pulse"
          style={{
            width: variant === 'hero' ? 220 : 120,
            height: variant === 'hero' ? 220 : 120,
            border: '2px solid var(--accent-cyan)',
            boxShadow: '0 0 60px var(--glow-cyan)',
          }}
        />
      </div>
    );
  }

  return (
    <div className="w-full h-full" aria-hidden="true">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <div
              className="rounded-full core-pulse"
              style={{ width: 48, height: 48, border: '2px solid var(--accent-cyan)' }}
            />
          </div>
        }
      >
        <Core3DInner score={score} variant={variant} reduced={reduced} />
      </Suspense>
    </div>
  );
};

export default TrustCore3D;
