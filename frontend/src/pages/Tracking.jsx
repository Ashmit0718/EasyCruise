import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import MapSimulator from '../components/MapSimulator';
import SOSModal from '../components/SOSModal';
import { Phone } from 'lucide-react';

const STATUSES = [
  { color: '#D97706', text: 'Driver is 2 mins away', duration: 4000 },
  { color: '#C4510A', text: 'Driver has arrived — please come down', duration: 4000 },
  { color: '#3D7A6F', text: 'Trip in progress', duration: 6000 },
  { color: '#1D4ED8', text: 'Almost there — 1 min away', duration: 4000 },
];

const STEPS = ['Booked', 'Picked Up', 'En Route', 'Arrived'];

export default function Tracking() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const driver = state?.driver || {
    name: 'Suresh Kumar', initials: 'SK',
    plate: 'MH 12 AB 1234', avatarColor: '#3D7A6F',
    phone: '9823400001',
  };

  const [statusIdx, setStatusIdx] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [sosOpen, setSosOpen] = useState(false);
  const [progressStep, setProgressStep] = useState(0);
  const [countdown, setCountdown] = useState(18);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(e => {
        const next = e + 1;
        setCountdown(Math.max(0, 18 - next));
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Update status index based on elapsed time
    let cumulative = 0;
    let idx = 0;
    for (let i = 0; i < STATUSES.length; i++) {
      if (elapsed * 1000 < cumulative + STATUSES[i].duration) { idx = i; break; }
      cumulative += STATUSES[i].duration;
      idx = i;
    }
    setStatusIdx(idx);
    setProgressStep(idx + 1);

    if (elapsed >= 18) {
      setTimeout(() => navigate('/summary'), 500);
    }
  }, [elapsed, navigate]);

  const status = STATUSES[statusIdx];
  const mins = Math.floor(Math.max(0, countdown) / 60);
  const secs = Math.max(0, countdown) % 60;

  return (
    <div className="app-shell" style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      {/* Map */}
      <MapSimulator compact={false} />

      {/* Overlay info on map */}
      <div style={{
        position: 'absolute', top: 16, left: 16, right: 16,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{
          background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(8px)',
          borderRadius: 10, padding: '8px 14px', color: '#fff', fontSize: 13, fontWeight: 600,
        }}>
          Koregaon Park → Ruby Hall Clinic
        </div>
      </div>

      {/* Bottom panel */}
      <div style={{
        flex: 1, background: 'var(--color-cream)',
        borderRadius: '24px 24px 0 0', padding: '20px 20px 0',
        display: 'flex', flexDirection: 'column', gap: 0,
        marginTop: -24, zIndex: 10,
        overflowY: 'auto',
      }}>
        {/* Driver row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18, paddingBottom: 18, borderBottom: '1px solid var(--color-border)' }}>
          <div style={{
            width: 50, height: 50, borderRadius: '50%',
            background: driver.avatarColor,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 700, fontSize: 18, flexShrink: 0,
          }}>
            {driver.initials}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 19, fontWeight: 700 }}>{driver.name}</div>
            <div style={{ fontSize: 13, color: 'var(--color-muted)' }}>{driver.plate}</div>
          </div>
          <a
            href={`tel:${driver.phone}`}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 14px', border: '1.5px solid var(--color-sage)',
              borderRadius: 8, color: 'var(--color-sage)', fontWeight: 700,
              fontSize: 13, textDecoration: 'none', background: 'transparent',
            }}
          >
            <Phone size={15} /> Call
          </a>
        </div>

        {/* Status */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '12px 14px', borderRadius: 10,
          background: status.color + '14', marginBottom: 16,
        }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: status.color, flexShrink: 0 }} />
          <div style={{ fontSize: 15, fontWeight: 700, color: status.color }}>{status.text}</div>
        </div>

        {/* ETA */}
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 36, color: 'var(--color-ink)', lineHeight: 1 }}>
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-muted)', fontWeight: 600, marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Estimated time remaining
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 16 }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                {i > 0 && (
                  <div style={{ flex: 1, height: 3, background: i <= progressStep ? 'var(--color-clay)' : 'var(--color-border)', transition: 'background 0.4s' }} />
                )}
                <div style={{
                  width: 20, height: 20, borderRadius: '50%',
                  background: i < progressStep ? 'var(--color-clay)' : 'var(--color-border)',
                  border: i === progressStep ? '2px solid var(--color-clay)' : 'none',
                  transition: 'background 0.4s',
                  flexShrink: 0,
                }} />
                {i < STEPS.length - 1 && (
                  <div style={{ flex: 1, height: 3, background: i < progressStep - 1 ? 'var(--color-clay)' : 'var(--color-border)', transition: 'background 0.4s' }} />
                )}
              </div>
              <div style={{ fontSize: 10, fontWeight: 600, color: i < progressStep ? 'var(--color-clay)' : 'var(--color-muted)', marginTop: 4, textAlign: 'center' }}>
                {s}
              </div>
            </div>
          ))}
        </div>

        <div style={{ flex: 1 }} />
      </div>

      {/* SOS Button */}
      <button className="sos-btn" onClick={() => setSosOpen(true)}>
        🆘 SOS — Emergency Help
      </button>

      {sosOpen && <SOSModal onDismiss={() => setSosOpen(false)} />}
    </div>
  );
}
