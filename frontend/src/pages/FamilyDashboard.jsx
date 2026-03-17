import { useNavigate } from 'react-router-dom';
import MapSimulator from '../components/MapSimulator';
import { ArrowLeft, Phone } from 'lucide-react';

const timeline = [
  { time: '3:30 PM', label: 'Ride booked', done: true },
  { time: '3:45 PM', label: 'Driver arrived', done: true },
  { time: 'Now', label: 'En route', active: true },
  { time: '4:03 PM', label: 'Estimated arrival', done: false },
];

export default function FamilyDashboard() {
  const navigate = useNavigate();

  return (
    <div className="app-shell" style={{ minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 12,
        borderBottom: '1px solid var(--color-border)',
      }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
          <ArrowLeft size={22} color="var(--color-ink)" />
        </button>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20 }}>Family Tracking</div>
      </div>

      <div style={{ padding: '22px 20px 0' }}>
        {/* Hero heading */}
        <div style={{ marginBottom: 20 }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 30, color: 'var(--color-ink)', marginBottom: 4 }}>
            Tracking Mom's ride
          </h1>
          <p style={{ fontStyle: 'italic', color: 'var(--color-muted)', fontSize: 15 }}>
            She's safe and on the way.
          </p>
        </div>

        {/* Map */}
        <div style={{ borderRadius: 14, overflow: 'hidden', marginBottom: 16 }}>
          <MapSimulator compact={true} />
        </div>

        {/* Safety Status */}
        <div style={{
          background: 'var(--color-sage-light)', border: '1px solid #B6DAD5',
          borderRadius: 12, padding: '14px 18px', marginBottom: 18,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ fontSize: 28 }}>✅</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--color-sage)' }}>She's safe — Trip in progress</div>
            <div style={{ fontSize: 13, color: 'var(--color-sage)', opacity: 0.8, marginTop: 2 }}>Last updated: just now</div>
          </div>
        </div>

        {/* Journey Timeline */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: 14 }}>
            Journey Timeline
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {timeline.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: i < timeline.length - 1 ? 0 : 0 }}>
                {/* Dot and line */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, width: 20 }}>
                  <div style={{
                    width: 16, height: 16, borderRadius: '50%', flexShrink: 0,
                    background: item.done ? 'var(--color-sage)' : item.active ? 'var(--color-clay)' : 'var(--color-border)',
                    border: item.active ? '3px solid var(--color-clay-light)' : 'none',
                    boxSizing: 'border-box',
                  }} />
                  {i < timeline.length - 1 && (
                    <div style={{ width: 2, height: 30, background: item.done ? 'var(--color-sage)' : 'var(--color-border)', margin: '2px 0' }} />
                  )}
                </div>
                <div style={{ paddingBottom: 4 }}>
                  <div style={{ fontSize: 14, fontWeight: item.active ? 700 : 600, color: item.active ? 'var(--color-clay)' : item.done ? 'var(--color-ink)' : 'var(--color-muted)' }}>
                    {item.label}{item.active ? ' 🔵' : ''}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--color-muted)', marginTop: 1 }}>{item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
          <a href="tel:9823400001" style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            padding: '12px', border: '1.5px solid var(--color-sage)',
            borderRadius: 8, color: 'var(--color-sage)', fontWeight: 700,
            fontSize: 14, textDecoration: 'none', background: 'transparent',
          }}>
            <Phone size={16} /> Call Driver
          </a>
          <a href="tel:9876543210" style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            padding: '12px', border: '1.5px solid var(--color-clay)',
            borderRadius: 8, color: 'var(--color-clay)', fontWeight: 700,
            fontSize: 14, textDecoration: 'none', background: 'transparent',
          }}>
            <Phone size={16} /> Call Mom
          </a>
        </div>

        {/* Ride details card */}
        <div className="card" style={{ padding: '16px 18px', marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: 12 }}>Ride Details</div>
          {[
            ['Driver', 'Suresh Kumar'],
            ['Vehicle', 'Maruti Swift · MH 12 AB 1234'],
            ['Route', 'Koregaon Park → Ruby Hall Clinic'],
            ['Est. Fare', '₹177 (UPI)'],
          ].map(([label, val]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 8 }}>
              <span style={{ color: 'var(--color-muted)', fontWeight: 500 }}>{label}</span>
              <span style={{ fontWeight: 600, textAlign: 'right', maxWidth: '55%' }}>{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
