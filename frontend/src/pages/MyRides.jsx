import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RideCard from '../components/RideCard';
import BottomNav from '../components/BottomNav';
import { recentRides } from '../data/mock';

const FILTERS = ['All', 'This Week', 'This Month'];

export default function MyRides() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = recentRides.filter(r => {
    if (activeFilter === 'This Week') return ['RC001', 'RC002'].includes(r.id);
    if (activeFilter === 'This Month') return true;
    return true;
  });

  return (
    <div className="app-shell" style={{ paddingBottom: 80 }}>
      {/* Header */}
      <div style={{ padding: '24px 20px 0' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 34, color: 'var(--color-ink)', marginBottom: 20 }}>
          My Rides
        </h1>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', borderBottom: '2px solid var(--color-border)', marginBottom: 20 }}>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{
                padding: '8px 16px', background: 'none', border: 'none', cursor: 'pointer',
                fontSize: 15, fontWeight: 600,
                color: activeFilter === f ? 'var(--color-clay)' : 'var(--color-muted)',
                borderBottom: activeFilter === f ? '2.5px solid var(--color-clay)' : '2.5px solid transparent',
                marginBottom: -2,
                transition: 'color 0.15s',
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Ride Cards */}
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--color-muted)', fontSize: 15 }}>
            No rides found for this period.
          </div>
        )}
        {filtered.map(ride => (
          <RideCard key={ride.id} ride={ride} />
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
