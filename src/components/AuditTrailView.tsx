import React, { useState } from 'react';
import { History, Hash, ShieldCheck, Download, FileText, CheckCircle2, Lock } from 'lucide-react';
import { AppState } from '../services/store';

interface AuditTrailViewProps {
  state: AppState;
}

export const AuditTrailView: React.FC<AuditTrailViewProps> = ({ state }) => {
  const [filterSeverity, setFilterCategory] = useState<string>('ALL');

  const filteredLogs = filterSeverity === 'ALL'
    ? state.auditLogs
    : state.auditLogs.filter((l) => l.severity === filterSeverity);

  const handleExportReport = () => {
    const reportData = {
      title: 'NovaBank AI Continuous Trust Executive Audit Report',
      exportedAt: new Date().toISOString(),
      trustScore: state.controls.reduce((acc, c) => acc + c.currentReality, 0) / state.controls.length,
      persona: state.currentPersona,
      policiesCount: state.policies.length,
      controlsCount: state.controls.length,
      gapsCount: state.gaps.length,
      openRisksCount: state.risks.filter((r) => r.status === 'OPEN').length,
      remediationsCount: state.remediations.length,
      auditLogs: state.auditLogs
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NovaBank_Audit_Report_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[var(--border-default)] pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold text-[var(--text-muted)]">
            Cryptographic Integrity Ledger
          </span>
          <h2 className="text-3xl font-sans font-bold text-[var(--text-primary)] flex items-center gap-2 mt-0.5">
            <History className="w-6 h-6 text-[var(--text-primary)]" />
            Immutable Cryptographic Audit Trail & Lineage
          </h2>
          <p className="text-xs text-[var(--text-muted)] font-mono mt-1">
            Tamper-proof system activity log verifying compliance events, evidence ingestion, and human remediation approvals.
          </p>
        </div>

        <button
          onClick={handleExportReport}
          className="px-3.5 py-2 bg-[var(--bg-surface-focus)] text-[var(--text-primary)] font-mono font-bold text-xs tracking-widest uppercase hover:bg-[var(--border-strong)] flex items-center gap-2 border border-[var(--border-default)] transition-all cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Export Executive Audit Snapshot
        </button>
      </div>

      {/* Audit Log Table */}
      <div className="cyber-card p-5 space-y-4 bg-[var(--bg-surface)] border-[var(--border-default)]">
        <div className="flex items-center justify-between border-b border-[var(--border-default)] pb-3">
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
            <span className="uppercase font-bold tracking-wider text-[10px]">Filter Severity:</span>
            {['ALL', 'INFO', 'WARN', 'CRITICAL'].map((sev) => (
              <button
                key={sev}
                onClick={() => setFilterCategory(sev)}
                className={`px-2 py-0.5 font-bold cursor-pointer text-[10px] uppercase tracking-wider ${
                  filterSeverity === sev
                    ? 'bg-[var(--bg-surface-focus)] text-[var(--text-primary)]'
                    : 'bg-[var(--bg-inset)] text-[var(--text-primary)] border border-[var(--border-default)]/30 hover:border-[var(--border-default)]'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>

          <span className="text-xs font-mono text-[var(--accent-emerald-text)] font-bold flex items-center gap-1 uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" /> Cryptographically Verified
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-[var(--border-default)] text-[var(--text-muted)] uppercase tracking-wider">
                <th className="py-2.5 px-3 font-bold">Timestamp</th>
                <th className="py-2.5 px-3 font-bold">Actor / Role</th>
                <th className="py-2.5 px-3 font-bold">Action Event</th>
                <th className="py-2.5 px-3 font-bold">Target Details</th>
                <th className="py-2.5 px-3 font-bold">Integrity Hash</th>
                <th className="py-2.5 px-3 font-bold">Severity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-default)]/20">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-[var(--bg-inset)]/50 transition-colors">
                  <td className="py-3 px-3 text-[var(--text-muted)] font-bold">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </td>
                  <td className="py-3 px-3 font-bold text-[var(--text-primary)]">
                    <div>{log.actor}</div>
                    <div className="text-[10px] text-[var(--text-muted)] font-normal uppercase tracking-wider">{log.role}</div>
                  </td>
                  <td className="py-3 px-3 text-[var(--text-primary)] font-bold">{log.action}</td>
                  <td className="py-3 px-3 text-[var(--text-primary)] truncate max-w-[200px]">{log.target}</td>
                  <td className="py-3 px-3 text-[var(--text-muted)] text-[10px] font-mono">{log.integrityHash}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${
                        log.severity === 'CRITICAL'
                          ? 'bg-[var(--accent-red)] text-white border-[var(--accent-red)]'
                          : log.severity === 'WARN'
                          ? 'bg-[var(--accent-amber)] text-white border-[var(--accent-amber)]'
                          : 'bg-[var(--bg-inset)] text-[var(--text-primary)] border-[var(--border-default)]'
                      }`}
                    >
                      {log.severity}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
