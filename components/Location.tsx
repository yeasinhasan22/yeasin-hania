'use client';

import { motion } from 'framer-motion';
import { BsPinMap, BsClock } from 'react-icons/bs';

export default function Location() {
  return (
    <div id="location" className="section-content w-full">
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
            Where to Find Us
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
            The Venue
          </h2>
        </div>

        {/* Location Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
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
            transition={{ delay: 0.4, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            className="flex justify-center mb-6"
          >
            <div
              className="p-4 rounded-full"
              style={{
                background:  'linear-gradient(135deg, #C8A96E 0%, #A07840 100%)',
                boxShadow:   '0 8px 30px rgba(200,169,110,0.35)',
              }}
            >
              <BsPinMap className="w-7 h-7 text-white" />
            </div>
          </motion.div>

          {/* Venue name */}
          <h3
            className="mb-2 relative z-10"
            style={{
              fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
              fontSize:   'clamp(1.6rem, 5vw, 2.8rem)',
              fontWeight: 500,
              color:      '#1A3A2A',
              fontStyle:  'italic',
            }}
          >
            Villa Montalcino
          </h3>

          {/* Address */}
          <p
            className="text-base md:text-lg mb-6 leading-relaxed relative z-10"
            style={{ color: '#4A7A60', fontFamily: 'var(--font-inter)' }}
          >
            Via Montalcino 123<br />
            Tuscany, Italy
          </p>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div style={{ width: 40, height: 1, background: 'linear-gradient(90deg, transparent, #C8A96E)' }} />
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#C8A96E', opacity: 0.7 }} />
            <div style={{ width: 40, height: 1, background: 'linear-gradient(90deg, #C8A96E, transparent)' }} />
          </div>

          {/* Time */}
          <div className="flex items-center justify-center gap-2 mb-8 relative z-10">
            <BsClock className="w-5 h-5" style={{ color: '#C8A96E' }} />
            <span
              className="font-semibold text-base"
              style={{ color: '#1A3A2A', fontFamily: 'var(--font-inter)' }}
            >
              From 5:00 PM to 2:00 AM
            </span>
          </div>

          {/* CTA */}
          <motion.a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-white font-semibold relative z-10"
            style={{
              background:  'linear-gradient(135deg, #C8A96E 0%, #A07840 100%)',
              fontFamily:  'var(--font-inter)',
              boxShadow:   '0 8px 25px rgba(200,169,110,0.35)',
            }}
            whileHover={{ scale: 1.05, boxShadow: '0 12px 35px rgba(200,169,110,0.45)' }}
            whileTap={{ scale: 0.95 }}
          >
            <BsPinMap className="w-4 h-4" />
            Open in Google Maps
          </motion.a>

          {/* Corner dots */}
          {[
            ['top-5 left-5',    '#C8A96E'],
            ['top-5 right-5',   '#C4867A'],
            ['bottom-5 left-5', '#C4867A'],
            ['bottom-5 right-5','#C8A96E'],
          ].map(([pos, c], i) => (
            <div key={i} className={`absolute ${pos} w-2 h-2 rounded-full opacity-50`} style={{ background: c }} />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}