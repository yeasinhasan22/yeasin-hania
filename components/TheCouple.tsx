'use client';

import { motion } from 'framer-motion';

export default function TheCouple() {
  return (
    <div id="couple" className="section-content w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-6xl mx-auto px-4 md:px-6"
      >
        {/* ── Section Header ─────────────────────────────── */}
        <div className="text-center mb-12 md:mb-16">
          <p
            className="text-xs tracking-[0.4em] mb-3 uppercase"
            style={{ color: '#A07840', fontFamily: 'Inter, sans-serif' }}
          >
            Meet
          </p>
          <h2
            className="leading-tight mb-4"
            style={{
              fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
              fontSize:   'clamp(2.2rem, 6vw, 4.5rem)',
              fontWeight: 400,
              color:      '#1A3A2A',
              fontStyle:  'italic',
            }}
          >
            The Happy Couple
          </h2>
          <p
            style={{
              color:      '#4A7A60',
              fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
              fontSize:   '1.15rem',
              fontStyle:  'italic',
            }}
          >
            Two hearts, one love story
          </p>
        </div>

        {/* ── Couple Cards ───────────────────────────────── */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-8 relative">

          {/* Center vector decoration between cards */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex flex-col items-center z-10 pointer-events-none opacity-40">
            <svg width="24" height="60" viewBox="0 0 24 60" fill="none">
              <path d="M12 0 L12 60" stroke="#C8A96E" strokeWidth="1" strokeDasharray="4 4" />
              <path d="M12 30 L4 20 L12 10 L20 20 Z" fill="#C8A96E" />
              <path d="M12 30 L4 40 L12 50 L20 40 Z" fill="#C8A96E" />
            </svg>
          </div>

          {/* Groom Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass-card rounded-3xl p-8 md:p-10 text-center group"
            whileHover={{ y: -4, transition: { duration: 0.3 } }}
          >
            {/* Portrait */}
            <div className="relative flex justify-center mb-6">
              {/* Gold ring */}
              <div
                className="w-36 h-36 md:w-44 md:h-44 rounded-full flex items-center justify-center relative"
                style={{
                  background: 'linear-gradient(135deg, #D4BA88 0%, #C8A96E 50%, #A07840 100%)',
                  padding:    3,
                }}
              >
                <div
                  className="w-full h-full rounded-full flex items-center justify-center overflow-hidden"
                  style={{ background: '#F5EDD6' }}
                >
                  <img
                    src="/images/yeasin-hasan.jpeg"
                    alt="Yeasin Hasan"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              {/* Crown accent */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <svg width="28" height="18" viewBox="0 0 28 18">
                  <path d="M2,16 L4,6 L10,12 L14,2 L18,12 L24,6 L26,16 Z" fill="#C8A96E" opacity="0.8" />
                </svg>
              </div>
            </div>

            <h3
              className="mb-1"
              style={{
                fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
                fontSize:   '1.9rem',
                fontWeight: 500,
                color:      '#1A3A2A',
                fontStyle:  'italic',
              }}
            >
              Yeasin Hasan
            </h3>
            <p
              className="text-xs tracking-[0.3em] mb-4 uppercase"
              style={{ color: '#C8A96E', fontFamily: 'Inter, sans-serif' }}
            >
              The Groom
            </p>

            <p
              className="text-sm md:text-base leading-relaxed mb-6"
              style={{ color: '#4A7A60', fontFamily: 'var(--font-inter)' }}
            >
              A visionary soul with a passion for adventure and creativity.
              Yeasin brings warmth, laughter, and boundless joy to everyone around him.
            </p>

            {/* Fun facts */}
            <div className="space-y-2.5 text-left">
              {[
                'Adventurer & nature lover',
                'Tech enthusiast & innovator',
                'Coffee & good conversation',
              ].map((fact, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div
                    className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(200,169,110,0.15)', border: '1px solid rgba(200,169,110,0.4)' }}
                  >
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#C8A96E' }} />
                  </div>
                  <span className="text-sm" style={{ color: '#4A7A60', fontFamily: 'var(--font-inter)' }}>
                    {fact}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bride Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="glass-card rounded-3xl p-8 md:p-10 text-center group"
            whileHover={{ y: -4, transition: { duration: 0.3 } }}
          >
            {/* Portrait */}
            <div className="relative flex justify-center mb-6">
              {/* Rose gold ring */}
              <div
                className="w-36 h-36 md:w-44 md:h-44 rounded-full flex items-center justify-center relative"
                style={{
                  background: 'linear-gradient(135deg, #D4A09A 0%, #C4867A 50%, #A06060 100%)',
                  padding:    3,
                }}
              >
                <div
                  className="w-full h-full rounded-full flex items-center justify-center overflow-hidden"
                  style={{ background: '#FBF0EE' }}
                >
                  <img
                    src="/images/hanir-amir.png"
                    alt="Hania Amir"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              {/* Crown accent */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <svg width="28" height="18" viewBox="0 0 28 18">
                  <path d="M2,16 L4,6 L10,12 L14,2 L18,12 L24,6 L26,16 Z" fill="#C4867A" opacity="0.8" />
                </svg>
              </div>
            </div>

            <h3
              className="mb-1"
              style={{
                fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
                fontSize:   '1.9rem',
                fontWeight: 500,
                color:      '#1A3A2A',
                fontStyle:  'italic',
              }}
            >
              Hania Amir
            </h3>
            <p
              className="text-xs tracking-[0.3em] mb-4 uppercase"
              style={{ color: '#C4867A', fontFamily: 'Inter, sans-serif' }}
            >
              The Bride
            </p>

            <p
              className="text-sm md:text-base leading-relaxed mb-6"
              style={{ color: '#4A7A60', fontFamily: 'var(--font-inter)' }}
            >
              A radiant creative spirit with a love for art, beauty, and heartfelt
              moments. Hania lights up every room with her grace and genuine warmth.
            </p>

            {/* Fun facts */}
            <div className="space-y-2.5 text-left">
              {[
                'Artist & creative visionary',
                'Music & poetry enthusiast',
                'Kindness in every gesture',
              ].map((fact, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div
                    className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(196,134,122,0.15)', border: '1px solid rgba(196,134,122,0.4)' }}
                  >
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#C4867A' }} />
                  </div>
                  <span className="text-sm" style={{ color: '#4A7A60', fontFamily: 'var(--font-inter)' }}>
                    {fact}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Love Story ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="glass-card rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
        >
          {/* Soft background bloom */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(200,169,110,0.07) 0%, transparent 70%)',
            }}
          />

          {/* Quote marks */}
          <div
            className="absolute top-4 left-6 text-6xl leading-none pointer-events-none"
            style={{ color: '#C8A96E', opacity: 0.2, fontFamily: 'Georgia, serif' }}
          >
            "
          </div>
          <div
            className="absolute bottom-4 right-6 text-6xl leading-none pointer-events-none"
            style={{ color: '#C8A96E', opacity: 0.2, fontFamily: 'Georgia, serif', transform: 'rotate(180deg)' }}
          >
            "
          </div>

          <h3
            className="mb-6 relative z-10"
            style={{
              fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
              fontSize:   'clamp(1.5rem, 4vw, 2.5rem)',
              fontWeight: 500,
              color:      '#1A3A2A',
              fontStyle:  'italic',
            }}
          >
            Our Love Story
          </h3>
          <p
            className="text-base md:text-lg leading-relaxed max-w-3xl mx-auto relative z-10"
            style={{
              color:      '#4A7A60',
              fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
              fontSize:   '1.2rem',
              fontStyle:  'italic',
            }}
          >
            We met on a beautiful day when the world seemed to pause just for us.
            Through shared adventures, quiet sunsets, and countless laughs, our love
            only grew deeper. Now, with hearts full of gratitude and joy, we can&apos;t
            wait to begin this beautiful new chapter — surrounded by the people who
            mean the most to us.
          </p>

          {/* Bottom ornament */}
          <div className="flex justify-center gap-2 mt-8 relative z-10">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="rounded-full"
                style={{
                  width:      i === 2 ? 8 : 5,
                  height:     i === 2 ? 8 : 5,
                  background: i % 2 === 0 ? '#C8A96E' : '#C4867A',
                  opacity:    0.7,
                }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}