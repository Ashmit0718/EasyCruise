import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import BookingSheet from '../components/BookingSheet';
import RideCard from '../components/RideCard';
import { currentUser, recentRides, quickDestinations } from '../data/mock';
import { Mic, Bell } from 'lucide-react';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning,';
  if (h < 17) return 'Good afternoon,';
  return 'Good evening,';
}

export default function Home() {
  const navigate = useNavigate();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    setEntered(true);
  }, []);

  return (
    <div className="app-shell" style={{ paddingBottom: 80 }}>
      {/* Top Bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '18px 20px 0',
      }}>
        <span style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--color-clay)' }}>
          EasyCruise
        </span>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
            <Bell size={20} color="var(--color-muted)" />
          </button>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'var(--color-clay)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 700, cursor: 'pointer',
          }}
          onClick={() => navigate('/profile')}
          >
            {currentUser.avatar}
          </div>
        </div>
      </div>

      {/* Greeting */}
      <div style={{ padding: '28px 20px 20px' }}>
        <div style={{ fontSize: 16, color: 'var(--color-muted)', fontWeight: 500, marginBottom: 0 }}>
          {getGreeting()}
        </div>
        <div style={{
          fontFamily: 'var(--font-serif)', fontSize: 50,
          color: 'var(--color-ink)', lineHeight: 1.1, marginBottom: 24,
        }}>
          Ramesh.
        </div>

        {/* Booking Card */}
        <div className="card" style={{ padding: '20px' }}>
          <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--color-ink)', marginBottom: 14 }}>
            Where would you like to go today?
          </div>
          <div style={{ position: 'relative', marginBottom: 14 }}>
            <input
              readOnly
              onClick={() => setSheetOpen(true)}
              className="input-field"
              placeholder="Search destination..."
              style={{ paddingRight: 48, fontSize: 16, cursor: 'pointer', height: 54 }}
            />
            <button style={{
              position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
              background: 'none', border: 'none', cursor: 'pointer',
            }}>
              <Mic size={20} color="var(--color-clay)" />
            </button>
          </div>

          {/* Quick chips */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
            {quickDestinations.map(dest => (
              <button
                key={dest.label}
                onClick={() => setSheetOpen(true)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '8px 14px', borderRadius: 100,
                  background: 'var(--color-stone)', border: '1px solid var(--color-border)',
                  fontSize: 14, fontWeight: 600, cursor: 'pointer',
                  transition: 'background 0.15s, border-color 0.15s',
                  color: 'var(--color-ink)',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--color-clay-light)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--color-stone)'}
              >
                <span>{dest.icon}</span> {dest.label}
              </button>
            ))}
          </div>

          <button
            className="btn btn-clay btn-full"
            style={{ height: 58, fontSize: 19, fontWeight: 700 }}
            onClick={() => setSheetOpen(true)}
          >
            Book a Ride →
          </button>
        </div>
      </div>

      {/* Recent Rides */}
      <div style={{ padding: '8px 20px' }}>
        <div style={{
          fontSize: 11, fontWeight: 700, color: 'var(--color-muted)',
          textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12,
        }}>
          Recent Rides
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {recentRides.slice(0, 2).map(ride => (
            <RideCard key={ride.id} ride={ride} />
          ))}
        </div>
        <button
          onClick={() => navigate('/rides')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-clay)', fontWeight: 700, fontSize: 14, marginTop: 14, width: '100%', textAlign: 'center' }}
        >
          View all rides →
        </button>
      </div>

      <BookingSheet isOpen={sheetOpen} onClose={() => setSheetOpen(false)} />
      <BottomNav />
    </div>
  );
}
