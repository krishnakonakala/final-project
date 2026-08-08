import React, { useState } from 'react';
import {
  GitGraph,
  FileText,
  Sliders,
  Database,
  AlertTriangle,
  Flame,
  Wrench,
  CheckCircle2,
  Lock,
  ChevronRight,
  ShieldAlert,
  ArrowRight,
  Code
} from 'lucide-react';
import { AppState } from '../services/store';

interface PolicyToProofExplorerProps {
  state: AppState;
}

export const PolicyToProofExplorer: React.FC<PolicyToProofExplorerProps> = ({ state }) => {
  const [selectedChainId, setSelectedChainId] = useState<string>('pol-001');

  const activePolicy = state.policies.find((p) => p.id === selectedChainId) || state.policies[0];
  const relatedControl = state.controls.find((c) => c.policyId === activePolicy.id) || state.controls[0];
  const relatedEvidence = state.evidence.find((e) => e.controlIds.includes(relatedControl.id)) || state.evidence[0];
  const relatedGap = state.gaps.find((g) => g.controlId === relatedControl.id);
  const relatedRisk = state.risks.find((r) => r.gapId === relatedGap?.id);
  const relatedRemediation = state.remediations.find((r) => r.riskId === relatedRisk?.id || r.controlId === relatedControl.id);

  return (
    <div className="space-y-6">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[var(--border-default)] pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold text-[var(--text-muted)]">
            Deterministic Provenance
          </span>
          <h2 className="text-3xl font-sans font-bold text-[var(--text-primary)] flex items-center gap-2 mt-0.5">
            <GitGraph className="w-6 h-6 text-[var(--text-primary)]" />
            Policy-to-Proof Lineage Explorer
          </h2>
          <p className="text-xs text-[var(--text-muted)] font-mono mt-1">
            Trace deterministic lineage backward from Policy → Control → Raw Evidence SHA-256 Proof → Gap → STRIDE Risk → Remediation.
          </p>
        </div>

        {/* Chain Selector */}
        <div className="flex items-center gap-2 bg-[var(--bg-surface)] border border-[var(--border-default)] p-2">
          <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider font-bold">Policy Context:</span>
          <select
            value={selectedChainId}
            onChange={(e) => setSelectedChainId(e.target.value)}
            className="bg-transparent text-xs font-mono text-[var(--text-primary)] font-bold focus:outline-none cursor-pointer"
          >
            {state.policies.map((p) => (
              <option key={p.id} value={p.id} className="bg-[var(--bg-inset)] text-[var(--text-primary)]">
                {p.code} - {p.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Visual Lineage Nodes Sequence */}
      <div className="cyber-card p-6 overflow-x-auto bg-[var(--bg-surface)] border-[var(--border-default)]">
        <div className="flex items-center justify-between min-w-[900px] gap-2">
          
          {/* Node 1: Policy */}
          <div className="flex-1 p-3 bg-[var(--bg-inset)] border border-[var(--border-default)] space-y-1 text-center">
            <div className="flex items-center justify-center gap-1.5 text-[var(--text-primary)] text-xs font-mono font-bold uppercase tracking-wider">
              <FileText className="w-4 h-4" /> POLICY
            </div>
            <div className="text-xs font-mono font-bold text-[var(--text-primary)]">{activePolicy.code}</div>
            <div className="text-[10px] font-mono text-[var(--text-muted)] truncate">{activePolicy.title}</div>
          </div>

          <ArrowRight className="w-4 h-4 text-[var(--text-primary)] shrink-0" />

          {/* Node 2: Requirement */}
          <div className="flex-1 p-3 bg-[var(--bg-inset)] border border-[var(--border-default)] space-y-1 text-center">
            <div className="flex items-center justify-center gap-1.5 text-[var(--text-primary)] text-xs font-mono font-bold uppercase tracking-wider">
              <Code className="w-4 h-4" /> REQUIREMENT
            </div>
            <div className="text-xs font-mono font-bold text-[var(--text-primary)]">
              {activePolicy.requirements[0]?.code || 'REQ-01'}
            </div>
            <div className="text-[10px] font-mono text-[var(--text-muted)] truncate">Weight: {activePolicy.requirements[0]?.weight}/5</div>
          </div>

          <ArrowRight className="w-4 h-4 text-[var(--text-primary)] shrink-0" />

          {/* Node 3: Control */}
          <div className="flex-1 p-3 bg-[var(--bg-inset)] border border-[var(--border-default)] space-y-1 text-center">
            <div className="flex items-center justify-center gap-1.5 text-[var(--text-primary)] text-xs font-mono font-bold uppercase tracking-wider">
              <Sliders className="w-4 h-4 text-[var(--text-primary)]" /> CONTROL
            </div>
            <div className="text-xs font-mono font-bold text-[var(--text-primary)]">{relatedControl.code}</div>
            <div className="text-[10px] font-mono text-[var(--accent-emerald-text)] font-bold">Target: {relatedControl.targetCompliance}%</div>
          </div>

          <ArrowRight className="w-4 h-4 text-[var(--accent-emerald-text)] shrink-0" />

          {/* Node 4: Evidence Proof */}
          <div className="flex-1 p-3 bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)] space-y-1 text-center">
            <div className="flex items-center justify-center gap-1.5 text-[var(--accent-emerald-text)] text-xs font-mono font-bold uppercase tracking-wider">
              <Database className="w-4 h-4" /> PROOF HASH
            </div>
            <div className="text-[11px] font-mono font-bold text-[var(--accent-emerald-text)]">
              Pass Rate: {relatedEvidence?.passRate || relatedControl.currentReality}%
            </div>
            <div className="text-[9px] font-mono text-[var(--text-muted)] truncate">
              {relatedEvidence?.sha256Hash.substring(0, 12)}...
            </div>
          </div>

          <ArrowRight className="w-4 h-4 text-[var(--accent-amber)] shrink-0" />

          {/* Node 5: Gap */}
          <div className="flex-1 p-3 bg-[var(--accent-amber)]/10 border border-[var(--accent-amber)] space-y-1 text-center">
            <div className="flex items-center justify-center gap-1.5 text-[var(--accent-amber)] text-xs font-mono font-bold uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4" /> GAP
            </div>
            <div className="text-xs font-mono font-bold text-[var(--accent-amber)]">
              {relatedGap ? `-${relatedGap.gapPercent}% Delta` : '0% Gap'}
            </div>
            <div className="text-[10px] font-mono text-[var(--text-muted)]">
              {relatedGap ? `${relatedGap.affectedAssetsCount} Assets` : 'Compliant'}
            </div>
          </div>

          <ArrowRight className="w-4 h-4 text-[var(--accent-red)] shrink-0" />

          {/* Node 6: STRIDE Risk */}
          <div className="flex-1 p-3 bg-[var(--accent-red)]/10 border border-[var(--accent-red)] space-y-1 text-center">
            <div className="flex items-center justify-center gap-1.5 text-[var(--accent-red)] text-xs font-mono font-bold uppercase tracking-wider">
              <Flame className="w-4 h-4" /> RISK
            </div>
            <div className="text-xs font-mono font-bold text-[var(--accent-red)]">
              {relatedRisk ? `$${(relatedRisk.annualLossExpectancyUSD / 1000).toFixed(0)}k ALE` : 'No Risk'}
            </div>
            <div className="text-[10px] font-mono text-[var(--text-muted)]">
              CVSS: {relatedRisk?.cvssScore || 'N/A'}
            </div>
          </div>

          <ArrowRight className="w-4 h-4 text-[var(--text-primary)] shrink-0" />

          {/* Node 7: Action Plan */}
          <div className="flex-1 p-3 bg-[var(--bg-surface-focus)] text-[var(--text-primary)] border border-[var(--border-default)] space-y-1 text-center">
            <div className="flex items-center justify-center gap-1.5 text-[var(--text-primary)] text-xs font-mono font-bold uppercase tracking-wider">
              <Wrench className="w-4 h-4" /> ACTION
            </div>
            <div className="text-[11px] font-mono font-bold text-[var(--text-primary)] truncate">
              {relatedRemediation?.title || 'No Action Needed'}
            </div>
            <div className="text-[10px] font-mono text-[var(--text-primary)]/80 font-bold">
              {relatedRemediation ? `Status: ${relatedRemediation.status}` : 'Verified'}
            </div>
          </div>

        </div>
      </div>

      {/* Detailed Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left: Policy & Evidence Proof Inspector */}
        <div className="cyber-card p-5 space-y-4 bg-[var(--bg-surface)] border-[var(--border-default)]">
          <h3 className="text-xs font-bold font-mono text-[var(--text-primary)] uppercase tracking-[0.2em] flex items-center gap-2 border-b border-[var(--border-default)] pb-2">
            <FileText className="w-4 h-4 text-[var(--text-primary)]" />
            1. Policy Mandate & Technical Proof
          </h3>

          <div className="p-3 bg-[var(--bg-inset)] border border-[var(--border-default)] space-y-2 text-xs font-mono">
            <div className="text-[var(--text-muted)] uppercase font-bold tracking-wider text-[10px]">Clause Text ({activePolicy.code}):</div>
            <p className="text-[var(--text-primary)] leading-relaxed font-sans text-sm font-medium">"{activePolicy.clauseText}"</p>
          </div>

          {relatedEvidence && (
            <div className="p-3 bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)] space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between text-[var(--accent-emerald-text)] font-bold">
                <span>Evidence SHA-256 Proof Record:</span>
                <span className="px-2 py-0.5 bg-[var(--accent-emerald)] text-white text-[10px] font-mono font-bold">
                  VERIFIED IMMUTABLE
                </span>
              </div>
              <div className="p-2 bg-[var(--bg-surface)] text-[var(--text-primary)] text-[11px] font-mono break-all border border-[var(--border-default)]">
                {relatedEvidence.sha256Hash}
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                <div>Source: <span className="text-[var(--text-primary)] font-bold">{relatedEvidence.sourceSystem}</span></div>
                <div>Pass Rate: <span className="text-[var(--accent-emerald-text)] font-bold">{relatedEvidence.passRate}%</span></div>
                <div>Total Records: <span className="text-[var(--text-primary)] font-bold">{relatedEvidence.recordCount}</span></div>
                <div>Failures: <span className="text-[var(--accent-red)] font-bold">{relatedEvidence.failedRecordsCount}</span></div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Gap & Financial Risk Breakdown Inspector */}
        <div className="cyber-card p-5 space-y-4 bg-[var(--bg-surface)] border-[var(--border-default)]">
          <h3 className="text-xs font-bold font-mono text-[var(--text-primary)] uppercase tracking-[0.2em] flex items-center gap-2 border-b border-[var(--border-default)] pb-2">
            <AlertTriangle className="w-4 h-4 text-[var(--accent-amber)]" />
            2. Policy-Reality Gap & STRIDE Threat Analysis
          </h3>

          {relatedGap ? (
            <div className="p-3 bg-[var(--accent-amber)]/10 border border-[var(--accent-amber)] space-y-3 text-xs font-mono">
              <div className="flex items-center justify-between text-[var(--accent-amber)] font-bold">
                <span>{relatedGap.title}</span>
                <span className="px-2 py-0.5 bg-[var(--accent-red)] text-white text-[10px] font-bold">
                  Risk: {relatedGap.riskLevel}
                </span>
              </div>

              <div className="p-2.5 bg-[var(--bg-surface)] text-[var(--text-primary)] leading-relaxed text-[11px] border border-[var(--border-default)]">
                <strong className="text-[var(--accent-amber)]">Root Cause: </strong>
                {relatedGap.rootCauseAnalysis}
              </div>

              {relatedRisk && (
                <div className="p-2.5 bg-[var(--accent-red)]/10 border border-[var(--accent-red)] space-y-1.5 text-[11px]">
                  <div className="text-[var(--accent-red)] font-bold uppercase tracking-wider">Mapped Threat Vector:</div>
                  <p className="text-[var(--text-primary)]">{relatedRisk.threatVector}</p>
                  <div className="flex items-center justify-between text-[var(--text-muted)] pt-1 font-bold">
                    <span>STRIDE: <strong className="text-[var(--accent-red)]">{relatedRisk.strideCategory}</strong></span>
                    <span>CVSS Score: <strong className="text-[var(--accent-red)]">{relatedRisk.cvssScore} / 10</strong></span>
                    <span>ALE Exposure: <strong className="text-[var(--accent-red)]">${relatedRisk.annualLossExpectancyUSD.toLocaleString()}</strong></span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-4 bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)] text-xs font-mono text-[var(--accent-emerald-text)] text-center font-bold">
              ✅ Zero Policy-Reality Gap detected for this control. System operating at 100% target compliance.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
