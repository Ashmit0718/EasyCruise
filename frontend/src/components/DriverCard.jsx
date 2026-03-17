import { Star, Clock, ChevronRight } from 'lucide-react';

export default function DriverCard({ driver, onSelect }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(driver.rating));

  return (
    <div className="card" style={{
      padding: '20px',
      transition: 'box-shadow 0.2s, transform 0.1s',
      cursor: 'default',
    }}>
      {/* Chips */}
      {(driver.familiar || driver.topRated) && (
        <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
          {driver.familiar && (
            <span style={{
              background: 'var(--color-sage-light)', color: 'var(--color-sage)',
              fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 100,
              textTransform: 'uppercase', letterSpacing: '0.05em',
            }}>
              ✓ Familiar Driver
            </span>
          )}
          {driver.topRated && (
            <span style={{
              background: '#FEF3EC', color: 'var(--color-clay)',
              fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 100,
              textTransform: 'uppercase', letterSpacing: '0.05em',
            }}>
              ★ Top Rated
            </span>
          )}
        </div>
      )}

      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
        {/* Avatar */}
        <div style={{
          width: 60, height: 60, borderRadius: '50%',
          background: driver.avatarColor,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontFamily: 'var(--font-serif)',
          fontSize: 22, fontWeight: 400, flexShrink: 0,
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        }}>
          {driver.initials}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>{driver.name}</div>
          <div style={{ display: 'flex', gap: 4, alignItems: 'center', marginBottom: 4 }}>
            {stars.map((filled, i) => (
              <Star
                key={i}
                size={14}
                fill={filled ? 'var(--color-gold)' : 'none'}
                color={filled ? 'var(--color-gold)' : 'var(--color-border)'}
                strokeWidth={1.5}
              />
            ))}
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-ink)', marginLeft: 2 }}>{driver.rating}</span>
          </div>
          <div style={{ fontSize: 13, color: 'var(--color-muted)' }}>
            {driver.trips} senior rides · {driver.vehicle}
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--color-sage)', fontWeight: 700, fontSize: 13, marginBottom: 2 }}>
            <Clock size={12} />
            {driver.eta}
          </div>
          <div style={{ fontSize: 11, color: 'var(--color-muted)' }}>ETA</div>
        </div>
      </div>

      <div style={{
        fontSize: 12, color: 'var(--color-muted)', fontWeight: 600,
        letterSpacing: '0.05em', marginBottom: 14,
      }}>
        {driver.plate}
      </div>

      <button
        className="btn btn-clay btn-full"
        style={{ justifyContent: 'space-between' }}
        onClick={() => onSelect(driver)}
      >
        <span>Select Driver</span>
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
