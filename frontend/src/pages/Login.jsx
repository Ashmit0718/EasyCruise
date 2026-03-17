import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');

  const handleSend = () => {
    if (phone.length >= 10) navigate('/otp');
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
          style={{ fontFamily: 'var(--font-serif)', fontSize: 22, marginBottom: 64, cursor: 'pointer', color: 'var(--color-ink)' }}
        >
          EasyCruise
        </div>

        <div style={{
          fontFamily: 'var(--font-serif)', fontStyle: 'italic',
          fontSize: 'clamp(32px, 3.5vw, 48px)', lineHeight: 1.2,
          color: 'var(--color-ink)', maxWidth: 380, marginBottom: 32,
        }}>
          "Your journey begins here."
        </div>

        <p style={{ fontSize: 16, color: 'var(--color-muted)', lineHeight: 1.7, maxWidth: 340 }}>
          Sign in securely with your mobile number. No passwords to remember.
        </p>

        {/* Decorative element */}
        <div style={{
          position: 'absolute', bottom: 60, left: 56,
          display: 'flex', flexDirection: 'column', gap: 12,
        }}>
          {['🧓 Senior-friendly interface', '🔒 Secure OTP login', '👨‍👩‍👧 Family notifications'].map(item => (
            <div key={item} style={{ fontSize: 14, color: 'var(--color-muted)', fontWeight: 500 }}>{item}</div>
          ))}
        </div>

        {/* Large background text */}
        <div style={{
          position: 'absolute', right: -20, bottom: -20,
          fontFamily: 'var(--font-serif)', fontSize: 200, lineHeight: 1,
          color: 'var(--color-clay)', opacity: 0.06,
          userSelect: 'none',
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
          <div style={{
            fontSize: 11, fontWeight: 700, color: 'var(--color-clay)',
            textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 10,
          }}>
            Welcome back
          </div>
          <h1 style={{ fontSize: 30, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 32, lineHeight: 1.2 }}>
            Sign in to EasyCruise
          </h1>

          <label style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-ink)', display: 'block', marginBottom: 8 }}>
            Mobile Number
          </label>
          <div style={{ display: 'flex', gap: 0, marginBottom: 24 }}>
            <div style={{
              height: 56, width: 60, background: 'var(--color-stone)',
              border: '1.5px solid var(--color-border)', borderRadius: '10px 0 0 10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 15, fontWeight: 700, color: 'var(--color-ink)',
              borderRight: 'none', flexShrink: 0,
            }}>
              +91
            </div>
            <input
              type="tel"
              className="input-field"
              value={phone}
              onChange={e => setPhone(e.target.value.replace(/\D/, '').slice(0, 10))}
              placeholder="98765 43210"
              style={{
                borderRadius: '0 10px 10px 0', fontSize: 18, fontWeight: 500,
                letterSpacing: '0.05em',
              }}
            />
          </div>

          <button
            className="btn btn-clay btn-full btn-lg"
            onClick={handleSend}
            disabled={phone.length < 10}
            style={{ marginBottom: 20, opacity: phone.length >= 10 ? 1 : 0.5, fontSize: 17 }}
          >
            Send OTP →
          </button>

          <button
            onClick={() => navigate('/otp')}
            style={{ background: 'none', border: 'none', color: 'var(--color-muted)', fontSize: 14, cursor: 'pointer', width: '100%', textAlign: 'center' }}
          >
            Demo: skip login →
          </button>

          <div style={{
            marginTop: 40, padding: '14px 16px',
            background: 'var(--color-stone)', borderRadius: 10,
            fontSize: 13, color: 'var(--color-muted)', lineHeight: 1.6,
          }}>
            Use demo number: <strong style={{ color: 'var(--color-ink)' }}>9876543210</strong>
            <br />Your data remains private and secure.
          </div>
        </div>
      </div>
    </div>
  );
}
