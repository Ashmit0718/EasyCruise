import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { adminStats, activeRides, weeklyRides, breakEvenData } from '../data/mock';
import StatusBadge from '../components/StatusBadge';
import { LayoutDashboard, Car, Users, User, BarChart2, ArrowLeft, AlertTriangle } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'Rides', icon: Car, active: false },
  { label: 'Drivers', icon: Users, active: false },
  { label: 'Seniors', icon: User, active: false },
  { label: 'Analytics', icon: BarChart2, active: false },
];

function StatCard({ label, value, change, color, icon, danger }) {
  return (
    <div style={{
      background: 'var(--color-cream)', border: '1px solid var(--color-border)',
      borderRadius: 14, padding: '22px 24px',
      boxShadow: 'var(--shadow-card)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {label}
        </div>
        <span style={{ fontSize: 20 }}>{icon}</span>
      </div>
      <div style={{
        fontFamily: 'var(--font-serif)', fontSize: 36, lineHeight: 1,
        color: danger ? 'var(--color-danger)' : 'var(--color-ink)',
        marginBottom: 8,
      }}>
        {value}
      </div>
      {change && (
        <div style={{ fontSize: 13, fontWeight: 600, color: color || 'var(--color-sage)' }}>
          {change}
        </div>
      )}
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--color-ink)', color: '#fff',
        padding: '8px 14px', borderRadius: 8, fontSize: 14, fontWeight: 600,
      }}>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>{label}</div>
        <div>{payload[0].value} rides</div>
      </div>
    );
  }
  return null;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('Dashboard');

  const breakPercent = Math.min(100, (breakEvenData.totalRides / (breakEvenData.breakEvenRides * 1.2)) * 100);
  const breakEvenPercent = (breakEvenData.breakEvenRides / (breakEvenData.breakEvenRides * 1.2)) * 100;

  return (
    <div className="admin-root" style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside style={{
        width: 240, background: 'var(--color-ink)',
        display: 'flex', flexDirection: 'column',
        position: 'fixed', top: 0, left: 0, bottom: 0,
        zIndex: 50,
      }}>
        <div style={{ padding: '28px 24px 20px' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--color-cream)', marginBottom: 6 }}>
            EasyCruise
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Admin Console
          </div>
        </div>

        <div style={{ padding: '8px 12px', flex: 1 }}>
          {NAV_ITEMS.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => setActiveNav(label)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                width: '100%', padding: '11px 14px', marginBottom: 2,
                borderRadius: 10, background: activeNav === label ? 'rgba(196,81,10,0.25)' : 'none',
                border: activeNav === label ? '1px solid rgba(196,81,10,0.4)' : '1px solid transparent',
                color: activeNav === label ? '#fff' : 'rgba(255,255,255,0.5)',
                fontSize: 14, fontWeight: 600, cursor: 'pointer', textAlign: 'left',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { if (activeNav !== label) e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; }}
              onMouseLeave={e => { if (activeNav !== label) e.currentTarget.style.background = 'none'; }}
            >
              <Icon size={17} strokeWidth={1.8} />
              {label}
            </button>
          ))}
        </div>

        {/* Back to App */}
        <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <button
            onClick={() => navigate('/home')}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)',
              fontSize: 13, cursor: 'pointer', fontWeight: 600,
            }}
          >
            <ArrowLeft size={14} /> Back to App
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ marginLeft: 240, flex: 1, padding: '36px 40px', minHeight: '100vh', background: 'var(--color-stone)' }}>
        {/* Page header */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 34, color: 'var(--color-ink)', marginBottom: 4 }}>
            Dashboard
          </h1>
          <div style={{ fontSize: 14, color: 'var(--color-muted)' }}>
            Monday, 17 March 2026 · Pune Operations
          </div>
        </div>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 36 }}>
          <StatCard label="Rides Today" value={adminStats.ridesToday.toLocaleString()} change="+12% vs yesterday" icon="🚗" />
          <StatCard label="Active Drivers" value={adminStats.activeDrivers} change="6 on break" color="var(--color-muted)" icon="👤" />
          <StatCard label="Revenue Today" value={`₹${(adminStats.revenueToday / 1000).toFixed(1)}k`} change="+8.4% vs last Mon" icon="💰" />
          <StatCard label="SOS Alerts" value={adminStats.sosAlerts} change="Needs attention" color="var(--color-danger)" icon="🆘" danger />
        </div>

        {/* Two-column section */}
        <div style={{ display: 'grid', gridTemplateColumns: '60% 38%', gap: 24, marginBottom: 32, alignItems: 'start' }}>
          {/* Active Rides Table */}
          <div style={{ background: 'var(--color-cream)', border: '1px solid var(--color-border)', borderRadius: 14, overflow: 'hidden', boxShadow: 'var(--shadow-card)' }}>
            <div style={{ padding: '20px 24px 14px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 17 }}>Active Rides</div>
                <div style={{ fontSize: 13, color: 'var(--color-muted)', marginTop: 2 }}>Live rides in progress right now</div>
              </div>
              <span style={{ background: 'var(--color-clay-light)', color: 'var(--color-clay)', fontSize: 12, fontWeight: 700, padding: '4px 10px', borderRadius: 100 }}>
                {activeRides.length} live
              </span>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--color-stone)' }}>
                  {['Ride ID', 'Senior', 'Driver', 'Route', 'Status', 'Action'].map(h => (
                    <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activeRides.map((ride, i) => (
                  <tr key={ride.id} style={{ borderTop: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 700, color: 'var(--color-clay)' }}>{ride.id}</td>
                    <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600 }}>{ride.senior}</td>
                    <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--color-muted)' }}>{ride.driver}</td>
                    <td style={{ padding: '12px 16px', fontSize: 12, color: 'var(--color-muted)' }}>{ride.from} → {ride.to}</td>
                    <td style={{ padding: '12px 16px' }}><StatusBadge status={ride.status} /></td>
                    <td style={{ padding: '12px 16px' }}>
                      <button style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-clay)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
                        Track
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Break-Even Analysis */}
          <div style={{ background: 'var(--color-cream)', border: '1px solid var(--color-border)', borderRadius: 14, padding: '24px', boxShadow: 'var(--shadow-card)' }}>
            <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 4 }}>This Month's Performance</div>
            <div style={{ fontSize: 13, color: 'var(--color-muted)', marginBottom: 22 }}>Break-even & profitability analysis</div>

            {/* Big profitable badge */}
            <div style={{
              background: 'var(--color-sage-light)', border: '1px solid #B6DAD5',
              borderRadius: 10, padding: '12px 16px', marginBottom: 22,
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <span style={{ fontSize: 24 }}>✅</span>
              <div>
                <div style={{ fontWeight: 800, fontSize: 18, color: 'var(--color-sage)' }}>Profitable</div>
                <div style={{ fontSize: 13, color: 'var(--color-sage)', opacity: 0.8 }}>Surplus of ₹1,00,000 this month</div>
              </div>
            </div>

            {[
              ['Fixed Cost', '₹11,00,000', 'var(--color-ink)'],
              ['Break-even Rides', '36,667', 'var(--color-muted)'],
              ['Current Rides', '40,000', 'var(--color-sage)'],
              ['Surplus', '₹1,00,000', 'var(--color-sage)'],
            ].map(([label, val, color]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 10 }}>
                <span style={{ color: 'var(--color-muted)', fontWeight: 500 }}>{label}</span>
                <span style={{ fontWeight: 700, color }}>{val}</span>
              </div>
            ))}

            {/* Visual bar */}
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
                Rides vs. Break-even
              </div>
              <div style={{ height: 10, background: 'var(--color-border)', borderRadius: 100, position: 'relative', overflow: 'visible' }}>
                {/* Fill bar */}
                <div style={{ height: '100%', width: `${breakPercent}%`, background: 'var(--color-sage)', borderRadius: 100, transition: 'width 0.8s ease' }} />
                {/* Break-even marker */}
                <div style={{
                  position: 'absolute', top: -4, left: `${breakEvenPercent}%`,
                  width: 2, height: 18, background: 'var(--color-clay)',
                  transform: 'translateX(-50%)',
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                <span style={{ fontSize: 11, color: 'var(--color-muted)' }}>0</span>
                <span style={{ fontSize: 11, color: 'var(--color-clay)', fontWeight: 700, position: 'relative', left: `${breakEvenPercent - 63}%` }}>↑ Break-even</span>
                <span style={{ fontSize: 11, color: 'var(--color-muted)' }}>50k</span>
              </div>
            </div>
          </div>
        </div>

        {/* Rides per Day Chart */}
        <div style={{ background: 'var(--color-cream)', border: '1px solid var(--color-border)', borderRadius: 14, padding: '24px', boxShadow: 'var(--shadow-card)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 17 }}>Rides per Day</div>
              <div style={{ fontSize: 13, color: 'var(--color-muted)', marginTop: 2 }}>Last 7 days · Pune</div>
            </div>
            <div style={{ fontSize: 13, color: 'var(--color-muted)', fontWeight: 500 }}>
              Avg: <strong style={{ color: 'var(--color-ink)' }}>245 rides/day</strong>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={weeklyRides} barSize={38} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600, fill: 'var(--color-muted)' }}
                axisLine={false} tickLine={false}
              />
              <YAxis
                tick={{ fontFamily: 'var(--font-sans)', fontSize: 12, fill: 'var(--color-muted)' }}
                axisLine={false} tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--color-stone)' }} />
              <Bar dataKey="rides" fill="var(--color-clay)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </main>
    </div>
  );
}
