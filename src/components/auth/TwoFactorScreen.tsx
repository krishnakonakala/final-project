import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, KeyRound, AlertCircle } from 'lucide-react';

interface TwoFactorScreenProps {
  email: string;
  onVerified: () => void;
  onBack: () => void;
}

const DEMO_CODE = '482913';

export const TwoFactorScreen: React.FC<TwoFactorScreenProps> = ({ email, onVerified, onBack }) => {
  const [digits, setDigits] = useState<string[]>(new Array(6).fill(''));
  const [error, setError] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  const handleChange = (idx: number, value: string) => {
    const v = value.replace(/[^0-9]/g, '').slice(-1);
    const next = [...digits];
    next[idx] = v;
    setDigits(next);
    setError(null);
    if (v && idx < 5) inputsRef.current[idx + 1]?.focus();
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length !== 6) {
      setError('Enter all 6 digits of your verification code.');
      return;
    }
    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      if (code === DEMO_CODE) {
        onVerified();
      } else {
        setError('Incorrect code. Check the demo code below and try again.');
      }
    }, 500);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-graphite p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-sm glass-panel rounded-2xl p-8"
      >
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 core-pulse" style={{
            background: 'linear-gradient(135deg, rgba(63,216,224,0.16), rgba(92,124,250,0.1))',
            border: '1px solid rgba(63,216,224,0.3)'
          }}>
            <ShieldCheck size={22} className="text-[var(--accent-cyan-text)]" />
          </div>
          <h1 className="text-lg font-semibold text-[var(--text-primary)]">Two-factor verification</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1.5">
            Enter the 6-digit code sent to <span className="text-[var(--text-primary)] font-medium">{email}</span>
          </p>
        </div>

        <form onSubmit={handleVerify} className="space-y-5">
          <div className="flex justify-center gap-2" role="group" aria-label="Verification code">
            {digits.map((d, idx) => (
              <input
                key={idx}
                ref={(el) => { inputsRef.current[idx] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={d}
                aria-label={`Digit ${idx + 1}`}
                onChange={(e) => handleChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="w-11 h-13 sm:w-12 sm:h-14 text-center text-lg font-mono font-bold rounded-lg bg-[var(--bg-surface)] border text-[var(--text-primary)] focus:outline-none focus:ring-1"
                style={{ borderColor: d ? 'var(--accent-cyan)' : 'var(--border-default)' }}
              />
            ))}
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
            disabled={verifying}
            className="w-full py-2.5 rounded-lg text-sm font-semibold transition disabled:opacity-60"
            style={{ background: 'linear-gradient(135deg, #3FD8E0, #5C7CFA)', color: '#06070A' }}
          >
            {verifying ? 'Verifying…' : 'Verify code'}
          </button>

          <button
            type="button"
            onClick={onBack}
            className="w-full text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition"
          >
            ← Back to sign in
          </button>
        </form>

        <div className="mt-6 flex items-center gap-2 text-[11px] font-mono text-[var(--text-dim)] border rounded-lg p-3" style={{ borderColor: 'var(--border-subtle)' }}>
          <KeyRound size={12} />
          <span>Demo code: <strong className="text-[var(--text-muted)]">482913</strong></span>
        </div>
      </motion.div>
    </div>
  );
};

export default TwoFactorScreen;
