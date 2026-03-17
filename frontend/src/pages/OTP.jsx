import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function OTP() {
  const navigate = useNavigate();
  const [digits, setDigits] = useState(['', '', '', '']);
  const [countdown, setCountdown] = useState(28);
  const [canResend, setCanResend] = useState(false);
  const refs = [useRef(), useRef(), useRef(), useRef()];

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleDigit = (i, val) => {
    const v = val.replace(/\D/, '').slice(-1);
    const next = [...digits];
    next[i] = v;
    setDigits(next);
    if (v && i < 3) refs[i + 1].current?.focus();
  };

  const handleKey = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      refs[i - 1].current?.focus();
    }
    if (e.key === 'Enter') handleVerify();
  };

  const handleVerify = () => {
    if (digits.every(d => d)) navigate('/home');
  };

  const handleResend = () => {
    setCountdown(28);
    setCanResend(false);
    setDigits(['', '', '', '']);
    refs[0].current?.focus();
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'var(--font-sans)' }}>
      {/* Left Panel */}
      <div style={{
        flex: 1, background: 'var(--color-stone)',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '60px 56px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div
          onClick={() => navigate('/')}
          style={{ fontFamily: 'var(--font-serif)', fontSize: 22, marginBottom: 64, cursor: 'pointer' }}
        >
          EasyCruise
        </div>
        <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(28px, 3vw, 42px)', lineHeight: 1.25, color: 'var(--color-ink)', maxWidth: 360 }}>
          "Almost there. One last step."
        </div>
        <div style={{
          position: 'absolute', right: -20, bottom: -20,
          fontFamily: 'var(--font-serif)', fontSize: 200, lineHeight: 1,
          color: 'var(--color-clay)', opacity: 0.06, userSelect: 'none',
        }}>
          EC
        </div>
      </div>

      {/* Right Panel */}
      <div style={{
        width: 520, background: 'var(--color-cream)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '40px 48px',
      }}>
        <div style={{ width: '100%', maxWidth: 360 }}>
          <button
            onClick={() => navigate('/login')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-muted)', fontSize: 14, marginBottom: 32, display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600 }}
          >
            ← Back
          </button>

          <h1 style={{ fontSize: 28, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 8, lineHeight: 1.2 }}>
            Enter the 4-digit code
          </h1>
          <p style={{ color: 'var(--color-muted)', fontSize: 15, marginBottom: 36 }}>
            Sent to <strong>+91 98765 43210</strong>
          </p>

          {/* OTP Boxes */}
          <div style={{ display: 'flex', gap: 14, marginBottom: 28 }}>
            {digits.map((d, i) => (
              <input
                key={i}
                ref={refs[i]}
                type="tel"
                inputMode="numeric"
                maxLength={1}
                value={d}
                onChange={e => handleDigit(i, e.target.value)}
                onKeyDown={e => handleKey(i, e)}
                style={{
                  width: 72, height: 80, textAlign: 'center',
                  fontSize: 32, fontWeight: 700,
                  border: d ? '2.5px solid var(--color-clay)' : '2px solid var(--color-border)',
                  borderRadius: 12, background: d ? 'var(--color-clay-light)' : 'var(--color-cream)',
                  color: 'var(--color-clay)',
                  fontFamily: 'var(--font-serif)',
                  outline: 'none',
                  transition: 'border-color 0.15s, background 0.15s',
                }}
              />
            ))}
          </div>

          {/* Countdown */}
          <div style={{ marginBottom: 28, fontSize: 14, color: 'var(--color-muted)' }}>
            {canResend ? (
              <button
                onClick={handleResend}
                style={{ background: 'none', border: 'none', color: 'var(--color-clay)', fontWeight: 700, cursor: 'pointer', fontSize: 14 }}
              >
                Resend OTP
              </button>
            ) : (
              <span>Resend in <strong style={{ color: 'var(--color-ink)' }}>{countdown}s</strong></span>
            )}
          </div>

          <button
            className="btn btn-clay btn-full btn-lg"
            onClick={handleVerify}
            disabled={!digits.every(d => d)}
            style={{ fontSize: 17, opacity: digits.every(d => d) ? 1 : 0.5 }}
          >
            Verify →
          </button>

          <div style={{ marginTop: 16 }}>
            <button
              onClick={() => navigate('/home')}
              style={{ background: 'none', border: 'none', color: 'var(--color-muted)', fontSize: 13, cursor: 'pointer', width: '100%', textAlign: 'center' }}
            >
              Demo: enter any 4 digits or click verify →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
