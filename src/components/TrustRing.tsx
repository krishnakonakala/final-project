import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'motion/react';

interface TrustRingProps {
  score: number; // 0-100
  size?: number;
  strokeWidth?: number;
  label?: string;
  onClick?: () => void;
}

/**
 * A premium arc/ring visualization replacing the old flat progress bar
 * (Section 10). Animates on mount and whenever `score` changes, and shows
 * an exact numeric count-up rather than jumping straight to the value.
 * Deliberately labeled "Internal Trust Posture" — never "Certified" — per
 * the security-UX language rules (Section 37).
 */
export const TrustRing: React.FC<TrustRingProps> = ({
  score,
  size = 168,
  strokeWidth = 10,
  label = 'INTERNAL TRUST POSTURE',
  onClick,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const [displayScore, setDisplayScore] = useState(0);
  const progress = useMotionValue(0);

  const color = score >= 90 ? 'var(--accent-emerald-text)' : score >= 75 ? 'var(--accent-cyan)' : 'var(--accent-amber)';

  useEffect(() => {
    const controls = animate(progress, score, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplayScore(Math.round(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [score]);

  const dashOffset = useTransform(progress, (v) => circumference - (v / 100) * circumference);

  return (
    <div
      className={`relative flex flex-col items-center justify-center ${onClick ? 'cursor-pointer' : ''}`}
      style={{ width: size, height: size }}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      title={onClick ? 'View trust score drivers' : undefined}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border-default)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{ strokeDashoffset: dashOffset, filter: `drop-shadow(0 0 6px ${color})` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold tracking-tight text-[var(--text-primary)] tabular-nums">
          {displayScore}
        </span>
        <span className="text-[9px] font-mono uppercase tracking-[0.18em] text-[var(--text-muted)] mt-1 text-center px-4 leading-tight">
          {label}
        </span>
      </div>
    </div>
  );
};
