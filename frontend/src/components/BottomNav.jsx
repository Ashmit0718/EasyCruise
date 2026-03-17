import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Clock, User, MapPin, Menu } from 'lucide-react';

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const items = [
    { label: 'Home', icon: Home, path: '/home' },
    { label: 'My Rides', icon: Clock, path: '/rides' },
    { label: 'Track', icon: MapPin, path: '/family' },
    { label: 'Profile', icon: User, path: '/profile' },
  ];

  return (
    <nav className="bottom-nav">
      {items.map(({ label, icon: Icon, path }) => (
        <button
          key={path}
          className={`bottom-nav-item ${pathname === path ? 'active' : ''}`}
          onClick={() => navigate(path)}
        >
          <Icon size={20} strokeWidth={pathname === path ? 2.2 : 1.7} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
