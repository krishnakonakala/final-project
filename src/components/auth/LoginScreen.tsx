import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, Mail, AlertCircle } from 'lucide-react';
import { TrustCore3D } from '../TrustCore3D';

interface LoginScreenProps {
  onSuccess: (email: string) => void;
}

// Demo credential gate — this is a UI-layer authentication demonstration only.
// It does not represent a real backend session/token system.
const DEMO_EMAIL = 'admin';
const DEMO_PASSWORD = 'vit26';

export const LoginScreen: React.FC<LoginScreenProps> = ({ onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Enter your email and password to continue.');
      return;
    }

    setSubmitting(true);
    // Simulated auth check — frontend-only demo gate, not real authorization.
    window.setTimeout(() => {
      setSubmitting(false);
      if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
        onSuccess(email);
      } else {
        setError('Invalid credentials. Use the demo credentials shown below.');
      }
    }, 550);
  };

  return (
    <div className="min-h-screen w-full flex items-stretch bg-graphite relative overflow-hidden">
      {/* Left: 3D trust core panel */}
      <div className="hidden lg:flex flex-1 relative items-center justify-center border-r" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(63,216,224,0.08), transparent 70%)'
        }} />
        <div className="w-[520px] h-[520px]">
          <TrustCore3D score={94} variant="hero" />
        </div>
        <div className="absolute bottom-14 left-14 right-14">
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--accent-cyan-text)] mb-2">
            Continuous Trust Engine
          </div>
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] max-w-md leading-snug">
            Policy, evidence, and risk — reconciled in real time.
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-3 max-w-sm">
            Deterministic compliance calculations, cryptographically hashed evidence,
            and an AI copilot that cannot override the facts.
          </p>
        </div>
      </div>

      {/* Right: login form */}
      <div className="flex-1 flex items-center justify-center p-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-sm"
        >
          <div className="flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{
              background: 'linear-gradient(135deg, rgba(63,216,224,0.18), rgba(92,124,250,0.12))',
              border: '1px solid rgba(63,216,224,0.25)'
            }}>
              <ShieldCheck size={18} className="text-[var(--accent-cyan-text)]" />
            </div>
            <div>
              <div className="text-sm font-bold text-[var(--text-primary)] leading-tight">AI Continuous Trust</div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--text-dim)]">Policy Editor Access</div>
            </div>
          </div>

          <h1 className="text-xl font-semibold text-[var(--text-primary)] mb-1">Sign in</h1>
          <p className="text-sm text-[var(--text-muted)] mb-6">Authenticate to access the Trust Operations Center.</p>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="auth-field-in">
              <label htmlFor="email" className="block text-[11px] font-mono uppercase tracking-[0.15em] text-[var(--text-dim)] mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-dim)]" />
                <input
                  id="email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@novabank.io"
                  className="w-full bg-[var(--bg-surface)] border rounded-lg py-2.5 pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-dim)] focus:outline-none focus:ring-1 transition"
                  style={{ borderColor: 'var(--border-default)' }}
                />
              </div>
            </div>

            <div className="auth-field-in" style={{ animationDelay: '60ms' }}>
              <label htmlFor="password" className="block text-[11px] font-mono uppercase tracking-[0.15em] text-[var(--text-dim)] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-dim)]" />
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[var(--bg-surface)] border rounded-lg py-2.5 pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-dim)] focus:outline-none focus:ring-1 transition"
                  style={{ borderColor: 'var(--border-default)' }}
                />
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className="flex items-start gap-2 text-xs text-[var(--accent-red-text)] bg-[var(--accent-red-dim)] border rounded-lg p-3"
                style={{ borderColor: 'rgba(240,87,91,0.25)' }}
              >
                <AlertCircle size={14} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-lg text-sm font-semibold transition disabled:opacity-60"
              style={{
                background: 'linear-gradient(135deg, #3FD8E0, #5C7CFA)',
                color: '#06070A'
              }}
            >
              {submitting ? 'Verifying…' : 'Continue'}
            </button>
          </form>

          <div className="mt-6 text-[11px] font-mono text-[var(--text-dim)] border rounded-lg p-3" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="uppercase tracking-[0.15em] text-[var(--text-dim)] mb-1">Demo credentials</div>
            <div>admin@novabank.io / TrustOps#2026</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginScreen;
