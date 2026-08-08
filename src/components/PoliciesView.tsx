import React, { useState } from 'react';
import {
  FileText,
  Upload,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Plus,
  ChevronDown,
  ChevronUp,
  Shield,
  Layers,
  Code
} from 'lucide-react';
import { AppState, store } from '../services/store';
import { PolicyItem, FrameworkType } from '../types';

interface PoliciesViewProps {
  state: AppState;
}

export const PoliciesView: React.FC<PoliciesViewProps> = ({ state }) => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [policyCode, setPolicyCode] = useState('POL-SEC-06');
  const [policyTitle, setPolicyTitle] = useState('Incident Response & Threat Logging Policy');
  const [clauseText, setClauseText] = useState('Section 3.1: All production security incidents, authentication anomalies, and API authorization failures must be logged in real-time to central SIEM with immutable audit trail retention of at least 365 days.');
  const [selectedFrameworks, setSelectedFrameworks] = useState<FrameworkType[]>(['SOC 2', 'NIST CSF 2.0']);
  const [loadingAi, setLoadingAi] = useState(false);
  const [extractedReqs, setExtractedRequirements] = useState<any[]>([]);
  const [expandedPolicyId, setExpandedPolicyId] = useState<string | null>('pol-001');

  const handleExtractWithAi = async () => {
    if (!clauseText) return;
    setLoadingAi(true);
    try {
      const res = await fetch('/api/policy/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ policyText: clauseText, policyCode, policyTitle })
      });
      const data = await res.json();
      if (data.extractedRequirements) {
        setExtractedRequirements(data.extractedRequirements);
      }
    } catch (err) {
      console.error('Failed to extract policy:', err);
    } finally {
      setLoadingAi(false);
    }
  };

  const handleSavePolicy = () => {
    const newPol: PolicyItem = {
      id: `pol-${Date.now()}`,
      code: policyCode,
      title: policyTitle,
      frameworks: selectedFrameworks,
      version: '1.0.0',
      status: 'ACTIVE',
      owner: 'NovaBank Security Compliance',
      clauseText,
      lastUpdated: new Date().toISOString(),
      requirements: extractedReqs.map((r, idx) => ({
        id: `req-ext-${idx}-${Date.now()}`,
        code: r.code || `${policyCode}-REQ-0${idx + 1}`,
        description: r.description,
        weight: r.weight || 4,
        critical: r.critical !== undefined ? r.critical : true,
        controlMappingIds: []
      }))
    };

    store.addPolicy(newPol);
    setShowUploadModal(false);
    setExtractedRequirements([]);
    setClauseText('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[var(--border-default)] pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold text-[var(--text-muted)]">
            Regulatory Framework Mandates
          </span>
          <h2 className="text-3xl font-sans font-bold text-[var(--text-primary)] flex items-center gap-2 mt-0.5">
            <FileText className="w-6 h-6 text-[var(--text-primary)]" />
            Enterprise Policy & Requirements Engine
          </h2>
          <p className="text-xs text-[var(--text-muted)] font-mono mt-1">
            Active organizational security policies mapped to compliance frameworks (SOC 2, ISO 27001, NIST CSF, PCI-DSS, HIPAA).
          </p>
        </div>

        <button
          onClick={() => setShowUploadModal(true)}
          className="px-4 py-2 bg-[var(--bg-surface-focus)] text-[var(--text-primary)] font-mono font-bold text-xs tracking-widest uppercase hover:bg-[var(--border-strong)] flex items-center gap-2 transition-all cursor-pointer border border-[var(--border-default)]"
        >
          <Plus className="w-4 h-4" />
          Ingest & Extract Policy
        </button>
      </div>

      {/* Policies Accordion List */}
      <div className="space-y-4">
        {state.policies.map((policy) => {
          const isExpanded = expandedPolicyId === policy.id;
          return (
            <div key={policy.id} className="cyber-card p-5 space-y-3 bg-[var(--bg-surface)] border-[var(--border-default)]">
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setExpandedPolicyId(isExpanded ? null : policy.id)}
              >
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 bg-[var(--bg-surface-focus)] text-[var(--text-primary)] font-mono text-xs font-bold border border-[var(--border-default)]">
                    {policy.code}
                  </span>
                  <div>
                    <h3 className="text-base font-sans font-bold text-[var(--text-primary)]">{policy.title}</h3>
                    <p className="text-[11px] text-[var(--text-muted)] font-mono uppercase tracking-wider">
                      Owner: {policy.owner} • v{policy.version}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex flex-wrap gap-1">
                    {policy.frameworks.map((fw) => (
                      <span key={fw} className="text-[10px] font-mono px-2 py-0.5 bg-[var(--bg-inset)] border border-[var(--border-default)] text-[var(--text-primary)] font-bold">
                        {fw}
                      </span>
                    ))}
                  </div>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-[var(--text-primary)]" /> : <ChevronDown className="w-4 h-4 text-[var(--text-primary)]" />}
                </div>
              </div>

              {/* Expanded Policy Clauses & Requirements */}
              {isExpanded && (
                <div className="pt-3 border-t border-[var(--border-default)] space-y-4 text-xs font-mono">
                  <div className="p-3 bg-[var(--bg-inset)] border border-[var(--border-default)] space-y-1">
                    <span className="text-[var(--text-muted)] uppercase font-bold text-[10px] tracking-wider">Mandatory Policy Clause:</span>
                    <p className="text-[var(--text-primary)] leading-relaxed font-sans text-sm font-medium">"{policy.clauseText}"</p>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[var(--text-primary)] uppercase font-bold text-[10px] tracking-wider flex items-center gap-1.5">
                      <Code className="w-3.5 h-3.5 text-[var(--text-primary)]" />
                      Extracted Measurable Requirements ({policy.requirements.length}):
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {policy.requirements.map((req) => (
                        <div key={req.id} className="p-3 bg-[var(--bg-surface)] border border-[var(--border-default)] space-y-1">
                          <div className="flex items-center justify-between text-[var(--text-primary)] font-bold">
                            <span>{req.code}</span>
                            <span className="text-[10px] text-[var(--text-muted)]">Weight: {req.weight}/5</span>
                          </div>
                          <p className="text-[var(--text-primary)] text-[11px] leading-relaxed">{req.description}</p>
                          {req.critical && (
                            <span className="inline-block text-[9px] px-1.5 py-0.5 bg-[var(--accent-red)] text-white font-bold uppercase tracking-wider">
                              CRITICAL REQUIREMENT
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Upload & AI Requirements Extraction Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="cyber-card p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-4 bg-[var(--bg-surface)] border-[var(--border-default)]">
            <div className="flex items-center justify-between border-b border-[var(--border-default)] pb-3">
              <h3 className="text-xs font-bold font-mono text-[var(--text-primary)] uppercase tracking-[0.2em] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[var(--text-primary)]" />
                Ingest Policy & Extract Requirements
              </h3>
              <button
                onClick={() => setShowUploadModal(false)}
                className="text-[var(--text-primary)] hover:font-bold text-xs font-mono"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs font-mono">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[var(--text-muted)] uppercase tracking-wider block mb-1 font-bold">Policy Code:</label>
                  <input
                    type="text"
                    value={policyCode}
                    onChange={(e) => setPolicyCode(e.target.value)}
                    className="w-full bg-[var(--bg-surface)] border border-[var(--border-default)] p-2 text-[var(--text-primary)] font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="text-[var(--text-muted)] uppercase tracking-wider block mb-1 font-bold">Policy Title:</label>
                  <input
                    type="text"
                    value={policyTitle}
                    onChange={(e) => setPolicyTitle(e.target.value)}
                    className="w-full bg-[var(--bg-surface)] border border-[var(--border-default)] p-2 text-[var(--text-primary)] font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="text-[var(--text-muted)] uppercase tracking-wider block mb-1 font-bold">Policy Clause Document Text:</label>
                <textarea
                  rows={4}
                  value={clauseText}
                  onChange={(e) => setClauseText(e.target.value)}
                  className="w-full bg-[var(--bg-surface)] border border-[var(--border-default)] p-2 text-[var(--text-primary)] font-mono leading-relaxed"
                  placeholder="Paste policy document clause..."
                />
              </div>

              {/* Run AI Extraction Button */}
              <button
                onClick={handleExtractWithAi}
                disabled={loadingAi}
                className="w-full py-2 bg-[var(--bg-surface-focus)] text-[var(--text-primary)] border border-[var(--border-default)] font-bold uppercase tracking-wider hover:bg-[var(--border-strong)] flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[var(--text-primary)] animate-pulse" />
                <span>{loadingAi ? 'AI Extracting Requirements...' : 'Run Gemini Requirement Extraction'}</span>
              </button>

              {/* Extracted Requirements Preview */}
              {extractedReqs.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-[var(--border-default)]">
                  <span className="text-[var(--accent-emerald-text)] font-bold uppercase tracking-wider text-[11px]">
                    ✅ AI Extracted {extractedReqs.length} Measurable Requirements:
                  </span>
                  <div className="space-y-2">
                    {extractedReqs.map((req, i) => (
                      <div key={i} className="p-2.5 bg-[var(--bg-surface)] border border-[var(--accent-emerald)] text-[11px]">
                        <div className="text-[var(--text-primary)] font-bold">{req.code}</div>
                        <div className="text-[var(--text-primary)] mt-0.5">{req.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--border-default)]">
              <button
                onClick={() => setShowUploadModal(false)}
                className="px-3 py-1.5 bg-[var(--bg-surface)] border border-[var(--border-default)] text-[var(--text-primary)] text-xs font-mono font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePolicy}
                className="px-4 py-1.5 bg-[var(--bg-surface-focus)] text-[var(--text-primary)] border border-[var(--border-default)] font-mono font-bold text-xs uppercase tracking-wider hover:bg-[var(--border-strong)] cursor-pointer"
              >
                Save & Approve Policy
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
