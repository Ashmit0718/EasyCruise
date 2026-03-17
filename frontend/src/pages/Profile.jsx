import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { currentUser, familyMembers } from '../data/mock';
import { ChevronRight, LogOut, Users, MapPin, Phone, Settings, HelpCircle } from 'lucide-react';

const menuItems = [
  { label: 'Family Members', sub: 'Priya, Amit', icon: Users, path: '/family' },
  { label: 'Saved Addresses', sub: 'Home, Hospital, Temple', icon: MapPin, path: null },
  { label: 'Emergency Contacts', sub: '3 contacts configured', icon: Phone, path: null },
  { label: 'Accessibility Settings', sub: 'Text size, voice, contrast', icon: Settings, path: null },
  { label: 'Help & Support', sub: 'FAQs, call support', icon: HelpCircle, path: null },
];

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="app-shell" style={{ paddingBottom: 80 }}>
      {/* Top */}
      <div style={{ background: 'var(--color-stone)', padding: '36px 20px 28px', textAlign: 'center' }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: 'var(--color-clay)', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-serif)', fontSize: 30,
          margin: '0 auto 14px', boxShadow: 'var(--shadow-md)',
        }}>
          {currentUser.avatar}
        </div>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 26, color: 'var(--color-ink)', marginBottom: 4 }}>
          {currentUser.name}
        </div>
        <div style={{ fontSize: 14, color: 'var(--color-muted)' }}>{currentUser.email}</div>
        <div style={{ fontSize: 13, color: 'var(--color-muted)', marginTop: 2 }}>+91 {currentUser.phone}</div>
      </div>

      <div style={{ padding: '20px 20px 0' }}>
        {/* Subscription card */}
        <div style={{
          background: 'var(--color-clay)', borderRadius: 14, padding: '22px 20px',
          marginBottom: 20, position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', right: -20, top: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
          <div style={{ position: 'absolute', right: 20, bottom: -30, width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
          
          <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>
            Current Plan
          </div>
          <div style={{ color: '#fff', fontFamily: 'var(--font-serif)', fontSize: 22, marginBottom: 4 }}>
            Standard Plan — ₹599/mo
          </div>
          <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14, marginBottom: 14 }}>
            18 of 25 rides used this month
          </div>

          {/* Progress bar */}
          <div style={{ height: 6, background: 'rgba(255,255,255,0.2)', borderRadius: 100, marginBottom: 18, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '72%', background: 'var(--color-gold)', borderRadius: 100 }} />
          </div>

          <button style={{
            border: '1.5px solid rgba(255,255,255,0.6)', background: 'transparent',
            color: '#fff', padding: '9px 18px', borderRadius: 8, fontSize: 14, fontWeight: 700,
            cursor: 'pointer',
          }}>
            Upgrade to Premium →
          </button>
        </div>

        {/* Menu items */}
        <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 16 }}>
          {menuItems.map(({ label, sub, icon: Icon, path }, i) => (
            <button
              key={label}
              onClick={() => path ? navigate(path) : null}
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                width: '100%', padding: '16px 18px', background: 'none',
                border: 'none', borderBottom: i < menuItems.length - 1 ? '1px solid var(--color-border)' : 'none',
                cursor: 'pointer', textAlign: 'left',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--color-stone)'}
              onMouseLeave={e => e.currentTarget.style.background = 'none'}
            >
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--color-stone)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={17} color="var(--color-clay)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-ink)' }}>{label}</div>
                <div style={{ fontSize: 12, color: 'var(--color-muted)', marginTop: 1 }}>{sub}</div>
              </div>
              <ChevronRight size={16} color="var(--color-muted)" />
            </button>
          ))}
        </div>

        {/* Sign Out */}
        <button
          onClick={() => navigate('/')}
          style={{
            display: 'flex', alignItems: 'center', gap: 10, width: '100%',
            padding: '14px 18px', borderRadius: 10, background: '#FEF2F2',
            border: '1px solid #FECACA', cursor: 'pointer', color: 'var(--color-danger)', fontWeight: 700, fontSize: 15,
          }}
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
