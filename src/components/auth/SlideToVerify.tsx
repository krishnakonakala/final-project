import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'motion/react';
import { ShieldCheck, ChevronsRight, Check } from 'lucide-react';

interface SlideToVerifyProps {
  onVerified: () => void;
}

export const SlideToVerify: React.FC<SlideToVerifyProps> = ({ onVerified }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackWidth, setTrackWidth] = useState(0);
  const [verified, setVerified] = useState(false);
  const x = useMotionValue(0);
  const knobSize = 52;
  const maxX = Math.max(trackWidth - knobSize - 8, 1);

  const progress = useTransform(x, [0, maxX], [0, 1]);
  const glowOpacity = useTransform(progress, [0, 1], [0.15, 0.9]);

  useEffect(() => {
    const measure = () => {
      if (trackRef.current) setTrackWidth(trackRef.current.offsetWidth);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const complete = useCallback(() => {
    if (verified) return;
    setVerified(true);
    animate(x, maxX, { type: 'spring', stiffness: 300, damping: 30 });
    window.setTimeout(onVerified, 550);
  }, [verified, x, maxX, onVerified]);

  const handleDragEnd = () => {
    if (x.get() >= maxX * 0.86) {
      complete();
    } else {
      animate(x, 0, { type: 'spring', stiffness: 300, damping: 28 });
    }
  };

  // Accessible keyboard alternative: arrow keys / Enter on the knob, or the button below.
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      animate(x, Math.min(x.get() + maxX * 0.2, maxX), { duration: 0.15 });
    } else if (e.key === 'ArrowLeft') {
      animate(x, Math.max(x.get() - maxX * 0.2, 0), { duration: 0.15 });
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      complete();
    }
  };

  return (
    <div className="w-full">
      <div
        ref={trackRef}
        className="relative h-14 rounded-full overflow-hidden select-none"
        style={{
          background: 'var(--bg-inset)',
          border: '1px solid var(--border-default)',
        }}
      >
        {/* fill glow */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            width: useTransform(x, (v) => v + knobSize),
            background: 'linear-gradient(90deg, rgba(63,216,224,0.22), rgba(92,124,250,0.22))',
            opacity: glowOpacity,
          }}
        />

        {/* shimmer sweep while unverified */}
        {!verified && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="slide-verify-shimmer absolute top-0 bottom-0 w-16"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)' }}
            />
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center gap-1.5 pointer-events-none">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--text-dim)]">
            {verified ? 'Verified' : 'Slide to verify identity'}
          </span>
          {!verified && <ChevronsRight size={14} className="text-[var(--text-dim)]" />}
        </div>

        <motion.div
          role="slider"
          tabIndex={0}
          aria-label="Slide to verify identity"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round((x.get() / maxX) * 100)}
          aria-valuetext={verified ? 'Verified' : 'Not yet verified'}
          onKeyDown={handleKeyDown}
          drag="x"
          dragConstraints={{ left: 0, right: maxX }}
          dragElastic={0.02}
          onDragEnd={handleDragEnd}
          style={{ x, width: knobSize, height: knobSize }}
          className="absolute top-1/2 left-1 -translate-y-1/2 rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)]"
        >
          <div
            className="w-full h-full rounded-full flex items-center justify-center"
            style={{
              background: verified
                ? 'linear-gradient(135deg, #22C58B, #3FD8E0)'
                : 'linear-gradient(135deg, #3FD8E0, #5C7CFA)',
              boxShadow: '0 4px 18px rgba(63,216,224,0.4)',
            }}
          >
            {verified ? <Check size={20} color="#06070A" /> : <ShieldCheck size={18} color="#06070A" />}
          </div>
        </motion.div>
      </div>

      {/* Keyboard-accessible alternative button for users who can't drag */}
      <button
        type="button"
        onClick={complete}
        disabled={verified}
        className="mt-3 w-full text-center text-xs font-mono text-[var(--text-dim)] hover:text-[var(--accent-cyan-text)] transition disabled:opacity-50"
      >
        Can't slide? Press here or use Tab + Enter on the control above.
      </button>
    </div>
  );
};

export default SlideToVerify;
