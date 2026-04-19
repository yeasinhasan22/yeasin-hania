'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Countdown() {
  const weddingDate = new Date('2027-09-18T17:00:00');
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = weddingDate.getTime() - Date.now();
      if (diff > 0) {
        setTimeLeft({
          days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: 'Days',    value: timeLeft.days    },
    { label: 'Hours',   value: timeLeft.hours   },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div id="countdown" className="section-content w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-5xl mx-auto px-4 md:px-6"
      >
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <p className="text-xs tracking-[0.4em] mb-3 uppercase" style={{ color: '#A07840', fontFamily: 'Inter, sans-serif' }}>
            Counting Down
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
              fontSize:   'clamp(2rem, 6vw, 4rem)',
              fontWeight: 400,
              color:      '#1A3A2A',
              fontStyle:  'italic',
            }}
          >
            Until We Say &ldquo;I Do&rdquo;
          </h2>
        </div>

        {/* Countdown Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 w-full">
          {units.map((unit, index) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              <div
                className="glass-card rounded-2xl p-5 md:p-7 text-center relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(253,250,244,0.85) 0%, rgba(245,237,214,0.7) 100%)',
                }}
              >
                {/* Decorative glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'radial-gradient(ellipse at center, rgba(200,169,110,0.1) 0%, transparent 70%)' }}
                />

                {/* Top-right accent dot */}
                <div
                  className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full"
                  style={{ background: '#C8A96E', opacity: 0.5 }}
                />

                {/* Number */}
                <motion.div
                  className="relative z-10 mb-1 leading-none font-bold"
                  style={{
                    fontFamily:              'var(--font-playfair), Playfair Display, serif',
                    fontSize:                'clamp(2.5rem, 8vw, 4.5rem)',
                    background:              'linear-gradient(135deg, #C8A96E 0%, #A07840 100%)',
                    WebkitBackgroundClip:    'text',
                    WebkitTextFillColor:     'transparent',
                    backgroundClip:          'text',
                  }}
                  animate={unit.label === 'Seconds' ? { scale: [1, 1.04, 1] } : {}}
                  transition={unit.label === 'Seconds' ? { duration: 1, repeat: Infinity, ease: 'easeInOut' } : {}}
                >
                  {String(unit.value).padStart(2, '0')}
                </motion.div>

                {/* Label */}
                <div
                  className="text-xs tracking-widest uppercase relative z-10"
                  style={{ color: '#4A7A60', fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
                >
                  {unit.label}
                </div>

                {/* Bottom gold rule */}
                <div
                  className="absolute bottom-0 left-4 right-4 h-px"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(200,169,110,0.5), transparent)' }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Wedding date note */}
        <motion.p
          className="text-center mt-8 text-sm tracking-widest uppercase"
          style={{ color: '#A07840', fontFamily: 'Inter, sans-serif' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          September 18, 2027 — 5:00 PM
        </motion.p>
      </motion.div>
    </div>
  );
}