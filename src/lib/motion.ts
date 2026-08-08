// Centralized motion tokens for AI Continuous Trust // Cyber Command.
// Every animated component should pull durations/easings from here
// instead of hardcoding arbitrary values.

export const EASE = {
  standard: [0.16, 1, 0.3, 1] as const, // fast-out, gentle settle
  enter: [0.22, 1, 0.36, 1] as const,
  sharp: [0.4, 0, 0.2, 1] as const,
};

export const MOTION = {
  // button feedback / hover / pressed states
  fast: {
    duration: 0.15,
    ease: EASE.sharp,
  },
  // drawers, modals, card transitions
  normal: {
    duration: 0.28,
    ease: EASE.standard,
  },
  // page entrance / dashboard choreography
  slow: {
    duration: 0.6,
    ease: EASE.enter,
  },
  // background telemetry, breathing nodes
  ambient: {
    duration: 3.2,
    ease: 'easeInOut' as const,
  },
  // interactive panels / score counters / command palette
  spring: {
    type: 'spring' as const,
    stiffness: 260,
    damping: 24,
    mass: 0.9,
  },
};

// Shared page-transition variants for tab/route changes (Section 6).
export const pageTransitionVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE.standard } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.2, ease: EASE.sharp } },
};

// Shared stagger container for lists of cards/nodes entering together.
export const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE.enter } },
};

// Command palette / modal entrance (Section 24).
export const modalVariants = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.18, ease: EASE.enter } },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.12, ease: EASE.sharp } },
};

export const backdropVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.12 } },
};
