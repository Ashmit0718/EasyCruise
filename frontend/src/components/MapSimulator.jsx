import { useEffect, useRef, useState } from 'react';

const PATH_D = "M 40 180 C 80 160, 120 80, 200 60 C 280 40, 340 100, 400 80";

export default function MapSimulator({ compact = false }) {
  const height = compact ? 200 : 300;
  const pathRef = useRef(null);
  const [dotPos, setDotPos] = useState({ x: 40, y: 180 });
  const [progress, setProgress] = useState(0);
  const animRef = useRef(null);
  const startTimeRef = useRef(null);
  const DURATION = 8000;

  useEffect(() => {
    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const t = (elapsed % DURATION) / DURATION;
      setProgress(t);

      if (pathRef.current) {
        const totalLength = pathRef.current.getTotalLength();
        const point = pathRef.current.getPointAtLength(t * totalLength);
        setDotPos({ x: point.x, y: point.y });
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <div style={{
      background: '#0F172A',
      width: '100%',
      height,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Grid lines */}
      <svg
        width="100%" height="100%"
        style={{ position: 'absolute', inset: 0, opacity: 0.12 }}
      >
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * (height / 10)} x2="100%" y2={i * (height / 10)}
            stroke="#64748b" strokeWidth="1" />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`v${i}`} x1={`${(i / 12) * 100}%`} y1="0" x2={`${(i / 12) * 100}%`} y2="100%"
            stroke="#64748b" strokeWidth="1" />
        ))}
      </svg>

      {/* Route Path SVG */}
      <svg
        viewBox="0 0 440 220"
        width="100%" height="100%"
        style={{ position: 'absolute', inset: 0 }}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Shadow path */}
        <path d={PATH_D} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" strokeLinecap="round" />
        {/* Main dashed path */}
        <path
          ref={pathRef}
          d={PATH_D}
          fill="none"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="8 6"
        />
        {/* Traversed path */}
        <path
          d={PATH_D}
          fill="none"
          stroke="#C4510A"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="300"
          strokeDashoffset={300 - progress * 300}
          style={{ transition: 'stroke-dashoffset 0.05s linear' }}
        />

        {/* A Pin (clay) */}
        <circle cx="40" cy="180" r="10" fill="#C4510A" />
        <text x="40" y="184" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="sans-serif">A</text>

        {/* B Pin (sage) */}
        <circle cx="400" cy="80" r="10" fill="#3D7A6F" />
        <text x="400" y="84" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="sans-serif">B</text>

        {/* Moving dot */}
        <circle cx={dotPos.x} cy={dotPos.y} r="10" fill="#C4510A" opacity="0.25" />
        <circle cx={dotPos.x} cy={dotPos.y} r="6" fill="#C4510A" />
        <circle cx={dotPos.x} cy={dotPos.y} r="3" fill="white" />
      </svg>

      {/* LIVE badge */}
      <div style={{
        position: 'absolute', top: 12, right: 12,
        background: 'rgba(15, 23, 42, 0.8)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: 20,
        padding: '5px 12px',
        display: 'flex', alignItems: 'center', gap: 6,
        backdropFilter: 'blur(4px)',
      }}>
        <div className="live-dot" />
        <span style={{ color: '#fff', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em' }}>LIVE</span>
      </div>

      {/* Map label hint */}
      <div style={{
        position: 'absolute', bottom: 10, left: 12,
        color: 'rgba(255,255,255,0.4)',
        fontSize: 10,
        fontFamily: 'var(--font-sans)',
        letterSpacing: '0.06em',
      }}>
        PUNE · LIVE TRACKING
      </div>
    </div>
  );
}
