'use client';

import { motion } from 'framer-motion';
import { BsGift } from 'react-icons/bs';

export default function Gifts() {
  return (
    <div className="section-content w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-3xl mx-auto px-4 md:px-6"
      >
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <p className="text-xs tracking-[0.4em] mb-3 uppercase" style={{ color: '#A07840', fontFamily: 'Inter, sans-serif' }}>
            Thoughtful Gestures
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
            Gifts
          </h2>
        </div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Background blooms */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-48 h-48 rounded-full"
              style={{ background: '#C8A96E', filter: 'blur(80px)', opacity: 0.06 }}
            />
            <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full"
              style={{ background: '#C4867A', filter: 'blur(80px)', opacity: 0.06 }}
            />
          </div>

          {/* Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            className="flex justify-center mb-7 relative z-10"
          >
            <div
              className="p-4 rounded-full"
              style={{
                background: 'linear-gradient(135deg, #C8A96E 0%, #A07840 100%)',
                boxShadow:  '0 8px 30px rgba(200,169,110,0.35)',
              }}
            >
              <BsGift className="w-7 h-7 text-white" />
            </div>
          </motion.div>

          {/* Main message */}
          <div className="text-center mb-8 relative z-10">
            <h3
              className="mb-3"
              style={{
                fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
                fontSize:   'clamp(1.5rem, 4vw, 2.3rem)',
                fontWeight: 500,
                color:      '#1A3A2A',
                fontStyle:  'italic',
              }}
            >
              Your presence is our greatest gift
            </h3>
            <p
              className="text-base leading-relaxed max-w-lg mx-auto"
              style={{ color: '#4A7A60', fontFamily: 'var(--font-inter)' }}
            >
              For those who wish to give a little something extra, we would be
              truly grateful for contributions in the following ways:
            </p>
          </div>

          {/* Gift options */}
          <div className="grid md:grid-cols-2 gap-4 relative z-10">
            {[
              {
                title: 'Honeymoon Fund',
                desc:  'Help us create beautiful memories on our dream honeymoon',
                icon:  '🌍',
                border: '#C8A96E',
              },
              {
                title: 'Gift Registry',
                desc:  'Browse our curated wishlist at selected stores',
                icon:  '🎁',
                border: '#C4867A',
              },
            ].map((opt, i) => (
              <div
                key={i}
                className="rounded-2xl p-5"
                style={{
                  background:  'rgba(245,237,214,0.5)',
                  border:      `1px solid rgba(200,169,110,0.3)`,
                  borderLeft:  `3px solid ${opt.border}`,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span style={{ fontSize: '1.2rem' }}>{opt.icon}</span>
                  <h4
                    style={{
                      fontFamily: 'var(--font-playfair), Playfair Display, serif',
                      fontSize:   '1.1rem',
                      fontWeight: 600,
                      color:      '#1A3A2A',
                    }}
                  >
                    {opt.title}
                  </h4>
                </div>
                <p className="text-sm" style={{ color: '#4A7A60', fontFamily: 'var(--font-inter)' }}>
                  {opt.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Corner dots */}
          {[['top-4 left-4', '#C8A96E'], ['top-4 right-4', '#C4867A'], ['bottom-4 left-4', '#C4867A'], ['bottom-4 right-4', '#C8A96E']].map(([pos, c], i) => (
            <div key={i} className={`absolute ${pos} w-2 h-2 rounded-full opacity-50`} style={{ background: c }} />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}