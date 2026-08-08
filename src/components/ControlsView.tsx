import React, { useState } from 'react';
import { Sliders, Filter, CheckCircle2, AlertTriangle, Database, Clock, ArrowUpRight } from 'lucide-react';
import { AppState } from '../services/store';

interface ControlsViewProps {
  state: AppState;
  setActiveTab: (tab: string) => void;
}

export const ControlsView: React.FC<ControlsViewProps> = ({ state, setActiveTab }) => {
  const [filterCategory, setFilterCategory] = useState<string>('ALL');

  const categories = ['ALL', 'IAM & Authentication', 'Cloud Infrastructure', 'Endpoint Security', 'Cryptography', 'DevSecOps'];

  const filteredControls = filterCategory === 'ALL'
    ? state.controls
    : state.controls.filter((c) => c.category === filterCategory);

  return (
    <div className="space-y-6">
      
      {/* Header & Filter */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[var(--border-default)] pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold text-[var(--text-muted)]">
            Operational Safeguards
          </span>
          <h2 className="text-3xl font-sans font-bold text-[var(--text-primary)] flex items-center gap-2 mt-0.5">
            <Sliders className="w-6 h-6 text-[var(--text-primary)]" />
            Continuous Control Library & Measured Posture
          </h2>
          <p className="text-xs text-[var(--text-muted)] font-mono mt-1">
            Real-time compliance measurement comparing defined Policy Targets (100%) against live Evidence Reality.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-2.5 py-1 text-xs font-mono transition-colors cursor-pointer whitespace-nowrap uppercase tracking-wider ${
                filterCategory === cat
                  ? 'bg-[var(--bg-surface-focus)] text-[var(--text-primary)] font-bold border border-[var(--border-default)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-default)]/30 hover:border-[var(--border-default)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Control Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredControls.map((control) => {
          const isCompliant = control.currentReality >= control.targetCompliance;
          const gap = control.targetCompliance - control.currentReality;

          return (
            <div key={control.id} className="cyber-card p-5 space-y-4 bg-[var(--bg-surface)] border-[var(--border-default)]">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-[var(--bg-inset)] border border-[var(--border-default)] text-[var(--text-primary)] font-mono text-xs font-bold">
                      {control.code}
                    </span>
                    <span className="text-[10px] font-mono text-[var(--text-muted)] font-bold uppercase tracking-wider">{control.frameworkRef}</span>
                  </div>
                  <h3 className="text-base font-sans font-bold text-[var(--text-primary)] mt-1.5">{control.title}</h3>
                </div>

                <span
                  className={`text-[10px] font-mono font-bold px-2.5 py-1 uppercase tracking-wider border ${
                    isCompliant
                      ? 'bg-[var(--accent-emerald)] text-white border-[var(--accent-emerald)]'
                      : 'bg-[var(--accent-red)] text-white border-[var(--accent-red)]'
                  }`}
                >
                  {isCompliant ? 'COMPLIANT' : 'GAP IDENTIFIED'}
                </span>
              </div>

              {/* Target vs Reality Comparison Visual Bar */}
              <div className="space-y-1.5 font-mono text-xs">
                <div className="flex items-center justify-between text-[var(--text-primary)]">
                  <span>Target: <strong className="text-[var(--accent-emerald-text)]">{control.targetCompliance}%</strong></span>
                  <span>Reality: <strong className={isCompliant ? 'text-[var(--accent-emerald-text)]' : 'text-[var(--accent-red)]'}>{control.currentReality}%</strong></span>
                </div>

                <div className="w-full bg-[var(--bg-inset)] h-2.5 border border-[var(--border-default)]">
                  <div
                    className={`h-full transition-all duration-500 ${isCompliant ? 'bg-[var(--accent-emerald)]' : 'bg-[var(--accent-red)]'}`}
                    style={{ width: `${control.currentReality}%` }}
                  ></div>
                </div>

                {!isCompliant && (
                  <p className="text-[11px] text-[var(--accent-red)] font-mono font-bold">
                    ⚠️ Delta Exposure: <strong>-{gap.toFixed(1)}% Gap</strong>
                  </p>
                )}
              </div>

              {/* Mapped Evidence Sources & Last Evaluated */}
              <div className="pt-3 border-t border-[var(--border-default)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                <div className="flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-[var(--text-primary)]" />
                  <span className="truncate max-w-[200px] text-[var(--text-primary)] font-bold">{control.evidenceTypes.join(', ')}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[var(--text-muted)]" />
                  <span>{new Date(control.lastEvaluated).toLocaleTimeString()}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
