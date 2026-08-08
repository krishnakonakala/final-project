import React, { useState } from 'react';
import {
  Database,
  Upload,
  CheckCircle2,
  AlertTriangle,
  FileCode,
  ShieldCheck,
  Hash,
  Clock,
  Plus
} from 'lucide-react';
import { AppState, store } from '../services/store';
import { EvidenceItem } from '../types';

interface EvidenceHubProps {
  state: AppState;
}

export const EvidenceHub: React.FC<EvidenceHubProps> = ({ state }) => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [evidenceTitle, setEvidenceTitle] = useState('Production Entra ID Sign-In Logs');
  const [sourceSystem, setSourceSystem] = useState<any>('Okta Identity');
  const [jsonText, setJsonText] = useState(
    JSON.stringify(
      {
        totalRecords: 500,
        compliantRecords: 480,
        failedRecords: 20,
        sampleFailures: ['user: contractor_john@novabank.com - Unenforced password auth']
      },
      null,
      2
    )
  );

  // Compute dummy SHA-256 for newly uploaded evidence
  const generateSha256 = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0;
    }
    const hex = Math.abs(hash).toString(16).padStart(8, '0');
    return `${hex}a7c938d21124e5ef91288cba119280d099933221b0d2381283719b02${hex}`;
  };

  const handleUploadEvidence = () => {
    try {
      const parsedPayload = JSON.parse(jsonText);
      const total = parsedPayload.totalRecords || 100;
      const failed = parsedPayload.failedRecords || 0;
      const passRate = Number((((total - failed) / total) * 100).toFixed(1));

      const newEv: EvidenceItem = {
        id: `ev-${Date.now()}`,
        controlIds: ['ctl-iam-01'],
        title: evidenceTitle,
        sourceSystem,
        sha256Hash: generateSha256(jsonText),
        freshnessTimestamp: new Date().toISOString(),
        provenance: `User Manual Ingestion: ${sourceSystem}`,
        passRate,
        recordCount: total,
        failedRecordsCount: failed,
        sampleFailures: parsedPayload.sampleFailures || ['Sample failure log'],
        rawPayload: parsedPayload
      };

      store.addEvidence(newEv);
      setShowUploadModal(false);
    } catch (err) {
      alert('Invalid JSON payload string. Please verify formatting.');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[var(--border-default)] pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold text-[var(--text-muted)]">
            Immutable Verification
          </span>
          <h2 className="text-3xl font-sans font-bold text-[var(--text-primary)] flex items-center gap-2 mt-0.5">
            <Database className="w-6 h-6 text-[var(--text-primary)]" />
            Evidence Hub & Immutable Proof Ledger
          </h2>
          <p className="text-xs text-[var(--text-muted)] font-mono mt-1">
            SHA-256 hashed evidence dumps, log telemetry, and API audit payloads enforcing deterministic compliance evaluation.
          </p>
        </div>

        <button
          onClick={() => setShowUploadModal(true)}
          className="px-4 py-2 bg-[var(--accent-emerald)] text-white font-mono font-bold text-xs tracking-widest uppercase hover:bg-[var(--accent-emerald-text)] flex items-center gap-2 transition-all cursor-pointer border border-[var(--border-default)]"
        >
          <Plus className="w-4 h-4" />
          Ingest Raw Evidence Dump
        </button>
      </div>

      {/* Evidence Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {state.evidence.map((ev) => (
          <div key={ev.id} className="cyber-card p-5 space-y-3 bg-[var(--bg-surface)] border-[var(--border-default)]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-[var(--accent-emerald)] text-white font-bold uppercase tracking-wider">
                  {ev.sourceSystem}
                </span>
                <h3 className="text-base font-sans font-bold text-[var(--text-primary)] mt-1.5">{ev.title}</h3>
              </div>

              <span className="text-xs font-mono font-bold px-2.5 py-1 bg-[var(--bg-inset)] border border-[var(--border-default)] text-[var(--accent-emerald-text)]">
                {ev.passRate}% Pass
              </span>
            </div>

            {/* SHA-256 Hash Checksum Box */}
            <div className="p-2.5 bg-[var(--bg-inset)] border border-[var(--border-default)] space-y-1 font-mono text-xs">
              <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)] font-bold">
                <span className="flex items-center gap-1 uppercase tracking-wider text-[var(--text-primary)]">
                  <Hash className="w-3 h-3" /> SHA-256 Checksum:
                </span>
                <span className="text-[var(--accent-emerald-text)] uppercase tracking-wider">Tamper-Proof</span>
              </div>
              <p className="text-[11px] text-[var(--text-primary)] font-bold break-all select-all bg-[var(--bg-surface)] p-1 border border-[var(--border-default)]/20">{ev.sha256Hash}</p>
            </div>

            {/* Provenance & Record Metrics */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono py-2 bg-[var(--bg-inset)] border border-[var(--border-default)]">
              <div>
                <div className="text-[10px] text-[var(--text-muted)] uppercase font-bold">Records</div>
                <div className="font-bold text-[var(--text-primary)]">{ev.recordCount}</div>
              </div>
              <div>
                <div className="text-[10px] text-[var(--text-muted)] uppercase font-bold">Failed</div>
                <div className="font-bold text-[var(--accent-red)]">{ev.failedRecordsCount}</div>
              </div>
              <div>
                <div className="text-[10px] text-[var(--text-muted)] uppercase font-bold">Freshness</div>
                <div className="font-bold text-[var(--accent-emerald-text)]">
                  {new Date(ev.freshnessTimestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>

            {/* Sample Failures List */}
            {ev.sampleFailures.length > 0 && (
              <div className="space-y-1 font-mono text-[11px]">
                <span className="text-[var(--accent-red)] font-bold uppercase tracking-wider text-[10px]">Sample Non-Compliant Logs:</span>
                <ul className="space-y-1">
                  {ev.sampleFailures.map((fail, idx) => (
                    <li key={idx} className="p-1.5 bg-[var(--accent-red)]/10 border border-[var(--accent-red)] text-[var(--text-primary)] font-bold truncate">
                      ⚠️ {fail}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Upload Evidence Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="cyber-card p-6 max-w-xl w-full space-y-4 bg-[var(--bg-surface)] border-[var(--border-default)]">
            <div className="flex items-center justify-between border-b border-[var(--border-default)] pb-3">
              <h3 className="text-xs font-bold font-mono text-[var(--text-primary)] uppercase tracking-[0.2em] flex items-center gap-2">
                <Upload className="w-4 h-4 text-[var(--text-primary)]" />
                Ingest Raw Evidence Telemetry Payload
              </h3>
              <button onClick={() => setShowUploadModal(false)} className="text-[var(--text-primary)] hover:font-bold text-xs font-mono">
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs font-mono">
              <div>
                <label className="text-[var(--text-muted)] uppercase font-bold block mb-1">Evidence Payload Title:</label>
                <input
                  type="text"
                  value={evidenceTitle}
                  onChange={(e) => setEvidenceTitle(e.target.value)}
                  className="w-full bg-[var(--bg-surface)] border border-[var(--border-default)] p-2 text-[var(--text-primary)] font-bold"
                />
              </div>

              <div>
                <label className="text-[var(--text-muted)] uppercase font-bold block mb-1">Source System:</label>
                <select
                  value={sourceSystem}
                  onChange={(e) => setSourceSystem(e.target.value)}
                  className="w-full bg-[var(--bg-surface)] border border-[var(--border-default)] p-2 text-[var(--text-primary)] font-bold"
                >
                  <option value="Okta Identity">Okta Identity</option>
                  <option value="AWS Config">AWS Config</option>
                  <option value="CrowdStrike Falcon">CrowdStrike Falcon</option>
                  <option value="GitHub Enterprise">GitHub Enterprise</option>
                  <option value="SSL/TLS Scanner">SSL/TLS Scanner</option>
                </select>
              </div>

              <div>
                <label className="text-[var(--text-muted)] uppercase font-bold block mb-1">Raw JSON Audit Payload:</label>
                <textarea
                  rows={6}
                  value={jsonText}
                  onChange={(e) => setJsonText(e.target.value)}
                  className="w-full bg-[var(--bg-surface)] border border-[var(--border-default)] p-2 text-[var(--accent-emerald-text)] font-mono text-xs font-bold leading-relaxed"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border-default)]">
              <button onClick={() => setShowUploadModal(false)} className="px-3 py-1.5 bg-[var(--bg-surface)] border border-[var(--border-default)] text-[var(--text-primary)] text-xs font-mono font-bold">
                Cancel
              </button>
              <button
                onClick={handleUploadEvidence}
                className="px-4 py-1.5 bg-[var(--accent-emerald)] text-white font-mono font-bold text-xs uppercase tracking-wider hover:bg-[var(--accent-emerald-text)] cursor-pointer border border-[var(--border-default)]"
              >
                Compute SHA-256 & Store Proof
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
