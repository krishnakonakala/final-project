import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, animate, useMotionValue } from 'motion/react';
import {
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  FileText,
  ListChecks,
  Sliders,
  Database,
  Activity,
  DollarSign,
  Play,
  Sparkles,
  ChevronRight,
  X,
  Wrench,
  ShieldAlert
} from 'lucide-react';
import { AppState } from '../services/store';
import { store } from '../services/store';
import { TrustRing } from './TrustRing';
import { TrustChain, TrustChainNode } from './TrustChain';
import { TrustCore3D } from './TrustCore3D';

interface HeroDashboardProps {
  state: AppState;
  setActiveTab: (tab: string) => void;
}

/** Small count-up hook — drives the stat numbers off real state values only. */
function useCountUp(target: number, duration = 0.9) {
  const [value, setValue] = useState(0);
  const mv = useMotionValue(0);
  useEffect(() => {
    const controls = animate(mv, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return value;
}

const DEMO_STEP_LABEL: Record<number, string> = {
  1: 'Ingesting Policy POL-IAM-01 (Phishing-Resistant MFA)',
  2: 'Ingesting Okta SHA-256 Telemetry Dump',
  3: 'Evaluating Gap: 82% Actual vs 100% Target (18% Delta)',
  4: 'TrustAI Explaining $1.25M Account Takeover Risk',
  5: 'Executing Okta FIDO2 Remediation Action...',
  6: '✅ Posture Updated! 100% Compliance Achieved.',
};

export const HeroDashboard: React.FC<HeroDashboardProps> = ({ state, setActiveTab }) => {
  const trustScore = store.calculateTrustScore();
  const gaps = state.gaps.filter((g) => g.gapPercent > 0);
  const openRisks = state.risks.filter((r) => r.status === 'OPEN');
  const totalFinancialExposure = gaps.reduce((acc, g) => acc + g.financialExposureUSD, 0);
  const [showScoreDrivers, setShowScoreDrivers] = useState(false);

  const gapCount = useCountUp(gaps.length);
  const exposureM = useCountUp(totalFinancialExposure / 1000000, 1.1);
  const evidenceCount = useCountUp(state.evidence.length);

  const handleRunHeroDemo = () => store.runHeroDemoSequence();

  const chainNodes: TrustChainNode[] = [
    { step: '1', title: 'POLICY', desc: `${state.policies.length} Active Rules`, tab: 'policies', icon: FileText, tone: 'neutral' },
    { step: '2', title: 'REQ', desc: 'Extracted', tab: 'policies', icon: ListChecks, tone: 'neutral' },
    { step: '3', title: 'CONTROL', desc: `${state.controls.length} Mapped`, tab: 'controls', icon: Sliders, tone: 'neutral' },
    { step: '4', title: 'EVIDENCE', desc: 'SHA-256 Proofs', tab: 'evidence', icon: Database, tone: 'emerald' },
    { step: '5', title: 'EVAL', desc: 'Deterministic', tab: 'gaps', icon: Activity, tone: 'emerald' },
    { step: '6', title: 'GAP', desc: `${gaps.length} Open`, tab: 'gaps', icon: AlertTriangle, tone: 'amber' },
    { step: '7', title: 'RISK', desc: `${openRisks.length} Open`, tab: 'gaps', icon: ShieldAlert, tone: 'red' },
    { step: '8', title: 'ACTION', desc: 'Remediation', tab: 'remediation', icon: Wrench, tone: 'neutral' },
    { step: '9', title: 'POSTURE', desc: `${trustScore}% Trust`, tab: 'dashboard', icon: ShieldCheck, tone: 'neutral' },
  ];

  // Spread the 6 real demo steps across the 9 chain nodes so the chain
  // visually follows the story without inventing any extra state.
  const chainActiveStep = state.demoRunning ? Math.ceil((state.demoStep / 6) * chainNodes.length) : 0;

  return (
    <div className="space-y-6">

      {/* Hero Demo Step Banner */}
      <AnimatePresence>
        {state.demoRunning && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass-panel rounded-2xl p-4 relative overflow-hidden"
            style={{ borderColor: 'var(--accent-indigo)' }}
          >
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{ background: 'radial-gradient(circle at 20% 0%, var(--accent-indigo), transparent 60%)' }}
            />
            <div className="flex items-center justify-between gap-4 mb-2 relative">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[var(--accent-cyan)] animate-pulse" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--text-primary)]">
                  Hero Demo Execution — Step {state.demoStep} of 6
                </h3>
              </div>
              <span className="text-[10px] font-mono text-[var(--text-primary)] bg-[var(--bg-surface-focus)] px-2.5 py-1 rounded-md font-bold border border-[var(--border-strong)]">
                {DEMO_STEP_LABEL[state.demoStep]}
              </span>
            </div>

            <div className="w-full bg-[var(--bg-surface)] h-1.5 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, var(--accent-indigo), var(--accent-cyan))' }}
                animate={{ width: `${(state.demoStep / 6) * 100}%` }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Header Section */}
      <div className="border-b pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4" style={{ borderColor: 'var(--border-default)' }}>
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold text-[var(--text-dim)]">
            Continuous Trust // NovaBank // Live Posture
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] mt-1">
            See where policy meets reality.
          </h1>
          <p className="text-sm text-[var(--text-muted)] font-mono mt-2 max-w-xl">
            Continuously connect obligations, evidence, risk, and action.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <motion.button
            onClick={handleRunHeroDemo}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="px-4 py-2.5 rounded-xl text-white text-xs font-mono font-bold uppercase tracking-widest cursor-pointer flex items-center gap-2"
            style={{ background: 'linear-gradient(160deg, var(--accent-indigo), var(--accent-indigo))', boxShadow: '0 8px 24px -6px rgba(99,102,241,0.55)' }}
          >
            <Play className="w-3.5 h-3.5 fill-white" /> Launch Demonstration
          </motion.button>
        </div>
      </div>

      {/* Trust Operations Center — cinematic 3D Trust Core */}
      <div className="cyber-card relative overflow-hidden p-0" style={{ minHeight: 220 }}>
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 70% 90% at 20% 50%, rgba(63,216,224,0.07), transparent 70%)' }}
        />
        <div className="relative flex flex-col md:flex-row items-center gap-4 p-6">
          <div className="w-40 h-40 md:w-48 md:h-48 shrink-0">
            <TrustCore3D score={trustScore} variant="hero" />
          </div>
          <div className="flex-1 min-w-0 text-center md:text-left">
            <span className="text-[10px] font-mono text-[var(--accent-cyan-text)] uppercase tracking-[0.25em] font-bold">
              Trust Operations Center
            </span>
            <div className="text-3xl font-bold text-[var(--text-primary)] mt-1">
              {trustScore}% Continuous Trust
            </div>
            <p className="text-sm text-[var(--text-muted)] font-mono mt-2 max-w-lg">
              Live posture, rendered from real evidence and deterministic gap calculations — not a decorative animation.
            </p>
          </div>
        </div>
      </div>

      {/* Hero Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* Trust Posture Ring */}
        <div className="cyber-card p-5 flex items-center gap-4 md:col-span-1">
          <TrustRing score={trustScore} size={104} strokeWidth={8} onClick={() => setShowScoreDrivers(true)} />
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-mono text-[var(--text-dim)] uppercase tracking-[0.2em] font-bold">Continuous Trust Score</span>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] font-mono text-[var(--accent-emerald-text)]">
              <TrendingUp className="w-3 h-3" /> vs. last assessment
            </div>
            <button
              onClick={() => setShowScoreDrivers(true)}
              className="mt-3 text-[10px] font-mono text-[var(--accent-cyan)] hover:underline underline-offset-4 flex items-center gap-1 cursor-pointer"
            >
              Why did trust change? <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Policy-Reality Gaps Count */}
        <div className="cyber-card p-5">
          <div className="flex items-center justify-between mb-3 border-b pb-2" style={{ borderColor: 'var(--border-subtle)' }}>
            <span className="text-[10px] font-mono text-[var(--text-dim)] uppercase tracking-[0.2em] font-bold">Policy-Reality Gaps</span>
            <span className="p-1.5 rounded-lg" style={{ background: 'var(--accent-amber-dim)' }}>
              <AlertTriangle className="w-4 h-4" style={{ color: 'var(--accent-amber)' }} />
            </span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold text-[var(--text-primary)] tabular-nums">{Math.round(gapCount)}</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md font-bold" style={{ color: 'var(--accent-amber)', background: 'var(--accent-amber-dim)', border: '1px solid rgba(251,191,36,0.3)' }}>
              Requires Action
            </span>
          </div>
          <p className="text-[10px] font-mono text-[var(--text-muted)] mt-4 uppercase tracking-wider">
            Largest Delta: <strong style={{ color: 'var(--accent-red)' }}>18.0% (CTL-IAM-01 MFA)</strong>
          </p>
        </div>

        {/* Financial Risk Exposure */}
        <div className="cyber-card p-5">
          <div className="flex items-center justify-between mb-3 border-b pb-2" style={{ borderColor: 'var(--border-subtle)' }}>
            <span className="text-[10px] font-mono text-[var(--text-dim)] uppercase tracking-[0.2em] font-bold">Annual Loss Expectancy</span>
            <span className="p-1.5 rounded-lg" style={{ background: 'var(--accent-red-dim)' }}>
              <DollarSign className="w-4 h-4" style={{ color: 'var(--accent-red)' }} />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-[var(--text-primary)] tabular-nums">${exposureM.toFixed(2)}M</span>
            <span className="text-[10px] font-mono font-bold" style={{ color: 'var(--accent-red)' }}>ALE Risk</span>
          </div>
          <p className="text-[10px] font-mono text-[var(--text-muted)] mt-4 uppercase tracking-wider">
            Across {openRisks.length} unmitigated threat vectors
          </p>
        </div>

        {/* Active Evidence Telemetry */}
        <div className="cyber-card p-5">
          <div className="flex items-center justify-between mb-3 border-b pb-2" style={{ borderColor: 'var(--border-subtle)' }}>
            <span className="text-[10px] font-mono text-[var(--text-dim)] uppercase tracking-[0.2em] font-bold">Telemetry Proofs</span>
            <span className="p-1.5 rounded-lg" style={{ background: 'var(--accent-emerald-dim)' }}>
              <Database className="w-4 h-4" style={{ color: 'var(--accent-emerald-text)' }} />
            </span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold text-[var(--text-primary)] tabular-nums">{Math.round(evidenceCount)}</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md font-bold" style={{ color: 'var(--accent-emerald-text)', background: 'var(--accent-emerald-dim)', border: '1px solid rgba(16,185,129,0.3)' }}>
              SHA-256 Hashed
            </span>
          </div>
          <p className="text-[10px] font-mono text-[var(--text-muted)] mt-4 uppercase tracking-wider">
            Freshness: <span style={{ color: 'var(--accent-emerald-text)' }} className="font-bold">Live (&lt; 15 mins)</span>
          </p>
        </div>
      </div>

      {/* Animated Trust Chain — signature visual */}
      <div className="cyber-card p-5">
        <div className="flex items-center justify-between mb-4 border-b pb-2" style={{ borderColor: 'var(--border-default)' }}>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[var(--accent-cyan)]" />
            <h2 className="text-xs font-bold font-mono text-[var(--text-primary)] uppercase tracking-[0.2em]">
              Trust-Chain Lineage
            </h2>
          </div>
          <span className="text-[10px] font-mono text-[var(--text-muted)] bg-[var(--bg-surface-elevated)] px-2.5 py-1 rounded-md border border-[var(--border-default)] font-bold">
            Policy → Proof → Gap → Risk → Action
          </span>
        </div>

        <TrustChain nodes={chainNodes} activeStep={chainActiveStep} onNavigate={setActiveTab} />
      </div>

      {/* Main Grid: Policy-Reality Gap Table & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Policy-Reality Gap Table (2 cols) */}
        <div className="lg:col-span-2 cyber-card p-5 space-y-4">
          <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--border-default)' }}>
            <div>
              <h2 className="text-xs font-bold font-mono text-[var(--text-primary)] uppercase tracking-[0.2em] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" style={{ color: 'var(--accent-amber)' }} />
                Active Policy-Reality Gaps
              </h2>
              <p className="text-[11px] text-[var(--text-muted)] font-mono mt-0.5">
                Quantified delta between policy target requirements and evidence telemetry
              </p>
            </div>
            <button
              onClick={() => setActiveTab('gaps')}
              className="text-xs font-mono text-[var(--accent-cyan)] font-bold hover:underline underline-offset-4 flex items-center gap-1 cursor-pointer"
            >
              View All <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b text-[var(--text-dim)] uppercase tracking-wider" style={{ borderColor: 'var(--border-default)' }}>
                  <th className="py-2.5 px-3">Control Code</th>
                  <th className="py-2.5 px-3">Policy Target</th>
                  <th className="py-2.5 px-3">Actual Reality</th>
                  <th className="py-2.5 px-3">Gap %</th>
                  <th className="py-2.5 px-3">Financial Risk</th>
                  <th className="py-2.5 px-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                {state.gaps.map((gap) => (
                  <tr key={gap.id} className="hover:bg-[var(--bg-surface-elevated)] transition-colors">
                    <td className="py-3 px-3">
                      <div className="font-bold text-[var(--text-primary)]">{gap.controlCode}</div>
                      <div className="text-[10px] text-[var(--text-muted)] truncate max-w-[180px]">{gap.title}</div>
                    </td>
                    <td className="py-3 px-3 font-bold" style={{ color: 'var(--accent-emerald-text)' }}>{gap.targetPercent}%</td>
                    <td className="py-3 px-3 text-[var(--text-primary)] font-bold">{gap.actualPercent}%</td>
                    <td className="py-3 px-3">
                      {gap.gapPercent > 0 ? (
                        <span className="px-2 py-0.5 rounded-md font-bold text-[10px]" style={{ color: 'var(--accent-red)', background: 'var(--accent-red-dim)', border: '1px solid rgba(248,113,113,0.3)' }}>
                          -{gap.gapPercent}%
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-md font-bold text-[10px]" style={{ color: 'var(--accent-emerald-text)', background: 'var(--accent-emerald-dim)', border: '1px solid rgba(16,185,129,0.3)' }}>
                          0% Compliant
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-[var(--text-primary)]">
                      ${(gap.financialExposureUSD / 1000).toFixed(0)}k ALE
                    </td>
                    <td className="py-3 px-3">
                      <button
                        onClick={() => setActiveTab('remediation')}
                        className="px-2.5 py-1 rounded-md text-white hover:opacity-90 text-[10px] font-bold uppercase tracking-wider transition-opacity cursor-pointer"
                        style={{ background: 'var(--accent-indigo)' }}
                      >
                        Remediate
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions & Live Telemetry Panel (1 col) */}
        <div className="space-y-4">

          {/* Hero Run CTA */}
          <div className="cyber-card-active p-5">
            <h3 className="text-xs font-bold font-mono text-[var(--text-primary)] uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[var(--accent-cyan)]" />
              Launch Demonstration
            </h3>
            <p className="text-xs text-[var(--text-muted)] font-mono mb-4 leading-relaxed">
              Run the full end-to-end NovaBank scenario: Policy POL-IAM-01 → Okta Evidence → 18% Gap → Risk Exposure → 1-Click Remediation → Posture Update.
            </p>
            <motion.button
              onClick={handleRunHeroDemo}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-2.5 rounded-xl text-white font-mono font-extrabold text-xs tracking-widest uppercase flex items-center justify-center gap-2 cursor-pointer"
              style={{ background: 'linear-gradient(160deg, var(--accent-indigo), var(--accent-indigo))' }}
            >
              <Play className="w-4 h-4 fill-white" />
              Execute Hero Demo
            </motion.button>
          </div>

          {/* Live Evidence Telemetry Ticker */}
          <div className="cyber-card p-5 space-y-3">
            <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: 'var(--border-default)' }}>
              <h3 className="text-xs font-bold font-mono text-[var(--text-primary)] uppercase tracking-[0.2em] flex items-center gap-2">
                <Database className="w-3.5 h-3.5" style={{ color: 'var(--accent-emerald-text)' }} />
                Live Telemetry Feeds
              </h3>
              <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)] pulse-glow"></span>
            </div>

            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
              {state.evidence.map((ev) => (
                <div key={ev.id} className="p-2.5 rounded-lg border text-xs font-mono space-y-1" style={{ background: 'var(--bg-surface-elevated)', borderColor: 'var(--border-subtle)' }}>
                  <div className="flex items-center justify-between text-[var(--text-primary)] font-bold">
                    <span>{ev.title}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ color: 'var(--accent-emerald-text)', background: 'var(--accent-emerald-dim)', border: '1px solid rgba(16,185,129,0.3)' }}>
                      {ev.passRate}% Pass
                    </span>
                  </div>
                  <div className="text-[10px] text-[var(--text-dim)] truncate font-mono">
                    SHA256: {ev.sha256Hash}
                  </div>
                  <div className="text-[10px] text-[var(--text-muted)] flex items-center justify-between">
                    <span>Source: {ev.sourceSystem}</span>
                    <span>{new Date(ev.freshnessTimestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Score Driver Drawer — "Why did trust change?" (Section 11) */}
      <AnimatePresence>
        {showScoreDrivers && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowScoreDrivers(false)}
            />
            <motion.div
              className="fixed top-0 right-0 h-full w-full max-w-sm z-50 glass-panel border-l p-6 overflow-y-auto"
              style={{ borderColor: 'var(--border-default)' }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold font-mono uppercase tracking-[0.2em] text-[var(--text-primary)]">
                  Why did trust change?
                </h3>
                <button onClick={() => setShowScoreDrivers(false)} className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[11px] font-mono text-[var(--text-muted)] mb-4">
                Score contributors, derived from current gap and evidence state.
              </p>

              <div className="space-y-2">
                {state.gaps.map((gap, i) => (
                  <motion.div
                    key={gap.id}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center justify-between p-3 rounded-lg border"
                    style={{ background: 'var(--bg-surface-elevated)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div>
                      <div className="text-xs font-bold text-[var(--text-primary)]">{gap.controlCode}</div>
                      <div className="text-[10px] font-mono text-[var(--text-muted)] truncate max-w-[200px]">{gap.title}</div>
                    </div>
                    <span
                      className="text-xs font-mono font-bold"
                      style={{ color: gap.gapPercent > 0 ? 'var(--accent-red)' : 'var(--accent-emerald-text)' }}
                    >
                      {gap.gapPercent > 0 ? `-${gap.gapPercent}` : '0'}
                    </span>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: state.gaps.length * 0.06 }}
                  className="flex items-center justify-between p-3 rounded-lg border"
                  style={{ background: 'var(--accent-emerald-dim)', borderColor: 'rgba(16,185,129,0.3)' }}
                >
                  <div className="text-xs font-bold text-[var(--text-primary)]">Fresh Evidence Coverage</div>
                  <span className="text-xs font-mono font-bold" style={{ color: 'var(--accent-emerald-text)' }}>
                    {state.evidence.length} sources
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};
