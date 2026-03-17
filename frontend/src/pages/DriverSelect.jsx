import { useNavigate } from 'react-router-dom';
import DriverCard from '../components/DriverCard';
import { drivers } from '../data/mock';
import { ArrowLeft } from 'lucide-react';

export default function DriverSelect() {
  const navigate = useNavigate();

  const handleSelect = (driver) => {
    navigate('/tracking', { state: { driver } });
  };

  return (
    <div className="app-shell" style={{ minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        padding: '20px 20px 0',
        display: 'flex', alignItems: 'center', gap: 14,
        borderBottom: '1px solid var(--color-border)',
        paddingBottom: 20,
      }}>
        <button
          onClick={() => navigate(-1)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
        >
          <ArrowLeft size={22} color="var(--color-ink)" />
        </button>
        <div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, lineHeight: 1.1 }}>
            Choose your driver
          </h1>
          <p style={{ color: 'var(--color-muted)', fontSize: 15, marginTop: 2 }}>
            Pick someone you trust
          </p>
        </div>
      </div>

      {/* Ride summary bar */}
      <div style={{
        margin: '16px 20px',
        background: 'var(--color-stone)',
        borderRadius: 10, padding: '10px 14px',
        display: 'flex', justifyContent: 'space-between',
        fontSize: 13, color: 'var(--color-muted)',
      }}>
        <span>📍 Koregaon Park → 🏥 Ruby Hall Clinic</span>
        <span style={{ fontWeight: 700, color: 'var(--color-clay)' }}>₹177</span>
      </div>

      {/* Driver List */}
      <div style={{ padding: '0 20px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {drivers.map(driver => (
          <DriverCard key={driver.id} driver={driver} onSelect={handleSelect} />
        ))}
      </div>
    </div>
  );
}
