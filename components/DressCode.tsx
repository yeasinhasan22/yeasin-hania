'use client';

import { motion } from 'framer-motion';

export default function DressCode() {
  return (
    <div className="section-content w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl mx-auto px-4 md:px-6"
      >
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <p className="text-xs tracking-[0.4em] mb-3 uppercase" style={{ color: '#A07840', fontFamily: 'Inter, sans-serif' }}>
            What to Wear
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
            Dress Code
          </h2>
        </div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-3xl overflow-hidden relative"
        >
          {/* Background bloom */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full"
              style={{ background: '#C4867A', filter: 'blur(80px)', opacity: 0.06 }}
            />
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full"
              style={{ background: '#C8A96E', filter: 'blur(80px)', opacity: 0.06 }}
            />
          </div>

          {/* Two-column layout */}
          <div className="flex flex-col md:flex-row items-center gap-0 relative z-10">

            {/* Illustration — contained, no overflow */}
            <div className="w-full md:w-2/5 flex items-center justify-center p-6 md:p-8 shrink-0">
              <div className="w-full max-w-[200px] md:max-w-[240px]">
                <img
                  src="/images/dress-code-illustration.png"
                  alt="Dress Code Illustration"
                  style={{
                    width:      '100%',
                    height:     'auto',
                    maxHeight:  '280px',
                    objectFit:  'contain',
                    display:    'block',
                  }}
                />
              </div>
            </div>

            {/* Vertical divider (desktop) */}
            <div
              className="hidden md:block w-px self-stretch"
              style={{ background: 'linear-gradient(180deg, transparent, rgba(200,169,110,0.3) 20%, rgba(200,169,110,0.3) 80%, transparent)' }}
            />

            {/* Horizontal divider (mobile) */}
            <div
              className="md:hidden w-4/5 h-px mx-auto"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(200,169,110,0.5), transparent)' }}
            />

            {/* Text content */}
            <div className="flex-1 p-6 md:p-10 text-center md:text-left">
              <h3
                className="mb-3"
                style={{
                  fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
                  fontSize:   'clamp(1.6rem, 4vw, 2.5rem)',
                  fontWeight: 500,
                  color:      '#1A3A2A',
                  fontStyle:  'italic',
                }}
              >
                Black Tie / Formal
              </h3>

              <p
                className="text-base leading-relaxed mb-7"
                style={{ color: '#4A7A60', fontFamily: 'var(--font-inter)' }}
              >
                We kindly invite you to dress in your finest formal attire
                to join us on this very special day. Your elegance adds to
                the beauty of the occasion.
              </p>

              {/* Don't wear white notice */}
              <div
                className="inline-flex items-start gap-3 p-5 rounded-2xl w-full"
                style={{
                  background: 'rgba(245,237,214,0.6)',
                  border:     '1px solid rgba(200,169,110,0.3)',
                }}
              >
                <div className="flex-shrink-0 mt-0.5">
                  <svg width="20" height="20" viewBox="0 0 20 20">
                    <path
                      d="M10 2 L11.8 7.5 L17.6 7.5 L12.9 11 L14.7 16.5 L10 13 L5.3 16.5 L7.1 11 L2.4 7.5 L8.2 7.5 Z"
                      fill="#C8A96E"
                      opacity="0.85"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p
                    className="font-semibold text-sm mb-1"
                    style={{ color: '#1A3A2A', fontFamily: 'var(--font-inter)' }}
                  >
                    Please avoid wearing white or ivory
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: '#4A7A60', fontFamily: 'var(--font-inter)' }}
                  >
                    These shades are reserved for the bride ✨
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Corner accent dots */}
          {[['top-4 left-4', '#C8A96E'], ['top-4 right-4', '#C4867A'], ['bottom-4 left-4', '#C4867A'], ['bottom-4 right-4', '#C8A96E']].map(([pos, c], i) => (
            <div key={i} className={`absolute ${pos} w-2 h-2 rounded-full opacity-50`} style={{ background: c }} />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}