import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LucideIcon } from 'lucide-react';

export interface TrustChainNode {
  step: string;
  title: string;
  desc: string;
  tab: string;
  icon: LucideIcon;
  tone: 'neutral' | 'emerald' | 'amber' | 'red';
}

interface TrustChainProps {
  nodes: TrustChainNode[];
  /** 1-based index of the node currently "active" during a running demo. 0 = idle. */
  activeStep: number;
  onNavigate: (tab: string) => void;
}

const toneColor: Record<TrustChainNode['tone'], string> = {
  neutral: 'var(--text-muted)',
  emerald: 'var(--accent-emerald-text)',
  amber: 'var(--accent-amber)',
  red: 'var(--accent-red)',
};

/**
 * The signature "Policy → Proof" lineage visual. Idle nodes breathe softly;
 * once a node is passed during the hero demo its connector lights up and a
 * luminous packet sweeps toward the next node. Every label/value here comes
 * from the real application state passed in via `nodes` — this component
 * never invents figures (Section 38).
 */
export const TrustChain: React.FC<TrustChainProps> = ({ nodes, activeStep, onNavigate }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-9 gap-2">
      {nodes.map((node, idx) => {
        const stepNum = idx + 1;
        const isComplete = activeStep > 0 && stepNum < activeStep;
        const isActive = activeStep > 0 && stepNum === activeStep;
        const isIdleDemo = activeStep === 0;
        const color = toneColor[node.tone];
        const Icon = node.icon;

        return (
          <div key={node.step} className="relative flex items-center">
            <motion.button
              onClick={() => onNavigate(node.tab)}
              className={`w-full p-3 rounded-xl border text-center flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
                isActive ? 'breathing-node' : isIdleDemo ? 'breathing-node' : ''
              }`}
              style={{
                background: isActive
                  ? 'var(--bg-surface-focus)'
                  : isComplete
                  ? 'var(--bg-surface-elevated)'
                  : 'var(--bg-surface)',
                borderColor: isActive || isComplete ? color : 'var(--border-default)',
                opacity: activeStep > 0 && !isActive && !isComplete ? 0.45 : 1,
              }}
              whileHover={{ y: -2, borderColor: color }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
            >
              <span className="text-[9px] font-mono text-[var(--text-dim)] font-bold">#{node.step}</span>
              <Icon className="w-4 h-4 my-0.5" style={{ color }} />
              <span className="text-[11px] font-bold font-mono tracking-wide" style={{ color: isActive || isComplete ? color : 'var(--text-primary)' }}>
                {node.title}
              </span>
              <span className="text-[9px] font-mono text-[var(--text-muted)]">{node.desc}</span>
            </motion.button>

            {/* connector to next node */}
            {idx < nodes.length - 1 && (
              <div className="hidden lg:block relative w-4 h-[2px] mx-0.5 shrink-0" style={{ background: 'var(--border-default)' }}>
                <AnimatePresence>
                  {isComplete && (
                    <motion.div
                      className="absolute inset-0"
                      style={{ background: color }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </AnimatePresence>
                {isActive && (
                  <motion.div
                    className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
                    style={{ background: color, boxShadow: `0 0 6px 2px ${color}` }}
                    initial={{ left: '0%', opacity: 0 }}
                    animate={{ left: '100%', opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 0.7, ease: 'easeInOut' }}
                  />
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
