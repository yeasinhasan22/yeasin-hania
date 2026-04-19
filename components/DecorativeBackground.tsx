'use client';

export default function DecorativeBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">

      {/* ── Base gradient: warm cream ivory ─────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(170deg, #FDFAF4 0%, #F9F4EA 25%, #F5EDD6 55%, #FAF6EE 80%, #FDFAF4 100%)',
        }}
      />

      {/* ── Soft warm centre bloom ────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(245,237,214,0.55) 0%, transparent 75%)',
        }}
      />

      {/* ── Very subtle paper grain ───────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'300\' height=\'300\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.75\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'300\' height=\'300\' filter=\'url(%23n)\' opacity=\'0.03\'/%3E%3C/svg%3E")',
          opacity: 1,
        }}
      />

      {/* ── Gold horizontal accent lines ─────────────────── */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(200,169,110,0.5) 25%, rgba(200,169,110,0.7) 50%, rgba(200,169,110,0.5) 75%, transparent 100%)' }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(200,169,110,0.4) 25%, rgba(200,169,110,0.6) 50%, rgba(200,169,110,0.4) 75%, transparent 100%)' }}
      />

      {/* ── gold ornament garland — top left ─────────────── */}
      <div
        className="absolute"
        style={{
          top:      '-40px',
          left:     '-60px',
          width:    '340px',
          height:   '200px',
          opacity:  0.13,
          transform: 'rotate(-15deg)',
          pointerEvents: 'none',
        }}
      >
        <img
          src="/images/background-designs.png"
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>

      {/* ── gold ornament garland — top right ────────────── */}
      <div
        className="absolute"
        style={{
          top:      '-40px',
          right:    '-60px',
          width:    '340px',
          height:   '200px',
          opacity:  0.13,
          transform: 'rotate(15deg) scaleX(-1)',
          pointerEvents: 'none',
        }}
      >
        <img
          src="/images/background-designs.png"
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>

      {/* ── gold ornament garland — bottom left ──────────── */}
      <div
        className="absolute"
        style={{
          bottom:  '-40px',
          left:    '-60px',
          width:   '340px',
          height:  '200px',
          opacity: 0.1,
          transform: 'rotate(15deg) scaleY(-1)',
          pointerEvents: 'none',
        }}
      >
        <img
          src="/images/background-designs.png"
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>

      {/* ── gold ornament garland — bottom right ─────────── */}
      <div
        className="absolute"
        style={{
          bottom:  '-40px',
          right:   '-60px',
          width:   '340px',
          height:  '200px',
          opacity: 0.1,
          transform: 'rotate(-15deg) scale(-1, -1)',
          pointerEvents: 'none',
        }}
      >
        <img
          src="/images/background-designs.png"
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>

      {/* ── Left-side vertical botanical corner ──────────── */}
      <svg
        className="absolute top-0 left-0"
        width="140"
        height="320"
        viewBox="0 0 140 320"
        fill="none"
        style={{ opacity: 0.15 }}
      >
        {/* Vertical stem */}
        <path d="M20,0 Q22,80 18,160 Q14,240 20,320" stroke="#C8A96E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* Left branches */}
        <path d="M19,60  Q2,50  4,35"   stroke="#C8A96E" strokeWidth="1"   fill="none" strokeLinecap="round" />
        <path d="M19,110 Q1,100 3,82"   stroke="#C8A96E" strokeWidth="1"   fill="none" strokeLinecap="round" />
        <path d="M18,165 Q2,155 4,138"  stroke="#C8A96E" strokeWidth="1"   fill="none" strokeLinecap="round" />
        <path d="M18,215 Q0,205 2,188"  stroke="#C8A96E" strokeWidth="1"   fill="none" strokeLinecap="round" />
        <path d="M19,265 Q2,255 4,238"  stroke="#C8A96E" strokeWidth="1"   fill="none" strokeLinecap="round" />
        {/* Right branches */}
        <path d="M20,85  Q48,72 50,55"  stroke="#C8A96E" strokeWidth="1"   fill="none" strokeLinecap="round" />
        <path d="M19,140 Q50,128 52,110" stroke="#C8A96E" strokeWidth="1"  fill="none" strokeLinecap="round" />
        <path d="M19,195 Q48,182 50,164" stroke="#C8A96E" strokeWidth="1"  fill="none" strokeLinecap="round" />
        <path d="M19,245 Q50,232 52,214" stroke="#C8A96E" strokeWidth="1"  fill="none" strokeLinecap="round" />
        {/* Leaf buds */}
        {[[4,35], [3,82], [4,138], [2,188], [4,238], [50,55], [52,110], [50,164], [52,214]].map(([lx, ly], i) => (
          <circle key={i} cx={lx} cy={ly} r="3" fill={i % 2 === 0 ? '#C8A96E' : '#C4867A'} opacity="0.7" />
        ))}
      </svg>

      {/* ── Right-side botanical (mirror) ────────────────── */}
      <svg
        className="absolute top-0 right-0"
        width="140"
        height="320"
        viewBox="0 0 140 320"
        fill="none"
        style={{ opacity: 0.15, transform: 'scaleX(-1)' }}
      >
        <path d="M20,0 Q22,80 18,160 Q14,240 20,320" stroke="#C8A96E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M19,60  Q2,50  4,35"   stroke="#C8A96E" strokeWidth="1"   fill="none" strokeLinecap="round" />
        <path d="M19,110 Q1,100 3,82"   stroke="#C8A96E" strokeWidth="1"   fill="none" strokeLinecap="round" />
        <path d="M18,165 Q2,155 4,138"  stroke="#C8A96E" strokeWidth="1"   fill="none" strokeLinecap="round" />
        <path d="M18,215 Q0,205 2,188"  stroke="#C8A96E" strokeWidth="1"   fill="none" strokeLinecap="round" />
        <path d="M19,265 Q2,255 4,238"  stroke="#C8A96E" strokeWidth="1"   fill="none" strokeLinecap="round" />
        <path d="M20,85  Q48,72 50,55"  stroke="#C8A96E" strokeWidth="1"   fill="none" strokeLinecap="round" />
        <path d="M19,140 Q50,128 52,110" stroke="#C8A96E" strokeWidth="1"  fill="none" strokeLinecap="round" />
        <path d="M19,195 Q48,182 50,164" stroke="#C8A96E" strokeWidth="1"  fill="none" strokeLinecap="round" />
        <path d="M19,245 Q50,232 52,214" stroke="#C8A96E" strokeWidth="1"  fill="none" strokeLinecap="round" />
        {[[4,35],[3,82],[4,138],[2,188],[4,238],[50,55],[52,110],[50,164],[52,214]].map(([lx,ly],i) => (
          <circle key={i} cx={lx} cy={ly} r="3" fill={i%2===0?'#C8A96E':'#C4867A'} opacity="0.7" />
        ))}
      </svg>

      {/* ── Top-centre floral garland SVG ────────────────── */}
      <svg
        className="absolute top-0 left-1/2"
        style={{ transform: 'translateX(-50%)', opacity: 0.14, width: 'min(500px, 80vw)', height: '60px' }}
        viewBox="0 0 500 60"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
      >
        <path d="M0,30 Q60,10 120,28 T240,25 T360,28 T480,25 T500,30" stroke="#C8A96E" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M0,40 Q60,20 120,38 T240,35 T360,38 T500,35" stroke="#C8A96E" strokeWidth="0.8" strokeLinecap="round" opacity="0.55" />
        {[60,130,198,266,334,402,470].map((x,i) => (
          <g key={i}>
            <circle cx={x} cy={i%2===0?26:32} r="4" fill={i%2===0?'#C8A96E':'#C4867A'} opacity="0.65" />
            <line x1={x} y1={i%2===0?30:36} x2={x} y2={i%2===0?44:50} stroke="#C8A96E" strokeWidth="0.7" opacity="0.4" />
            <circle cx={x} cy={i%2===0?46:52} r="2.5" fill="#C4867A" opacity="0.5" />
          </g>
        ))}
      </svg>

      {/* ── Bottom-centre garland (flip) ─────────────────── */}
      <svg
        className="absolute bottom-0 left-1/2"
        style={{ transform: 'translateX(-50%) scaleY(-1)', opacity: 0.12, width: 'min(500px, 80vw)', height: '60px' }}
        viewBox="0 0 500 60"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
      >
        <path d="M0,30 Q60,10 120,28 T240,25 T360,28 T480,25 T500,30" stroke="#C8A96E" strokeWidth="1.5" strokeLinecap="round" />
        {[60,180,300,420].map((x,i)=>(
          <circle key={i} cx={x} cy={26} r="4" fill="#C8A96E" opacity="0.6"/>
        ))}
      </svg>

      {/* ── Soft edge vignette ────────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 55%, rgba(220,200,170,0.12) 85%, rgba(200,175,140,0.2) 100%)',
        }}
      />
    </div>
  );
}