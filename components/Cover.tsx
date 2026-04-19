'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface CoverProps {
  isOpen: boolean;
  onOpen: () => void;
}

/* ─── Thin gold border SVG frame ────────────────────────── */
function GoldFrame() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 400 600"
      preserveAspectRatio="none"
    >
      {/* Outer border */}
      <rect x="10" y="10" width="380" height="580" fill="none" stroke="#C8A96E" strokeWidth="1" opacity="0.6" />
      {/* Inner border */}
      <rect x="18" y="18" width="364" height="564" fill="none" stroke="#C8A96E" strokeWidth="0.5" opacity="0.35" />
      {/* Corner ornaments */}
      {[
        [10, 10, 0],
        [390, 10, 90],
        [390, 590, 180],
        [10, 590, 270],
      ].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y})`}>
          <line x1={x} y1={y} x2={x + 30} y2={y}  stroke="#C8A96E" strokeWidth="2" opacity="0.8" />
          <line x1={x} y1={y} x2={x}       y2={y + 30} stroke="#C8A96E" strokeWidth="2" opacity="0.8" />
          <circle cx={x} cy={y} r="3" fill="#C8A96E" opacity="0.9" />
        </g>
      ))}
    </svg>
  );
}

/* ─── Gentle floating petals ─────────────────────────────── */
const PETALS = [
  { left: '8%',  top: '15%', d: 0,   dur: 5.5, color: '#C8A96E', size: 6 },
  { left: '88%', top: '12%', d: 0.5, dur: 6.2, color: '#C4867A', size: 5 },
  { left: '18%', top: '78%', d: 1.0, dur: 5.0, color: '#D4BA88', size: 4 },
  { left: '82%', top: '82%', d: 1.5, dur: 6.5, color: '#C4867A', size: 6 },
  { left: '50%', top:  '8%', d: 2.0, dur: 5.8, color: '#C8A96E', size: 5 },
  { left:  '5%', top: '50%', d: 2.5, dur: 6.0, color: '#C4867A', size: 4 },
  { left: '93%', top: '48%', d: 3.0, dur: 5.3, color: '#D4BA88', size: 5 },
  { left: '30%', top: '92%', d: 3.5, dur: 6.8, color: '#C8A96E', size: 4 },
  { left: '70%', top: '90%', d: 1.8, dur: 5.6, color: '#C4867A', size: 5 },
];

export default function Cover({ isOpen, onOpen }: CoverProps) {
  const [phase, setPhase] = useState<'idle' | 'opening' | 'done'>('idle');

  const handleOpen = () => {
    if (phase !== 'idle') return;
    setPhase('opening');
    // Give the door animation time, then reveal main content
    setTimeout(() => {
      setPhase('done');
      onOpen();
    }, 1600);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="cover"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          style={{
            background:
              'linear-gradient(160deg, #0E2218 0%, #1A3A2A 30%, #1E4030 60%, #0E2218 100%)',
          }}
          initial={{ opacity: 1 }}
          exit={{
            y:          '-100%',
            opacity:    0,
            transition: { duration: 1.0, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* ── Radial golden glow behind content ─────── */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 70% 65% at 50% 48%, rgba(200,169,110,0.18) 0%, rgba(200,169,110,0.06) 45%, transparent 75%)',
            }}
          />

          {/* ── Subtle dot grid pattern ────────────────── */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(200,169,110,0.12) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
              opacity: 0.6,
            }}
          />

          {/* ── Floating petals ────────────────────────── */}
          {PETALS.map((p, i) => (
            <motion.div
              key={i}
              className="absolute pointer-events-none"
              style={{ left: p.left, top: p.top }}
              animate={{
                y:       [0, -18, 0],
                rotate:  [0, 180, 360],
                opacity: [0.25, 0.55, 0.25],
              }}
              transition={{ duration: p.dur, repeat: Infinity, delay: p.d, ease: 'easeInOut' }}
            >
              <svg width={p.size * 2} height={p.size * 2}>
                <ellipse
                  cx={p.size}
                  cy={p.size}
                  rx={p.size}
                  ry={p.size * 0.55}
                  fill={p.color}
                />
              </svg>
            </motion.div>
          ))}

          {/* ── Main invitation card ──────────────────── */}
          <motion.div
            className="relative z-10 flex flex-col items-center text-center"
            style={{
              width:     'min(92vw, 440px)',
              minHeight: 'min(95vh, 680px)',
              maxHeight: '95vh',
            }}
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Gold frame SVG */}
            <GoldFrame />

            {/* Card interior */}
            <div
              className="relative w-full flex flex-col items-center px-8 py-8 overflow-hidden"
              style={{ minHeight: 'min(95vh, 680px)' }}
            >

              {/* ── Names — top, always visible ─────── */}
              <motion.p
                className="text-xs tracking-[0.45em] mb-3 uppercase"
                style={{ color: '#C8A96E', fontFamily: 'Inter, sans-serif', opacity: 0.8 }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 0.8, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                Wedding Invitation
              </motion.p>

              <motion.h1
                className="leading-tight mb-1"
                style={{
                  fontFamily:    'var(--font-cormorant), Cormorant Garamond, serif',
                  fontSize:      'clamp(1.9rem, 7vw, 3.2rem)',
                  fontWeight:    400,
                  color:         '#F5EDD6',
                  letterSpacing: '0.03em',
                  fontStyle:     'italic',
                }}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85, duration: 0.9 }}
              >
                Yeasin Hasan
              </motion.h1>

              <motion.p
                style={{
                  fontFamily: 'var(--font-playfair), Playfair Display, serif',
                  color:      '#C8A96E',
                  fontSize:   'clamp(1.3rem, 5vw, 2rem)',
                  fontWeight: 400,
                  lineHeight: 1,
                  marginBottom: '0.1rem',
                }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.0, duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
              >
                &amp;
              </motion.p>

              <motion.h1
                className="leading-tight mb-5"
                style={{
                  fontFamily:    'var(--font-cormorant), Cormorant Garamond, serif',
                  fontSize:      'clamp(1.9rem, 7vw, 3.2rem)',
                  fontWeight:    400,
                  color:         '#F5EDD6',
                  letterSpacing: '0.03em',
                  fontStyle:     'italic',
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.9 }}
              >
                Hania Amir
              </motion.h1>

              {/* ── ARCH IMAGE (the door) ─────────────── */}
              <motion.div
                className="relative flex items-center justify-center w-full"
                style={{ flex: 1, maxHeight: '340px', minHeight: '220px' }}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.25, duration: 1.0, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {/* Left door panel — animates open */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
                  animate={
                    phase === 'opening'
                      ? { rotateY: -85, transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }
                      : {}
                  }
                >
                  <img
                    src="/images/Cover-image.png"
                    alt="Wedding arch"
                    style={{
                      width:     '100%',
                      height:    '100%',
                      maxWidth:  '260px',
                      maxHeight: '340px',
                      objectFit: 'contain',
                      display:   'block',
                      filter:    'drop-shadow(0 20px 40px rgba(0,0,0,0.5))',
                    }}
                  />
                </motion.div>

                {/* Right door panel — animates open (mirrors) */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
                  animate={
                    phase === 'opening'
                      ? { rotateY: 85, opacity: 0, transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1], opacity: { delay: 0.4 } } }
                      : {}
                  }
                >
                  <img
                    src="/images/Cover-image.png"
                    alt=""
                    style={{
                      width:     '100%',
                      height:    '100%',
                      maxWidth:  '260px',
                      maxHeight: '340px',
                      objectFit: 'contain',
                      display:   'block',
                      transform: 'scaleX(-1)',
                      opacity:   0,
                    }}
                  />
                </motion.div>
              </motion.div>

              {/* ── Date & location ──────────────────── */}
              <motion.div
                className="mt-4 mb-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.8 }}
              >
                <p
                  className="text-sm tracking-[0.25em] mb-1 uppercase"
                  style={{ color: '#D4BA88', fontFamily: 'Inter, sans-serif' }}
                >
                  September 18, 2027
                </p>
                <p
                  className="text-xs tracking-[0.2em] uppercase"
                  style={{ color: 'rgba(212,186,136,0.65)', fontFamily: 'Inter, sans-serif' }}
                >
                  Tuscany, Italy
                </p>
              </motion.div>

              {/* ── Gold rule ────────────────────────── */}
              <motion.div
                className="flex items-center gap-3 mb-5 w-full max-w-xs"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ delay: 1.65, duration: 0.7, ease: 'easeOut' }}
              >
                <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, #C8A96E)' }} />
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#C8A96E' }} />
                <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, #C8A96E, transparent)' }} />
              </motion.div>

              {/* ── CTA button ───────────────────────── */}
              <motion.button
                onClick={handleOpen}
                disabled={phase !== 'idle'}
                className="relative overflow-hidden rounded-full px-8 py-3 text-sm font-semibold tracking-widest uppercase"
                style={{
                  background:   'linear-gradient(135deg, #C8A96E 0%, #A07840 100%)',
                  color:        '#1A3A2A',
                  fontFamily:   'Inter, sans-serif',
                  boxShadow:    '0 8px 32px rgba(200,169,110,0.45)',
                  border:       '1px solid rgba(200,169,110,0.5)',
                  letterSpacing: '0.15em',
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, duration: 0.7 }}
                whileHover={{ scale: 1.05, boxShadow: '0 12px 40px rgba(200,169,110,0.6)' }}
                whileTap={{ scale: 0.96 }}
              >
                {/* Shimmer sweep on hover */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%)',
                    backgroundSize: '200% 100%',
                    backgroundPosition: '-200% center',
                  }}
                  whileHover={{
                    backgroundPosition: '200% center',
                    transition: { duration: 0.6, ease: 'easeInOut' },
                  }}
                />
                {phase === 'opening' ? 'Opening…' : 'Open Invitation ✦'}
              </motion.button>

              {/* ── Pulsing hint text ─────────────────── */}
              <motion.p
                className="mt-3 text-xs tracking-widest uppercase"
                style={{ color: 'rgba(200,169,110,0.5)', fontFamily: 'Inter, sans-serif' }}
                animate={{ opacity: [0.4, 0.9, 0.4] }}
                transition={{ duration: 2.8, repeat: Infinity, delay: 2.2 }}
                initial={{ opacity: 0 }}
              >
                click to open
              </motion.p>

            </div>{/* card interior */}
          </motion.div>{/* main card */}
        </motion.div>
      )}
    </AnimatePresence>
  );
}