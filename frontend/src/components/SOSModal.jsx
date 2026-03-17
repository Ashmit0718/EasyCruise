import { Shield, Phone, MapPin } from 'lucide-react';

const checks = [
  { text: 'Priya (daughter) notified immediately', done: true },
  { text: 'Helpline 112 alerted', done: true },
  { text: 'Your location has been shared', done: true },
];

export default function SOSModal({ onDismiss }) {
  return (
    <div className="sos-overlay">
      <div className="sos-modal">
        <div style={{
          width: 72, height: 72, borderRadius: '50%',
          background: '#FEF2F2', display: 'flex', alignItems: 'center',
          justifyContent: 'center', margin: '0 auto 20px',
        }}>
          <Shield size={36} color="var(--color-danger)" strokeWidth={2} />
        </div>
        <h2 style={{
          fontFamily: 'var(--font-serif)', fontSize: 28,
          color: 'var(--color-danger)', marginBottom: 6,
        }}>
          Emergency Alert Sent
        </h2>
        <p style={{ color: 'var(--color-muted)', fontSize: 14, marginBottom: 28 }}>
          Help is on the way. Stay calm.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28, textAlign: 'left' }}>
          {checks.map((c, i) => (
            <div key={i} style={{
              display: 'flex', gap: 12, alignItems: 'center',
              padding: '12px 14px',
              background: 'var(--color-sage-light)',
              borderRadius: 10,
            }}>
              <div style={{
                width: 22, height: 22, borderRadius: '50%',
                background: 'var(--color-sage)', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <span style={{ color: '#fff', fontSize: 12, fontWeight: 700 }}>✓</span>
              </div>
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-ink)' }}>{c.text}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 16 }}>
          <a href="tel:112" style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '10px 18px', background: 'var(--color-danger)',
            color: '#fff', borderRadius: 8, fontWeight: 700, fontSize: 14,
            textDecoration: 'none',
          }}>
            <Phone size={16} /> Call 112
          </a>
        </div>

        <button
          onClick={onDismiss}
          style={{
            width: '100%', padding: '13px', border: '1.5px solid var(--color-border)',
            borderRadius: 8, background: 'transparent', fontSize: 15,
            fontWeight: 600, cursor: 'pointer', color: 'var(--color-ink)',
          }}
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
