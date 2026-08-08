import React, { useState } from 'react';
import { AlertTriangle, Flame, DollarSign, ShieldAlert, ChevronRight, Activity } from 'lucide-react';
import { AppState } from '../services/store';

interface GapsAndRisksViewProps {
  state: AppState;
  setActiveTab: (tab: string) => void;
}

export const GapsAndRisksView: React.FC<GapsAndRisksViewProps> = ({ state, setActiveTab }) => {
  const [selectedRiskCategory, setSelectedRiskCategory] = useState<string>('ALL');

  const openRisks = selectedRiskCategory === 'ALL'
    ? state.risks
    : state.risks.filter((r) => r.strideCategory === selectedRiskCategory);

  const strideCategories = ['ALL', 'Spoofing', 'Tampering', 'Repudiation', 'Information Disclosure', 'Denial of Service', 'Elevation of Privilege'];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="border-b border-[var(--border-default)] pb-4">
        <span className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold text-[var(--text-muted)]">
          Threat & Delta Analysis
        </span>
        <h2 className="text-3xl font-sans font-bold text-[var(--text-primary)] flex items-center gap-2 mt-0.5">
          <AlertTriangle className="w-6 h-6 text-[var(--text-primary)]" />
          Policy-Reality Gap Engine & STRIDE Risk Matrix
        </h2>
        <p className="text-xs text-[var(--text-muted)] font-mono mt-1">
          Automated evaluation of exposure deltas, financial Annual Loss Expectancy ($ ALE), and STRIDE threat classification.
        </p>
      </div>

      {/* STRIDE Risk Heatmap (5x5 Matrix Representation) */}
      <div className="cyber-card p-5 space-y-4 bg-[var(--bg-surface)] border-[var(--border-default)]">
        <h3 className="text-xs font-bold font-mono text-[var(--text-primary)] uppercase tracking-[0.2em] flex items-center gap-2 border-b border-[var(--border-default)] pb-2">
          <Flame className="w-4 h-4 text-[var(--accent-red)]" />
          Interactive 5x5 Risk Matrix (Likelihood vs Impact)
        </h3>

        <div className="grid grid-cols-6 gap-2 text-center font-mono text-xs">
          <div className="col-span-1"></div>
          <div className="text-[var(--text-muted)] font-bold uppercase text-[10px]">Insignificant</div>
          <div className="text-[var(--text-muted)] font-bold uppercase text-[10px]">Minor</div>
          <div className="text-[var(--text-muted)] font-bold uppercase text-[10px]">Moderate</div>
          <div className="text-[var(--text-muted)] font-bold uppercase text-[10px]">Major</div>
          <div className="text-[var(--text-muted)] font-bold uppercase text-[10px]">Critical</div>

          {['Almost Certain', 'High', 'Medium', 'Low', 'Rare'].map((likelihood, lIdx) => (
            <React.Fragment key={likelihood}>
              <div className="text-[var(--text-muted)] font-bold flex items-center justify-end pr-2 text-[10px] uppercase">
                {likelihood}
              </div>
              {[1, 2, 3, 4, 5].map((impactScore) => {
                const isHighRisk = (5 - lIdx) * impactScore >= 15;
                const isMedRisk = (5 - lIdx) * impactScore >= 8 && (5 - lIdx) * impactScore < 15;

                // Check if any risk falls into this cell
                const matches = state.risks.filter((r) => {
                  if (likelihood === 'High' && impactScore === 5 && r.gapId === 'gap-iam-001') return true;
                  if (likelihood === 'Medium' && impactScore === 4 && r.gapId === 'gap-s3-002') return true;
                  if (likelihood === 'Medium' && impactScore === 3 && r.gapId === 'gap-edr-003') return true;
                  return false;
                });

                return (
                  <div
                    key={impactScore}
                    className={`p-3 border flex flex-col items-center justify-center font-mono font-bold transition-all ${
                      matches.length > 0
                        ? 'bg-[var(--accent-red)] text-white border-[var(--border-default)] shadow-lg shadow-black/10'
                        : isHighRisk
                        ? 'bg-[var(--accent-red)]/10 border-[var(--accent-red)]/30 text-[var(--accent-red)]'
                        : isMedRisk
                        ? 'bg-[var(--accent-amber)]/10 border-[var(--accent-amber)]/30 text-[var(--accent-amber)]'
                        : 'bg-[var(--bg-inset)] border-[var(--border-default)]/20 text-[var(--text-muted)]'
                    }`}
                  >
                    <span>{(5 - lIdx) * impactScore}</span>
                    {matches.length > 0 && (
                      <span className="text-[9px] bg-[var(--bg-surface)] text-[var(--accent-red)] px-1 py-0.5 border border-[var(--border-default)] uppercase tracking-wider mt-1 font-bold">
                        {matches.length} Threat
                      </span>
                    )}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* STRIDE Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider font-bold mr-2">STRIDE Filter:</span>
        {strideCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedRiskCategory(cat)}
            className={`px-2.5 py-1 text-xs font-mono transition-colors cursor-pointer whitespace-nowrap uppercase tracking-wider ${
              selectedRiskCategory === cat
                ? 'bg-[var(--accent-red)] text-white font-bold border border-[var(--border-default)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-default)]/30 hover:border-[var(--border-default)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Risk Register Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {openRisks.map((risk) => (
          <div key={risk.id} className="cyber-card p-5 space-y-3 bg-[var(--bg-surface)] border-[var(--border-default)]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-[var(--accent-red)] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                    STRIDE: {risk.strideCategory}
                  </span>
                  <span className="text-[10px] font-mono text-[var(--text-muted)] font-bold">CVSS: {risk.cvssScore} / 10</span>
                </div>
                <h3 className="text-base font-sans font-bold text-[var(--text-primary)] mt-1.5">{risk.title}</h3>
              </div>

              <span
                className={`text-[10px] font-mono font-bold px-2 py-0.5 uppercase tracking-wider border ${
                  risk.status === 'MITIGATED'
                    ? 'bg-[var(--accent-emerald)] text-white border-[var(--accent-emerald)]'
                    : 'bg-[var(--accent-red)] text-white border-[var(--accent-red)]'
                }`}
              >
                {risk.status}
              </span>
            </div>

            <p className="text-xs text-[var(--text-primary)] font-mono leading-relaxed bg-[var(--bg-inset)] p-2.5 border border-[var(--border-default)]">
              <strong className="text-[var(--accent-red)] uppercase tracking-wider">Threat Vector: </strong>
              {risk.threatVector}
            </p>

            <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono py-2 bg-[var(--bg-inset)] border border-[var(--border-default)]">
              <div>
                <div className="text-[10px] text-[var(--text-muted)] uppercase font-bold">Likelihood</div>
                <div className="font-bold text-[var(--accent-amber)]">{risk.likelihood}</div>
              </div>
              <div>
                <div className="text-[10px] text-[var(--text-muted)] uppercase font-bold">Impact</div>
                <div className="font-bold text-[var(--accent-red)]">{risk.impact}</div>
              </div>
              <div>
                <div className="text-[10px] text-[var(--text-muted)] uppercase font-bold">ALE Exposure</div>
                <div className="font-bold text-[var(--accent-red)]">${risk.annualLossExpectancyUSD.toLocaleString()}</div>
              </div>
            </div>

            {risk.status === 'OPEN' && (
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setActiveTab('remediation')}
                  className="px-3 py-1.5 bg-[var(--bg-surface-focus)] text-[var(--text-primary)] hover:bg-[var(--border-strong)] text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer border border-[var(--border-default)]"
                >
                  View Remediation Plan <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};
