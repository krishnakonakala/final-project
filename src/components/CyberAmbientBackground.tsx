import React from 'react';

/**
 * CyberAmbientBackground
 *
 * A fixed, low-opacity, GPU-friendly backdrop layer sitting behind the whole
 * application. Purely decorative — never carries content or state. Built
 * from opacity/transform animations only so it stays cheap at 60fps, and
 * every animated layer is disabled under prefers-reduced-motion via the
 * .ambient-* classes defined in index.css.
 *
 * White futuristic light field (Section 37): extremely subtle drifting
 * radial gradients that shift from white to a faint blue and back, on a
 * slow 30-40s cycle. Almost imperceptible — gives the page a quiet,
 * high-end technical feeling without ever reading as "an animation."
 */
export const CyberAmbientBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-graphite pointer-events-none" aria-hidden="true">
      {/* soft light fields */}
      <div
        className="ambient-field-a absolute -top-1/4 -left-1/4 w-[70vw] h-[70vw] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(63,216,224,0.07) 0%, rgba(63,216,224,0) 65%)',
        }}
      />
      <div
        className="ambient-field-b absolute -bottom-1/3 -right-1/4 w-[65vw] h-[65vw] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(92,124,250,0.06) 0%, rgba(92,124,250,0) 65%)',
        }}
      />

      {/* faint horizontal scan sweep */}
      <div
        className="ambient-scan absolute left-0 right-0 h-[30vh]"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(63,216,224,0.035) 50%, transparent 100%)',
        }}
      />

      {/* extremely subtle grain */}
      <div
        className="ambient-grain absolute inset-[-10%] opacity-[0.02]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* gentle vignette so content stays readable at the edges */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 45%, rgba(6,7,10,0.55) 100%)',
        }}
      />
    </div>
  );
};
