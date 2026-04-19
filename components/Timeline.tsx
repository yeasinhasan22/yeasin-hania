'use client';

import { motion } from 'framer-motion';

interface TimelineEvent {
  time:        string;
  title:       string;
  description: string;
  icon:        string;
}

const events: TimelineEvent[] = [
  { time: '17:00', title: 'Arrival & Welcome Drinks',  description: 'Reception and welcome cocktails — enjoy the golden hour',   icon: '🥂' },
  { time: '17:30', title: 'The Ceremony',              description: 'The most magical moment of our lives together',               icon: '💍' },
  { time: '18:30', title: 'Cocktail Hour & Dinner',   description: 'Al fresco dining under the stars with loved ones',            icon: '🌹' },
  { time: '20:00', title: 'Dancing & Celebration',    description: 'Let us dance the night away in pure joy',                     icon: '✨' },
  { time: '23:00', title: 'Last Dance & Farewell',    description: 'A magical close to a perfect evening — until we meet again', icon: '🌙' },
];

export default function Timeline() {
  return (
    <div id="timeline" className="section-content w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl mx-auto px-4 md:px-6"
      >
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-xs tracking-[0.4em] mb-3 uppercase" style={{ color: '#A07840', fontFamily: 'Inter, sans-serif' }}>
            Schedule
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
            Order of the Day
          </h2>
          <p
            className="mt-2 text-base"
            style={{ color: '#4A7A60', fontFamily: 'var(--font-cormorant), serif', fontStyle: 'italic', fontSize: '1.1rem' }}
          >
            A day crafted with love, just for you
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical gradient line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-px"
            style={{ background: 'linear-gradient(180deg, transparent, #C8A96E 15%, #C4867A 50%, #C8A96E 85%, transparent)' }}
          />

          <div className="space-y-8 md:space-y-10">
            {events.map((event, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-center gap-5 md:gap-0 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}
                >
                  {/* ── Card (desktop: half-width, mobile: full) ── */}
                  <div className={`flex-1 md:max-w-[calc(50%-2.5rem)] ${isEven ? 'md:pr-10' : 'md:pl-10'} pl-8 md:pl-0`}>
                    <motion.div
                      className="glass-card rounded-2xl p-5 md:p-6 group relative overflow-hidden"
                      whileHover={{ y: -2, transition: { duration: 0.2 } }}
                    >
                      {/* Hover shimmer */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl"
                        style={{ background: 'linear-gradient(135deg, rgba(200,169,110,0.06) 0%, rgba(196,134,122,0.06) 100%)' }}
                      />

                      {/* Time badge */}
                      <div className="flex items-center gap-2 mb-2">
                        <span style={{ fontSize: '1.1rem' }}>{event.icon}</span>
                        <span
                          className="text-xs tracking-widest uppercase font-semibold"
                          style={{ color: '#C8A96E', fontFamily: 'Inter, sans-serif' }}
                        >
                          {event.time}
                        </span>
                      </div>

                      <h3
                        className="mb-1.5"
                        style={{
                          fontFamily: 'var(--font-playfair), Playfair Display, serif',
                          fontSize:   '1.15rem',
                          fontWeight: 600,
                          color:      '#1A3A2A',
                        }}
                      >
                        {event.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: '#4A7A60', fontFamily: 'var(--font-inter)' }}
                      >
                        {event.description}
                      </p>

                      {/* Bottom accent */}
                      <div
                        className="absolute bottom-0 left-4 right-4 h-px"
                        style={{ background: 'linear-gradient(90deg, transparent, rgba(200,169,110,0.4), transparent)' }}
                      />
                    </motion.div>
                  </div>

                  {/* ── Center dot ────────────────────────────── */}
                  <div
                    className="absolute left-6 md:left-1/2 md:-translate-x-1/2 z-10 flex items-center justify-center"
                    style={{
                      width:        20,
                      height:       20,
                      borderRadius: '50%',
                      background:   index % 2 === 0
                        ? 'linear-gradient(135deg, #C8A96E, #A07840)'
                        : 'linear-gradient(135deg, #C4867A, #A06060)',
                      border:       '3px solid #FDFAF4',
                      boxShadow:    '0 0 0 3px rgba(200,169,110,0.25)',
                    }}
                  />

                  {/* ── Empty spacer for desktop alternating ─── */}
                  <div className="hidden md:block flex-1 md:max-w-[calc(50%-2.5rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}