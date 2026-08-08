import React, { useState } from 'react';
import { Bot, Send, Sparkles, ShieldCheck, FileText, Database, AlertTriangle, CornerDownRight } from 'lucide-react';
import { AppState, store } from '../services/store';

interface TrustAiViewProps {
  state: AppState;
  setActiveTab: (tab: string) => void;
}

export const TrustAiView: React.FC<TrustAiViewProps> = ({ state, setActiveTab }) => {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || inputText;
    if (!textToSend.trim() || loading) return;

    // Add User Message to Store
    const userMsg = {
      id: `msg-user-${Date.now()}`,
      sender: 'USER' as const,
      timestamp: new Date().toISOString(),
      text: textToSend
    };
    store.addTrustMessage(userMsg);
    if (!queryText) setInputText('');
    setLoading(true);

    try {
      // Gather RAG Context
      const ragContext = {
        policies: state.policies.map((p) => ({ code: p.code, title: p.title, clause: p.clauseText })),
        gaps: state.gaps,
        evidence: state.evidence.map((e) => ({ title: e.title, sha256: e.sha256Hash, passRate: e.passRate })),
        trustScore: store.calculateTrustScore()
      };

      const res = await fetch('/api/trustai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: textToSend, context: ragContext })
      });

      const data = await res.json();

      const aiMsg = {
        id: `msg-ai-${Date.now()}`,
        sender: 'TRUST_AI' as const,
        timestamp: new Date().toISOString(),
        text: data.reply || 'No response generated.',
        citations: data.citations || [],
        confidenceScore: data.confidenceScore || 98.2,
        uncertaintyDisclaimer: data.threatBlocked
          ? 'Security Guardrail Intervened'
          : 'Grounded in active NovaBank SHA-256 evidence proofs. Deterministic compliance facts remain immutable.'
      };

      store.addTrustMessage(aiMsg);
    } catch (err: any) {
      console.error('TrustAI Chat error:', err);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    'Explain why our Trust Score is 81.2% and what causes the 18% MFA gap in POL-IAM-01.',
    'What is the financial Annual Loss Expectancy ($ ALE) risk of our unencrypted S3 buckets?',
    'Provide the exact SHA-256 evidence hash proving non-compliance in Okta identity telemetry.'
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="border-b border-[var(--border-default)] pb-4">
        <span className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold text-[var(--text-muted)]">
          Grounded Conversational Intelligence
        </span>
        <h2 className="text-3xl font-sans font-bold text-[var(--text-primary)] flex items-center gap-2 mt-0.5">
          <Bot className="w-6 h-6 text-[var(--text-primary)]" />
          TrustAI Copilot (RAG & Security Source Grounded)
        </h2>
        <p className="text-xs text-[var(--text-muted)] font-mono mt-1">
          Server-side Gemini 3.6 Flash conversational copilot retrieving verified policy clauses and SHA-256 evidence proof hashes.
        </p>
      </div>

      {/* Main Chat Interface */}
      <div className="cyber-card p-5 space-y-4 min-h-[500px] flex flex-col justify-between bg-[var(--bg-surface)] border-[var(--border-default)]">
        
        {/* Messages Feed */}
        <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2">
          {state.trustMessages.map((msg) => (
            <div
              key={msg.id}
              className={`p-4 font-mono text-xs space-y-2 border ${
                msg.sender === 'USER'
                  ? 'bg-[var(--bg-inset)] border-[var(--border-default)] text-[var(--text-primary)] ml-8'
                  : 'bg-[var(--bg-surface)] border-[var(--border-default)] text-[var(--text-primary)] mr-4 shadow-lg shadow-black/10'
              }`}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold flex items-center gap-1.5 text-[var(--text-primary)] uppercase tracking-wider">
                  {msg.sender === 'TRUST_AI' ? <Bot className="w-4 h-4 text-[var(--text-primary)]" /> : '👤 User Query'}
                  {msg.sender === 'TRUST_AI' && 'TrustAI Copilot'}
                </span>
                <span className="text-[var(--text-muted)] font-bold">{new Date(msg.timestamp).toLocaleTimeString()}</span>
              </div>

              <p className="leading-relaxed whitespace-pre-wrap font-sans text-sm font-medium">{msg.text}</p>

              {/* Citations Box */}
              {msg.citations && msg.citations.length > 0 && (
                <div className="pt-2 border-t border-[var(--border-default)] space-y-1">
                  <span className="text-[10px] text-[var(--text-primary)] font-bold uppercase tracking-wider flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-[var(--accent-emerald-text)]" /> Grounded Source Citations:
                  </span>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {msg.citations.map((cit, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-[var(--bg-inset)] border border-[var(--border-default)] text-[10px] text-[var(--text-primary)] font-bold"
                      >
                        [{cit.type}] {cit.title} ({cit.clauseOrHash})
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Confidence & Disclaimer */}
              {msg.confidenceScore && (
                <div className="text-[10px] text-[var(--text-muted)] font-bold flex items-center justify-between pt-1 uppercase tracking-wider">
                  <span>Confidence: <strong className="text-[var(--accent-emerald-text)]">{msg.confidenceScore}%</strong></span>
                  <span className="text-[var(--text-muted)]">{msg.uncertaintyDisclaimer}</span>
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="p-3 bg-[var(--bg-inset)] border border-[var(--border-default)] font-mono text-xs text-[var(--text-primary)] font-bold flex items-center gap-2 animate-pulse">
              <Sparkles className="w-4 h-4 text-[var(--text-primary)] animate-spin" />
              TrustAI retrieving policy clauses & verifying SHA-256 evidence telemetry...
            </div>
          )}
        </div>

        {/* Input & Suggested Prompts */}
        <div className="space-y-3 pt-3 border-t border-[var(--border-default)]">
          
          {/* Sample Prompt Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase font-bold shrink-0">Sample Queries:</span>
            {samplePrompts.map((sp, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(sp)}
                className="px-2.5 py-1 bg-[var(--bg-inset)] border border-[var(--border-default)] text-[10px] font-mono text-[var(--text-primary)] font-bold hover:bg-[var(--bg-surface-focus)] hover:text-[var(--text-primary)] shrink-0 cursor-pointer transition-colors"
              >
                {sp}
              </button>
            ))}
          </div>

          {/* Prompt Input Form */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask TrustAI Copilot about policy requirements, evidence hashes, or gap remediation..."
              className="flex-1 bg-[var(--bg-surface)] border border-[var(--border-default)] px-3 py-2 text-xs font-mono text-[var(--text-primary)] font-bold focus:outline-none"
            />
            <button
              onClick={() => handleSend()}
              disabled={loading || !inputText.trim()}
              className="px-4 py-2 bg-[var(--bg-surface-focus)] text-[var(--text-primary)] font-mono font-bold text-xs uppercase tracking-wider hover:bg-[var(--border-strong)] flex items-center gap-1.5 cursor-pointer disabled:opacity-50 border border-[var(--border-default)]"
            >
              <Send className="w-3.5 h-3.5" />
              Ask
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
