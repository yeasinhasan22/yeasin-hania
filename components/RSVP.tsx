'use client';

import { motion } from 'framer-motion';
import { BsEnvelope } from 'react-icons/bs';

export default function RSVP() {
  return (
    <div id="rsvp" className="section-content w-full">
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
            Will You Join Us?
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
            RSVP
          </h2>
          <p
            className="mt-2"
            style={{ color: '#4A7A60', fontFamily: 'var(--font-cormorant), serif', fontStyle: 'italic', fontSize: '1.1rem' }}
          >
            We hope you can make it
          </p>
        </div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
        >
          {/* Background blooms */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full"
              style={{ background: '#C4867A', filter: 'blur(80px)', opacity: 0.06 }}
            />
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full"
              style={{ background: '#C8A96E', filter: 'blur(80px)', opacity: 0.06 }}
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
                background: 'linear-gradient(135deg, #C4867A 0%, #A06060 100%)',
                boxShadow:  '0 8px 30px rgba(196,134,122,0.35)',
              }}
            >
              <BsEnvelope className="w-7 h-7 text-white" />
            </div>
          </motion.div>

          {/* Deadline */}
          <h3
            className="mb-3 relative z-10"
            style={{
              fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
              fontSize:   'clamp(1.4rem, 4vw, 2.2rem)',
              fontWeight: 500,
              color:      '#1A3A2A',
              fontStyle:  'italic',
            }}
          >
            Please respond by August 18, 2027
          </h3>
          <p
            className="text-base leading-relaxed mb-8 relative z-10"
            style={{ color: '#4A7A60', fontFamily: 'var(--font-inter)' }}
          >
            We look forward to celebrating with you! Please let us know
            if you&apos;ll be joining us on our special day.
          </p>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div style={{ width: 40, height: 1, background: 'linear-gradient(90deg, transparent, #C8A96E)' }} />
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#C8A96E', opacity: 0.7 }} />
            <div style={{ width: 40, height: 1, background: 'linear-gradient(90deg, #C8A96E, transparent)' }} />
          </div>

          {/* Contact info */}
          <div className="space-y-4 mb-8 relative z-10">
            {[
              { label: 'Email', value: 'rsvp@yeasinandhania.wedding', href: 'mailto:rsvp@yeasinandhania.wedding' },
              { label: 'Phone', value: '+880 123 456 7890',            href: 'tel:+8801234567890' },
            ].map((item, i) => (
              <div key={i}>
                <p
                  className="text-xs font-semibold mb-1 tracking-wider uppercase"
                  style={{ color: '#A07840', fontFamily: 'var(--font-inter)' }}
                >
                  {item.label}
                </p>
                <a
                  href={item.href}
                  className="text-base hover:opacity-70 transition-opacity"
                  style={{ color: '#1A3A2A', fontFamily: 'var(--font-inter)' }}
                >
                  {item.value}
                </a>
              </div>
            ))}
          </div>

          {/* CTA */}
          <motion.a
            href="mailto:rsvp@yeasinandhania.wedding"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-semibold relative z-10"
            style={{
              background: 'linear-gradient(135deg, #C8A96E 0%, #A07840 100%)',
              fontFamily: 'var(--font-inter)',
              boxShadow:  '0 8px 30px rgba(200,169,110,0.4)',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <BsEnvelope className="w-4 h-4" />
            RSVP Now
          </motion.a>

          {/* Corner dots */}
          {[['top-4 left-4', '#C8A96E'], ['top-4 right-4', '#C4867A'], ['bottom-4 left-4', '#C4867A'], ['bottom-4 right-4', '#C8A96E']].map(([pos, c], i) => (
            <div key={i} className={`absolute ${pos} w-2 h-2 rounded-full opacity-50`} style={{ background: c }} />
          ))}
        </motion.div>

        <motion.p
          className="text-center mt-8 text-base"
          style={{
            color:      '#4A7A60',
            fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
            fontStyle:  'italic',
            fontSize:   '1.1rem',
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          Thank you for being part of our beautiful story 💛
        </motion.p>
      </motion.div>
    </div>
  );
}