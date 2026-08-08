import React, { useState } from 'react';
import { Wrench, CheckCircle2, ShieldCheck, UserCheck, Play, Lock, FileCode, Clock } from 'lucide-react';
import { AppState, store } from '../services/store';

interface RemediationViewProps {
  state: AppState;
  setActiveTab: (tab: string) => void;
}

export const RemediationView: React.FC<RemediationViewProps> = ({ state, setActiveTab }) => {
  const [executingId, setExecutingId] = useState<string | null>(null);

  const handleExecute = (id: string) => {
    setExecutingId(id);
    setTimeout(() => {
      store.executeRemediation(id);
      setExecutingId(null);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="border-b border-[var(--border-default)] pb-4">
        <span className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold text-[var(--text-muted)]">
          Active Enforcement & Signoff
        </span>
        <h2 className="text-3xl font-sans font-bold text-[var(--text-primary)] flex items-center gap-2 mt-0.5">
          <Wrench className="w-6 h-6 text-[var(--text-primary)]" />
          Remediation Workflows & High-Impact Approval Gates
        </h2>
        <p className="text-xs text-[var(--text-muted)] font-mono mt-1">
          Automated action plans requiring CISO human-in-the-loop signoff to close Policy-Reality Gaps and restore 100% compliance posture.
        </p>
      </div>

      {/* Remediation Action Cards */}
      <div className="space-y-4">
        {state.remediations.map((rem) => {
          const isPending = rem.status === 'PENDING_HUMAN_APPROVAL' || rem.status === 'RECOMMENDED';
          const isExecuted = rem.status === 'EXECUTED' || rem.status === 'VERIFIED';
          const isCurrentExecuting = executingId === rem.id;

          return (
            <div key={rem.id} className="cyber-card p-5 space-y-4 bg-[var(--bg-surface)] border-[var(--border-default)]">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-[var(--bg-surface-focus)] text-[var(--text-primary)] font-mono text-[10px] font-bold uppercase tracking-wider">
                      ACTION: {rem.actionType}
                    </span>
                    <span className="text-xs font-mono text-[var(--accent-emerald-text)] font-bold">
                      +{rem.estimatedPostureGain}% Posture Gain
                    </span>
                  </div>
                  <h3 className="text-base font-sans font-bold text-[var(--text-primary)] mt-1.5">{rem.title}</h3>
                </div>

                <span
                  className={`text-xs font-mono font-bold px-3 py-1 uppercase tracking-wider border ${
                    isExecuted
                      ? 'bg-[var(--accent-emerald)] text-white border-[var(--accent-emerald)]'
                      : 'bg-[var(--accent-amber)] text-white border-[var(--accent-amber)]'
                  }`}
                >
                  {isExecuted ? '✅ EXECUTED & VERIFIED' : '⚡ AWAITING HUMAN APPROVAL'}
                </span>
              </div>

              <p className="text-xs text-[var(--text-primary)] font-mono leading-relaxed bg-[var(--bg-inset)] p-3 border border-[var(--border-default)]">
                {rem.description}
              </p>

              {/* High Impact Human Approval Gate Details */}
              {!rem.automated && (
                <div className="p-3 bg-[var(--accent-amber)]/10 border border-[var(--accent-amber)] space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between text-[var(--accent-amber)] font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <UserCheck className="w-4 h-4 text-[var(--accent-amber)]" />
                      High-Impact Human Approval Gate Required
                    </span>
                    <span>Approver: {rem.humanApprover || 'CISO Office'}</span>
                  </div>
                  <p className="text-[var(--text-muted)] text-[11px] font-bold">
                    This action mutates production Okta/AWS configurations affecting 180 accounts. Server-side checks verify authorization before payload execution.
                  </p>
                </div>
              )}

              {/* Execution Audit Log Stream */}
              <div className="space-y-1 font-mono text-xs">
                <span className="text-[var(--text-muted)] font-bold text-[10px] uppercase tracking-wider">Execution Trail Logs:</span>
                <div className="p-2.5 bg-[var(--bg-inset)] border border-[var(--border-default)] space-y-1 text-[11px] font-mono text-[var(--text-primary)] max-h-[120px] overflow-y-auto font-bold">
                  {rem.executionLogs.map((log, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="text-[var(--text-primary)]">›</span>
                      <span>{log}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              {isPending && (
                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    onClick={() => handleExecute(rem.id)}
                    disabled={isCurrentExecuting}
                    className="px-4 py-2 bg-[var(--bg-surface-focus)] text-[var(--text-primary)] hover:bg-[var(--border-strong)] font-mono font-bold text-xs tracking-widest uppercase flex items-center gap-2 border border-[var(--border-default)] transition-all cursor-pointer"
                  >
                    {isCurrentExecuting ? (
                      <>
                        <Clock className="w-4 h-4 animate-spin text-[var(--text-primary)]" />
                        Executing & Mutating Config...
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-[var(--text-primary)] text-[var(--text-primary)]" />
                        Approve & Execute Remediation
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
