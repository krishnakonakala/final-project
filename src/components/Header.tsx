import React from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  Activity,
  UserCheck,
  RotateCcw,
  Play,
  Search,
  FileText,
  Sliders,
  Database,
  AlertTriangle,
  Wrench,
  Bot,
  Flame,
  History,
  GitGraph
} from 'lucide-react';
import { PersonaRole } from '../types';
import { store } from '../services/store';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentPersona: PersonaRole;
  onOpenCommandPalette: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  currentPersona,
  onOpenCommandPalette
}) => {
  const handleRunHeroDemo = () => {
    store.runHeroDemoSequence();
  };

  const handleReset = () => {
    if (confirm('Reset NovaBank dataset to initial baseline?')) {
      store.resetDemo();
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'explorer', label: 'Policy-to-Proof', icon: GitGraph },
    { id: 'policies', label: 'Policies', icon: FileText },
    { id: 'controls', label: 'Controls', icon: Sliders },
    { id: 'evidence', label: 'Evidence Hub', icon: Database },
    { id: 'gaps', label: 'Gaps & Risks', icon: AlertTriangle },
    { id: 'remediation', label: 'Remediation', icon: Wrench },
    { id: 'trustai', label: 'TrustAI Copilot', icon: Bot },
    { id: 'sandbox', label: 'Security Sandbox', icon: Flame },
    { id: 'audit', label: 'Audit Trail', icon: History }
  ];

  return (
    <header className="sticky top-0 z-40 glass-panel border-b px-4 py-4" style={{ borderColor: 'var(--border-default)' }}>
      {/* Technical status stripe */}
      <div className="max-w-7xl mx-auto flex justify-between items-center pb-2 mb-3 border-b text-[10px] uppercase font-mono tracking-[0.25em] text-[var(--text-dim)]" style={{ borderColor: 'var(--border-subtle)' }}>
        <span>Continuous Trust // Live Posture</span>
        <span className="hidden sm:inline">NovaBank // Continuous Compliance Edition</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)] pulse-glow"></span>
          NovaBank Telemetry: <strong className="text-[var(--accent-emerald-text)]">LIVE</strong>
        </span>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">

        {/* Brand & Title */}
        <div className="flex items-center gap-3 w-full lg:w-auto justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div
              className="flex items-center justify-center w-10 h-10 rounded-xl relative"
              style={{ background: 'linear-gradient(160deg, var(--accent-indigo), var(--accent-indigo))' }}
            >
              <ShieldCheck className="w-5 h-5 text-white" />
              <div className="absolute inset-0 rounded-xl" style={{ boxShadow: '0 0 18px 2px rgba(99,102,241,0.35)' }} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                  AI Continuous <span className="font-mono text-xs uppercase tracking-[0.2em] bg-[var(--bg-surface-focus)] text-[var(--accent-cyan)] px-2 py-0.5 rounded-md ml-1 border border-[var(--border-default)]">Trust</span>
                </h1>
                <span className="text-[9px] uppercase font-mono px-2 py-0.5 rounded-md border border-[var(--border-default)] text-[var(--text-muted)] font-bold">
                  v5.0
                </span>
              </div>
              <p className="text-[11px] text-[var(--text-muted)] font-mono flex items-center gap-1.5 mt-0.5 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)]"></span>
                <span>NovaBank Security Ledger</span>
              </p>
            </div>
          </div>

          {/* Quick Actions (Mobile View) */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={handleRunHeroDemo}
              className="px-2.5 py-1.5 rounded-lg bg-[var(--accent-indigo)] text-white text-xs font-mono font-medium flex items-center gap-1"
            >
              <Play className="w-3.5 h-3.5 fill-white" /> Demo
            </button>
          </div>
        </div>

        {/* Persona Switcher, Command Search, Hero Demo Button */}
        <div className="flex items-center gap-3 w-full lg:w-auto justify-end overflow-x-auto pb-1 lg:pb-0">

          {/* Command Palette Trigger */}
          <button
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-default)] text-[var(--text-primary)] text-xs font-mono hover:border-[var(--accent-indigo)] transition-colors cursor-pointer"
            title="Open Command Palette (Cmd+K)"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline uppercase tracking-wider text-[11px] font-bold">Search</span>
            <kbd className="hidden md:inline px-1.5 py-0.5 rounded border border-[var(--border-default)] bg-[var(--bg-graphite)] text-[9px] text-[var(--text-muted)] font-mono">
              ⌘K
            </kbd>
          </button>

          {/* Persona Switcher */}
          <div className="flex items-center gap-1.5 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-default)] px-2.5 py-1">
            <UserCheck className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
            <span className="text-[10px] text-[var(--text-muted)] font-mono uppercase tracking-wider hidden sm:inline">Role:</span>
            <select
              value={currentPersona}
              onChange={(e) => store.setPersona(e.target.value as PersonaRole)}
              className="bg-transparent text-xs font-mono text-[var(--text-primary)] font-bold focus:outline-none cursor-pointer"
            >
              <option value="EXECUTIVE" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Executive / CISO</option>
              <option value="AUDITOR" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Auditor Mode</option>
              <option value="COMPLIANCE_MANAGER" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Compliance Lead</option>
              <option value="RISK_MANAGER" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Risk Manager</option>
              <option value="ADMINISTRATOR" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Security Admin</option>
            </select>
          </div>

          {/* Hero Demo Trigger Button */}
          <motion.button
            onClick={handleRunHeroDemo}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="px-3 py-1.5 rounded-lg text-white text-xs font-mono font-bold tracking-wider uppercase flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            style={{ background: 'linear-gradient(160deg, var(--accent-indigo), var(--accent-indigo))', boxShadow: '0 4px 16px -4px rgba(99,102,241,0.5)' }}
          >
            <Play className="w-3.5 h-3.5 fill-white text-white" />
            <span>⚡ 3-Min Demo</span>
          </motion.button>

          {/* Reset Demo Button */}
          <button
            onClick={handleReset}
            aria-label="Reset NovaBank baseline data"
            className="p-1.5 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-default)] text-[var(--text-muted)] hover:text-[var(--accent-red)] hover:border-[var(--accent-red)] text-xs transition-colors cursor-pointer"
            title="Reset NovaBank Baseline Data"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <nav className="max-w-7xl mx-auto mt-3 pt-2 border-t flex items-center gap-1 overflow-x-auto no-scrollbar" style={{ borderColor: 'var(--border-subtle)' }}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider font-semibold transition-colors whitespace-nowrap cursor-pointer rounded-lg"
              style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-muted)' }}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-active-pill"
                  className="absolute inset-0 rounded-lg"
                  style={{ background: 'var(--bg-surface-focus)', border: '1px solid var(--border-strong)' }}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <Icon className="w-3.5 h-3.5 relative z-10" style={{ color: isActive ? 'var(--accent-cyan)' : 'var(--text-dim)' }} />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
};
