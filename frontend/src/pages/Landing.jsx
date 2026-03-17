import { useNavigate } from 'react-router-dom';

const features = [
  { num: '01', title: 'Verified Senior Drivers', desc: 'Every driver is background-checked and trained to assist elderly passengers.' },
  { num: '02', title: 'One-Tap SOS Button', desc: 'Emergency help is always one tap away — alerts family and 112 simultaneously.' },
  { num: '03', title: 'Family Live Tracking', desc: 'Parents ride with confidence; family watches in real time from their phone.' },
  { num: '04', title: 'Assisted Boarding', desc: 'Select Assisted mode — driver walks to your door, helps you in and out.' },
  { num: '05', title: 'Voice Booking', desc: 'Book a ride by speaking naturally, designed for those who prefer talking over typing.' },
  { num: '06', title: 'Fixed, Transparent Fares', desc: 'What you see is what you pay. No surge pricing, no hidden fees, ever.' },
];

const steps = [
  { num: '01', title: 'Enter your destination', desc: 'Type, tap a quick destination, or just say where you want to go.' },
  { num: '02', title: 'Pick your ride type', desc: 'Standard, Assisted boarding, or Premium — your comfort, your choice.' },
  { num: '03', title: 'Relax and ride', desc: 'Your family sees you live on the map. Your driver is trained for you.' },
];

const plans = [
  {
    name: 'Basic', price: '299', period: 'per month',
    rides: '8 rides/month', featured: false,
    perks: ['Standard rides only', 'Family tracking', 'SOS button', 'Email support'],
  },
  {
    name: 'Standard', price: '599', period: 'per month',
    rides: '25 rides/month', featured: true,
    perks: ['All ride types', 'Family tracking', 'SOS button', 'Assisted boarding', 'Phone support'],
  },
  {
    name: 'Premium', price: '999', period: 'per month',
    rides: 'Unlimited rides', featured: false,
    perks: ['All ride types', 'Priority drivers', 'SOS + ambulance link', 'Dedicated support line', 'Concierge booking'],
  },
];

