import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Play, RotateCcw, Activity, FileText, Sliders, Database, AlertTriangle, Wrench, Bot, Flame, History, GitGraph, UserCheck } from 'lucide-react';
import { store } from '../services/store';
import { PersonaRole } from '../types';
import { modalVariants, backdropVariants } from '../lib/motion';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  setActiveTab: (tab: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, setActiveTab }) => {
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) setSearch('');
  }, [isOpen]);

  const commands = [
    { label: 'Run Hero Scenario Demo', action: () => { store.runHeroDemoSequence(); onClose(); }, icon: Play, category: 'Actions' },
    { label: 'Reset NovaBank Baseline Dataset', action: () => { store.resetDemo(); onClose(); }, icon: RotateCcw, category: 'Actions' },
    { label: 'View Hero Compliance Dashboard', action: () => { setActiveTab('dashboard'); onClose(); }, icon: Activity, category: 'Navigation' },
    { label: 'Open Policy-to-Proof Explorer', action: () => { setActiveTab('explorer'); onClose(); }, icon: GitGraph, category: 'Navigation' },
    { label: 'Manage Security Policies & Requirements', action: () => { setActiveTab('policies'); onClose(); }, icon: FileText, category: 'Navigation' },
    { label: 'Inspect Control Library & Scores', action: () => { setActiveTab('controls'); onClose(); }, icon: Sliders, category: 'Navigation' },
    { label: 'Ingest SHA-256 Evidence Telemetry Dumps', action: () => { setActiveTab('evidence'); onClose(); }, icon: Database, category: 'Navigation' },
    { label: 'Review Policy-Reality Gaps & STRIDE Heatmap', action: () => { setActiveTab('gaps'); onClose(); }, icon: AlertTriangle, category: 'Navigation' },
    { label: 'Execute Remediation & Human Approval Gates', action: () => { setActiveTab('remediation'); onClose(); }, icon: Wrench, category: 'Navigation' },
    { label: 'Open TrustAI Grounded Copilot', action: () => { setActiveTab('trustai'); onClose(); }, icon: Bot, category: 'Navigation' },
    { label: 'Test Adversarial Prompt Injection Lab', action: () => { setActiveTab('sandbox'); onClose(); }, icon: Flame, category: 'Navigation' },
    { label: 'View Cryptographic Audit Trail', action: () => { setActiveTab('audit'); onClose(); }, icon: History, category: 'Navigation' },
    { label: 'Switch Role to CISO / Executive', action: () => { store.setPersona('EXECUTIVE'); onClose(); }, icon: UserCheck, category: 'Roles' },
    { label: 'Switch Role to External Auditor', action: () => { store.setPersona('AUDITOR'); onClose(); }, icon: UserCheck, category: 'Roles' }
  ];

  const filteredCommands = commands.filter((c) =>
    c.label.toLowerCase().includes(search.toLowerCase()) || c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4"
          variants={backdropVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ background: 'rgba(10,13,20,0.7)', backdropFilter: 'blur(6px)' }}
          onClick={onClose}
        >
          <motion.div
            className="glass-panel rounded-2xl max-w-xl w-full p-4 space-y-3"
            style={{ boxShadow: '0 24px 64px -20px rgba(0,0,0,0.8)' }}
            variants={modalVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Bar Input */}
            <div className="flex items-center gap-2.5 pb-2 border-b" style={{ borderColor: 'var(--border-default)' }}>
              <Search className="w-4 h-4 text-[var(--accent-cyan)]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Type a command or jump to page... (ESC to close)"
                className="w-full bg-transparent text-xs font-mono text-[var(--text-primary)] font-bold focus:outline-none placeholder:text-[var(--text-dim)]"
                autoFocus
              />
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface-elevated)] border border-[var(--border-default)] text-[9px] text-[var(--text-muted)] font-mono">
                ESC
              </kbd>
            </div>

            {/* Command List */}
            <div className="space-y-1 max-h-[300px] overflow-y-auto pr-1">
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd, idx) => {
                  const Icon = cmd.icon;
                  return (
                    <motion.button
                      key={idx}
                      onClick={cmd.action}
                      whileHover={{ x: 2 }}
                      className="w-full p-2.5 rounded-lg border flex items-center justify-between text-left text-xs font-mono text-[var(--text-primary)] transition-colors cursor-pointer group hover:border-[var(--accent-indigo)]"
                      style={{ background: 'var(--bg-surface-elevated)', borderColor: 'var(--border-subtle)' }}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-[var(--accent-cyan)]" />
                        <span className="font-bold">{cmd.label}</span>
                      </div>
                      <span className="text-[9px] text-[var(--text-dim)] uppercase tracking-wider">{cmd.category}</span>
                    </motion.button>
                  );
                })
              ) : (
                <div className="p-4 text-center text-xs font-mono text-[var(--text-muted)]">
                  No matching commands found.
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
