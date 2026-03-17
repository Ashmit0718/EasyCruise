import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { rideTypes } from '../data/mock';
import { MapPin, Navigation, ChevronRight, X } from 'lucide-react';

const STEPS = ['Destination', 'Ride Type', 'Confirm'];

export default function BookingSheet({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [destination, setDestination] = useState('');
  const [selectedType, setSelectedType] = useState(null);

  const handleClose = () => {
    setStep(0);
    setDestination('');
    setSelectedType(null);
    onClose();
  };

  const handleConfirm = () => {
    handleClose();
    navigate('/driver-select');
  };

  const selectedRide = rideTypes.find(r => r.id === selectedType);

  return (
    <>
      {isOpen && (
        <div className="booking-sheet-overlay" onClick={handleClose} />
      )}
      <div className={`booking-sheet ${isOpen ? 'open' : ''}`}>
        <div className="sheet-handle" />

        {/* Progress Steps */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 28, alignItems: 'center' }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 26, height: 26, borderRadius: '50%',
                background: i <= step ? 'var(--color-clay)' : 'var(--color-border)',
                color: i <= step ? '#fff' : 'var(--color-muted)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700, flexShrink: 0,
                transition: 'background 0.2s',
              }}>
                {i + 1}
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: i === step ? 'var(--color-ink)' : 'var(--color-muted)' }}>
                {s}
              </span>
              {i < STEPS.length - 1 && (
                <div style={{ width: 24, height: 1, background: 'var(--color-border)', margin: '0 2px' }} />
              )}
            </div>
          ))}
        </div>

        {/* Step 0 — Destination */}
        {step === 0 && (
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, marginBottom: 6 }}>Where to?</h3>
            <p style={{ color: 'var(--color-muted)', fontSize: 14, marginBottom: 20 }}>Enter your destination or pick a saved place</p>
            <div style={{ position: 'relative', marginBottom: 16 }}>
              <MapPin size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-clay)' }} />
              <input
                className="input-field"
                style={{ paddingLeft: 42 }}
                placeholder="Search destination..."
                value={destination}
                onChange={e => setDestination(e.target.value)}
                autoFocus
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
              {[
                { label: 'Ruby Hall Clinic, Wanowrie', sub: '6.2 km away' },
                { label: 'Shirdi Sai Baba Mandir, Camp', sub: '5.1 km away' },
                { label: 'D-Mart, Baner', sub: '8.4 km away' },
                { label: 'Flat 4B, Sunshine Residency', sub: 'Saved · Home' },
              ].map(item => (
                <button
                  key={item.label}
                  onClick={() => { setDestination(item.label); }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                    border: destination === item.label ? '1.5px solid var(--color-clay)' : '1px solid var(--color-border)',
                    borderRadius: 10, background: destination === item.label ? 'var(--color-clay-light)' : 'transparent',
                    cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
                  }}
                >
                  <Navigation size={16} style={{ color: 'var(--color-clay)', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{item.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>{item.sub}</div>
                  </div>
                </button>
              ))}
            </div>
            <button
              className="btn btn-clay btn-full btn-lg"
              disabled={!destination}
              style={{ opacity: destination ? 1 : 0.5 }}
              onClick={() => setStep(1)}
            >
              Continue →
            </button>
          </div>
        )}

        {/* Step 1 — Ride Type */}
        {step === 1 && (
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, marginBottom: 6 }}>Choose your ride</h3>
            <p style={{ color: 'var(--color-muted)', fontSize: 14, marginBottom: 20 }}>Pick the experience that suits you best</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
              {rideTypes.map(rt => (
                <button
                  key={rt.id}
                  onClick={() => setSelectedType(rt.id)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '16px 18px',
                    border: selectedType === rt.id ? '2px solid var(--color-clay)' : '1.5px solid var(--color-border)',
                    borderRadius: 12, background: selectedType === rt.id ? 'var(--color-clay-light)' : 'var(--color-cream)',
                    cursor: 'pointer', transition: 'all 0.15s', textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <span style={{ fontSize: 28 }}>{rt.icon}</span>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 700 }}>{rt.label}</div>
                      <div style={{ fontSize: 13, color: 'var(--color-muted)' }}>{rt.desc}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-clay)' }}>₹{rt.fare}</div>
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-outlined" onClick={() => setStep(0)} style={{ flex: 1 }}>← Back</button>
              <button
                className="btn btn-clay"
                style={{ flex: 2, opacity: selectedType ? 1 : 0.5 }}
                disabled={!selectedType}
                onClick={() => setStep(2)}
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* Step 2 — Confirm */}
        {step === 2 && selectedRide && (
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, marginBottom: 20 }}>Confirm your ride</h3>
            <div className="card" style={{ padding: 18, marginBottom: 16 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-clay)', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--color-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>From</div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>Flat 4B, Koregaon Park</div>
                  </div>
                </div>
                <div style={{ marginLeft: 3, width: 2, height: 20, background: 'var(--color-border)' }} />
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-sage)', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--color-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>To</div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{destination}</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="card" style={{ padding: 18, marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{selectedRide.icon} {selectedRide.label}</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-clay)' }}>₹{selectedRide.fare}</div>
              </div>
              <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--color-muted)', marginBottom: 4 }}>
                  <span>Base fare</span><span>₹{selectedRide.fare}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--color-muted)' }}>
                  <span>GST (18%)</span><span>₹{Math.round(selectedRide.fare * 0.18)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 15, marginTop: 8 }}>
                  <span>Total</span><span style={{ color: 'var(--color-clay)' }}>₹{selectedRide.fare + Math.round(selectedRide.fare * 0.18)}</span>
                </div>
              </div>
              <div style={{ marginTop: 12, background: 'var(--color-sage-light)', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: 'var(--color-sage)', fontWeight: 600 }}>
                ✓ Paid via UPI
              </div>
            </div>

            {/* Driver preview */}
            <div className="card" style={{ padding: 14, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--color-sage)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 16 }}>
                SK
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>Suresh Kumar</div>
                <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>⭐ 4.9 · MH 12 AB 1234 · ETA 3 mins</div>
              </div>
              <ChevronRight size={16} color="var(--color-muted)" />
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-outlined" onClick={() => setStep(1)} style={{ flex: 1 }}>← Back</button>
              <button className="btn btn-clay" style={{ flex: 2 }} onClick={handleConfirm}>
                Confirm Ride →
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
