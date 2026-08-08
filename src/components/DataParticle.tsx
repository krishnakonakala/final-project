import React from 'react';
import { motion } from 'motion/react';

interface DataParticleProps {
  /** 0-100 percentage coordinates within the parent (relative) container */
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  color?: string;
  delay?: number;
  duration?: number;
  onComplete?: () => void;
}

/**
 * A single small luminous dot that travels from one point to another.
 * Used sparingly to represent meaningful data flow (Policy → Requirement,
 * Evidence → Assessment, etc.) — never as decoration. Transform/opacity
 * only, so it stays GPU-friendly, and it unmounts itself after one trip.
 */
export const DataParticle: React.FC<DataParticleProps> = ({
  fromX,
  fromY,
  toX,
  toY,
  color = 'var(--accent-cyan)',
  delay = 0,
  duration = 0.9,
  onComplete,
}) => {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        width: 6,
        height: 6,
        borderRadius: '999px',
        background: color,
        boxShadow: `0 0 8px 2px ${color}`,
        left: `${fromX}%`,
        top: `${fromY}%`,
      }}
      initial={{ opacity: 0, x: 0, y: 0 }}
      animate={{
        opacity: [0, 1, 1, 0],
        left: [`${fromX}%`, `${toX}%`],
        top: [`${fromY}%`, `${toY}%`],
      }}
      transition={{ duration, delay, ease: [0.4, 0, 0.2, 1] }}
      onAnimationComplete={onComplete}
    />
  );
};