const marqueeItems = [
  'Verified Drivers', 'SOS Emergency Button', 'Family Live Tracking',
  'Assisted Boarding', 'Voice Booking', 'Fixed Transparent Fares',
  'No Surge Pricing', 'Senior-Trained Drivers', 'Same-Day Activation',
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--color-stone)', minHeight: '100vh' }}>

      {/* ---- NAV ---- */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 48px', height: 72,
        background: 'var(--color-stone)',
        borderBottom: '1px solid var(--color-border)',
        position: 'sticky', top: 0, zIndex: 50,
      }}>
        <span style={{ fontFamily: 'var(--font-serif)', fontSize: 24, color: 'var(--color-ink)' }}>
          EasyCruise
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <a href="#features" style={{ color: 'var(--color-muted)', fontSize: 15, fontWeight: 500 }}>Features</a>
          <a href="#how" style={{ color: 'var(--color-muted)', fontSize: 15, fontWeight: 500 }}>How it works</a>
          <a href="#pricing" style={{ color: 'var(--color-muted)', fontSize: 15, fontWeight: 500 }}>Pricing</a>
          <button
            onClick={() => navigate('/login')}
            className="btn btn-clay"
            style={{ padding: '10px 22px', fontSize: 14 }}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* ---- HERO ---- */}
      <section style={{
        padding: '80px 48px 80px',
        position: 'relative', overflow: 'hidden',
        background: 'var(--color-stone)',
        minHeight: 'calc(100vh - 72px)',
        display: 'flex', alignItems: 'center',
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '55% 45%', gap: 48, width: '100%', maxWidth: 1200, margin: '0 auto' }}>
          {/* Left text */}
          <div style={{ paddingRight: 24 }}>
            <div style={{
              display: 'inline-block', background: 'var(--color-clay-light)',
              color: 'var(--color-clay)', padding: '6px 14px', borderRadius: 100,
              fontSize: 12, fontWeight: 700, letterSpacing: '0.08em',
              textTransform: 'uppercase', marginBottom: 28,
            }}>
              India's First Senior-First Ride Platform
            </div>
            <h1 style={{
              fontFamily: 'var(--font-serif)', fontStyle: 'italic',
              fontSize: 'clamp(44px, 5vw, 66px)', lineHeight: 1.1,
              color: 'var(--color-ink)', marginBottom: 24,
              letterSpacing: '-0.01em',
            }}>
              Rides built for the<br />
              ones who matter<br />
              <span style={{ color: 'var(--color-clay)' }}>most.</span>
            </h1>
            <p style={{
              fontSize: 18, color: 'var(--color-muted)', lineHeight: 1.7,
              maxWidth: 480, marginBottom: 36,
            }}>
              EasyCruise is a ride service designed from the ground up for senior citizens — safe drivers, simple booking, and family peace of mind.
            </p>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-clay btn-lg" onClick={() => navigate('/login')}>
                Start Booking
              </button>
              <a href="#how" style={{
                color: 'var(--color-ink)', fontSize: 16, fontWeight: 600,
                textDecoration: 'underline', textUnderlineOffset: 3,
              }}>
                See how it works ↓
              </a>
            </div>
            <div style={{ marginTop: 48, display: 'flex', gap: 32 }}>
              {[['5,000+', 'Senior riders'], ['98%', 'Safety score'], ['4.9★', 'Average rating']].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, color: 'var(--color-clay)', lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: 13, color: 'var(--color-muted)', marginTop: 4, fontWeight: 500 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Card stack illustration */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Card 3 — back */}
            <div style={{
              position: 'absolute', width: 300, background: 'var(--color-clay-light)',
              border: '1px solid var(--color-border)', borderRadius: 20,
              padding: 20, top: 20, left: 30,
              transform: 'rotate(-6deg)',
              boxShadow: 'var(--shadow-card)',
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-clay)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>SOS Emergency</div>
              <div style={{ height: 50, background: 'var(--color-danger)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 16 }}>
                🆘  Emergency Help
              </div>
              <div style={{ marginTop: 10, fontSize: 12, color: 'var(--color-muted)' }}>Family notified instantly · 112 alerted</div>
            </div>

            {/* Card 2 — middle */}
            <div style={{
              position: 'absolute', width: 300, background: 'var(--color-sage-light)',
              border: '1px solid var(--color-border)', borderRadius: 20,
              padding: 20, top: 10, left: 10,
              transform: 'rotate(-2deg)',
              boxShadow: 'var(--shadow-md)',
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-sage)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>Your Driver</div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--color-sage)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700 }}>SK</div>
                <div>
                  <div style={{ fontWeight: 700 }}>Suresh Kumar</div>
                  <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>⭐ 4.9 · 142 senior rides</div>
                </div>
              </div>
              <div style={{ marginTop: 10, background: '#fff', borderRadius: 8, padding: '8px 12px', fontSize: 12, fontWeight: 600, color: 'var(--color-sage)' }}>
                ✓ Familiar Driver · ETA 3 mins
              </div>
            </div>

            {/* Card 1 — front */}
            <div style={{
              position: 'relative', width: 310, background: 'var(--color-cream)',
              border: '1px solid var(--color-border)', borderRadius: 20,
              padding: 24, zIndex: 3,
              boxShadow: 'var(--shadow-lg)',
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>Book a Ride</div>
              <div style={{ background: 'var(--color-stone)', borderRadius: 10, padding: '10px 14px', marginBottom: 10, fontSize: 14, color: 'var(--color-muted)' }}>
                📍 Flat 4B, Koregaon Park
              </div>
              <div style={{ background: 'var(--color-stone)', borderRadius: 10, padding: '10px 14px', marginBottom: 16, fontSize: 14, fontWeight: 600 }}>
                🏥 Ruby Hall Clinic, Wanowrie
              </div>
              <div style={{ background: 'var(--color-clay)', borderRadius: 10, padding: '12px', textAlign: 'center', color: '#fff', fontWeight: 700 }}>
                Book a Ride →
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- MARQUEE ---- */}
      <div style={{ background: 'var(--color-clay)', padding: '16px 0', overflow: 'hidden' }}>
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} style={{
              color: 'var(--color-cream)', fontWeight: 600, fontSize: 14,
              whiteSpace: 'nowrap', padding: '0 28px',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              {item}
              <span style={{ opacity: 0.5 }}>•</span>
            </span>
          ))}
        </div>
      </div>

      {/* ---- FEATURES ---- */}
      <section id="features" style={{ padding: '100px 48px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 64 }}>
          <h2 style={{
            fontFamily: 'var(--font-serif)', fontSize: 'clamp(36px, 4vw, 52px)',
            lineHeight: 1.15, color: 'var(--color-ink)', maxWidth: 600,
          }}>
            Everything a senior needs.<br />Nothing they don't.
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px 56px' }}>
          {features.map(f => (
            <div key={f.num}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 42, color: 'var(--color-clay)', lineHeight: 1, marginBottom: 12 }}>{f.num}</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontSize: 15, color: 'var(--color-muted)', lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- HOW IT WORKS ---- */}
      <section id="how" style={{ padding: '80px 48px', background: 'var(--color-cream)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(34px, 3.5vw, 48px)', marginBottom: 60, color: 'var(--color-ink)' }}>
            Simple by design.
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40 }}>
            {steps.map((s, i) => (
              <div key={s.num} style={{ position: 'relative' }}>
                {i < steps.length - 1 && (
                  <div style={{
                    position: 'absolute', top: 36, right: -20, left: '60%',
                    height: 1, background: 'var(--color-border)',
                  }} />
                )}
                <div style={{
                  fontFamily: 'var(--font-serif)', fontSize: 80, lineHeight: 1,
                  color: 'var(--color-clay)', opacity: 0.2, marginBottom: -16,
                }}>
                  {s.num}
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 400, marginBottom: 8 }}>{s.title}</div>
                <div style={{ fontSize: 15, color: 'var(--color-muted)', lineHeight: 1.7 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- PRICING ---- */}
      <section id="pricing" style={{ padding: '100px 48px', maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(34px, 3.5vw, 48px)', marginBottom: 8 }}>Simple, honest pricing.</h2>
        <p style={{ fontSize: 16, color: 'var(--color-muted)', marginBottom: 52 }}>No surprises. Cancel anytime.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, alignItems: 'start' }}>
          {plans.map(plan => (
            <div key={plan.name} style={{
              background: plan.featured ? 'var(--color-clay)' : 'var(--color-cream)',
              border: plan.featured ? 'none' : '1px solid var(--color-border)',
              borderRadius: 18, padding: '36px 28px',
              boxShadow: plan.featured ? 'var(--shadow-lg)' : 'var(--shadow-card)',
              transform: plan.featured ? 'scale(1.04)' : 'none',
              position: 'relative',
            }}>
              {plan.featured && (
                <div style={{
                  position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)',
                  background: 'var(--color-gold)', color: '#fff',
                  padding: '4px 14px', borderRadius: 100, fontSize: 11, fontWeight: 700,
                  letterSpacing: '0.06em', textTransform: 'uppercase',
                }}>Most popular</div>
              )}
              <div style={{ color: plan.featured ? 'rgba(255,255,255,0.7)' : 'var(--color-muted)', fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>{plan.name}</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 48, color: plan.featured ? '#fff' : 'var(--color-ink)', lineHeight: 1, marginBottom: 4 }}>
                ₹{plan.price}
              </div>
              <div style={{ color: plan.featured ? 'rgba(255,255,255,0.6)' : 'var(--color-muted)', fontSize: 14, marginBottom: 6 }}>{plan.period}</div>
              <div style={{ color: plan.featured ? 'rgba(255,255,255,0.85)' : 'var(--color-sage)', fontWeight: 700, fontSize: 14, marginBottom: 24 }}>{plan.rides}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
                {plan.perks.map(p => (
                  <div key={p} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 14, color: plan.featured ? 'rgba(255,255,255,0.85)' : 'var(--color-ink)' }}>
                    <span style={{ color: plan.featured ? 'rgba(255,255,255,0.8)' : 'var(--color-sage)' }}>✓</span>
                    {p}
                  </div>
                ))}
              </div>
              <button
                className={plan.featured ? '' : 'btn btn-clay btn-full'}
                onClick={() => navigate('/login')}
                style={plan.featured ? {
                  width: '100%', padding: '13px', background: '#fff',
                  color: 'var(--color-clay)', borderRadius: 8, fontWeight: 700,
                  fontSize: 15, border: 'none', cursor: 'pointer',
                } : { width: '100%', padding: '13px', fontSize: 15 }}
              >
                Get started →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ---- TESTIMONIAL ---- */}
      <section style={{ background: 'var(--color-stone)', padding: '100px 48px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative' }}>
          <div style={{
            fontFamily: 'var(--font-serif)', fontSize: 160, lineHeight: 0.8,
            color: 'var(--color-clay)', opacity: 0.15,
            position: 'absolute', top: -30, left: -20, userSelect: 'none',
          }}>
            "
          </div>
          <blockquote style={{ position: 'relative', paddingLeft: 40 }}>
            <p style={{
              fontFamily: 'var(--font-serif)', fontStyle: 'italic',
              fontSize: 'clamp(22px, 2.5vw, 30px)', lineHeight: 1.5,
              color: 'var(--color-ink)', marginBottom: 32, maxWidth: 760,
            }}>
              EasyCruise gave me back my independence. I visit the temple every morning now, on my own terms.
            </p>
            <footer style={{ fontSize: 15, color: 'var(--color-muted)', fontWeight: 600 }}>
              — Ramesh Patil, 67, Retired Teacher, Pune
            </footer>
          </blockquote>
        </div>
      </section>

      {/* ---- FOOTER ---- */}
      <footer style={{
        background: 'var(--color-ink)', color: 'var(--color-cream)',
        padding: '48px 48px 32px',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 26, marginBottom: 10 }}>EasyCruise</div>
              <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, maxWidth: 300, lineHeight: 1.6 }}>
                Rides designed for India's senior citizens. Safe, simple, and reliable.
              </div>
            </div>
            <div style={{ display: 'flex', gap: 48 }}>
              {[['Platform', ['Features', 'How it works', 'Pricing']], ['Company', ['About', 'Careers', 'Press']], ['Support', ['Help Centre', 'Contact', 'Safety']]].map(([title, links]) => (
                <div key={title}>
                  <div style={{ fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', marginBottom: 14 }}>{title}</div>
                  {links.map(l => (
                    <div key={l} style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', marginBottom: 8, cursor: 'pointer' }}>{l}</div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>© 2025 EasyCruise. All rights reserved.</div>
            <button
              onClick={() => navigate('/admin')}
              style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.35)', fontSize: 13, cursor: 'pointer', textDecoration: 'underline' }}
            >
              Admin Demo →
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
