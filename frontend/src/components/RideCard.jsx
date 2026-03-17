import { Star, MapPin } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function RideCard({ ride }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < (ride.rating || 0));

  return (
    <div className="card" style={{ padding: '18px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--color-clay)', flexShrink: 0 }} />
            <span style={{ fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {ride.from}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--color-sage)', flexShrink: 0 }} />
            <span style={{ fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {ride.to}
            </span>
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-ink)' }}>₹{ride.fare}</div>
          <StatusBadge status={ride.status} />
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>{ride.date}</div>
          <div style={{ fontSize: 12, color: 'var(--color-muted)', marginTop: 1 }}>{ride.driver}</div>
        </div>
        <div style={{ display: 'flex', gap: 2 }}>
          {stars.map((filled, i) => (
            <Star
              key={i} size={12}
              fill={filled ? 'var(--color-gold)' : 'none'}
              color={filled ? 'var(--color-gold)' : 'var(--color-border)'}
              strokeWidth={1.5}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
