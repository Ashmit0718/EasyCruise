import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const chips = ['Helped me board', 'Very polite', 'Safe driving', 'On time'];

export default function RideSummary() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [selectedChips, setSelectedChips] = useState([]);

  const toggleChip = (c) => {
    setSelectedChips(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);
  };

  return (
    <div className="app-shell screen-active" style={{ padding: '32px 20px', paddingBottom: 40 }}>
      {/* Success Animation */}
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{ display: 'inline-block', marginBottom: 16 }}>
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle
              cx="40" cy="40" r="34"
              fill="none"
              stroke="var(--color-sage)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="214"
              strokeDashoffset="214"
              style={{ animation: 'circleDraw 0.6s 0.1s ease forwards' }}
            />
            <polyline
              points="24,41 35,52 56,30"
              fill="none"
              stroke="var(--color-sage)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="50"
              strokeDashoffset="50"
              style={{ animation: 'draw 0.4s 0.6s ease forwards' }}
            />
          </svg>
        </div>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 38, color: 'var(--color-sage)', marginBottom: 4 }}>
          Ride Complete!
        </div>
        <div style={{ fontSize: 15, color: 'var(--color-muted)' }}>You arrived safely — wonderful!</div>
      </div>

      {/* Route card */}
      <div className="card" style={{ padding: '16px 18px', marginBottom: 14 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-clay)', flexShrink: 0 }} />
          <span style={{ fontSize: 14, fontWeight: 600 }}>Koregaon Park</span>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-sage)', flexShrink: 0 }} />
          <span style={{ fontSize: 14, fontWeight: 600 }}>Ruby Hall Clinic</span>
        </div>
        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 10, display: 'flex', gap: 20, fontSize: 13, color: 'var(--color-muted)' }}>
          <span>⏱ 18 mins</span>
          <span>📍 6.2 km</span>
          <span>🚗 Suresh Kumar</span>
        </div>
      </div>

      {/* Fare breakdown */}
      <div className="card" style={{ padding: '16px 18px', marginBottom: 14 }}>
        <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-muted)', marginBottom: 12 }}>Fare Breakdown</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 6 }}>
          <span>Base fare</span><span>₹150</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 10, color: 'var(--color-muted)' }}>
          <span>GST (18%)</span><span>₹27</span>
        </div>
        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 700, fontSize: 16 }}>Total</span>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: 26, color: 'var(--color-clay)', fontWeight: 400 }}>₹177</span>
        </div>
        <div style={{ marginTop: 10, background: 'var(--color-sage-light)', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: 'var(--color-sage)', fontWeight: 700 }}>
          ✓ Paid via UPI
        </div>
      </div>

      {/* Family notified */}
      <div style={{
        background: 'var(--color-sage-light)', borderRadius: 10,
        padding: '12px 16px', marginBottom: 18,
        fontSize: 14, color: 'var(--color-sage)', fontWeight: 700,
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <CheckCircle size={18} /> Your family has been notified of your safe arrival
      </div>

      {/* Driver rating */}
      <div className="card" style={{ padding: '18px', marginBottom: 18 }}>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>How was your ride?</div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
          {[1, 2, 3, 4, 5].map(i => (
            <button
              key={i}
              onClick={() => setRating(i)}
              style={{
                fontSize: 28, background: 'none', border: 'none', cursor: 'pointer',
                opacity: i <= rating ? 1 : 0.3, transition: 'opacity 0.15s, transform 0.1s',
              }}
            >
              ⭐
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
          {chips.map(c => (
            <button
              key={c}
              onClick={() => toggleChip(c)}
              style={{
                padding: '7px 14px', borderRadius: 100, fontSize: 13, fontWeight: 600, cursor: 'pointer',
                background: selectedChips.includes(c) ? 'var(--color-clay-light)' : 'var(--color-stone)',
                border: selectedChips.includes(c) ? '1.5px solid var(--color-clay)' : '1px solid var(--color-border)',
                color: selectedChips.includes(c) ? 'var(--color-clay)' : 'var(--color-ink)',
                transition: 'all 0.15s',
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <button className="btn btn-clay btn-full" disabled={!rating} style={{ opacity: rating ? 1 : 0.5 }}>
          Submit Review
        </button>
      </div>

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn btn-clay" style={{ flex: 1 }} onClick={() => navigate('/home')}>
          Book Another
        </button>
        <button className="btn btn-outlined" style={{ flex: 1 }} onClick={() => navigate('/home')}>
          Go Home
        </button>
      </div>
    </div>
  );
}
