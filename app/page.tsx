'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Cover from '@/components/Cover';
import Countdown from '@/components/Countdown';
import Timeline from '@/components/Timeline';
import Location from '@/components/Location';
import DressCode from '@/components/DressCode';
import Gifts from '@/components/Gifts';
import RSVP from '@/components/RSVP';
import PhotoGallery from '@/components/PhotoGallery';
import MusicPlayer from '@/components/MusicPlayer';
import TheCouple from '@/components/TheCouple';
import Wishes from '@/components/Wishes';
import ScrollToTop from '@/components/ScrollToTop';
import Navigation from '@/components/Navigation';
import GSAPAnimations from '@/components/GSAPAnimations';
import DecorativeBackground from '@/components/DecorativeBackground';
import PNGDecorations from '@/components/PNGDecorations';

/* ── Elegant section divider ─────────────────────────── */
function SectionDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-4 w-full max-w-4xl mx-auto px-6">
      <div
        className="h-px flex-1 max-w-24"
        style={{ background: 'linear-gradient(90deg, transparent, #C8A96E)' }}
      />
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3 L13.5 8.5 L19 8.5 L14.5 11.5 L16 17 L12 14 L8 17 L9.5 11.5 L5 8.5 L10.5 8.5 Z"
          fill="#C8A96E"
          opacity="0.7"
        />
      </svg>
      <div
        className="h-px flex-1 max-w-24"
        style={{ background: 'linear-gradient(90deg, #C8A96E, transparent)' }}
      />
    </div>
  );
}

export default function Home() {
  const [isCoverOpen, setIsCoverOpen] = useState(false);

  return (
    <div className="min-h-screen w-full" style={{ background: 'transparent' }}>
      {/* Decorative Background */}
      <DecorativeBackground />

      {/* PNG Decorations */}
      <PNGDecorations />

      {/* GSAP Animations */}
      <GSAPAnimations />

      {/* Cover */}
      <Cover isOpen={isCoverOpen} onOpen={() => setIsCoverOpen(true)} />

      {/* Main Content */}
      {isCoverOpen && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="relative w-full max-w-full mx-auto"
        >
          {/* ── Hero Section ───────────────────────────── */}
          <section
            id="hero"
            className="section-hero flex items-center justify-center text-center w-full"
          >
            <div className="w-full max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.9 }}
              >
                {/* Eyebrow */}
                <p
                  className="text-xs md:text-sm tracking-[0.45em] mb-5 uppercase"
                  style={{ color: '#A07840', fontFamily: 'Inter, sans-serif' }}
                >
                  Save the Date
                </p>

                {/* Names */}
                <h1
                  className="leading-none mb-3"
                  style={{
                    fontFamily:    'var(--font-cormorant), Cormorant Garamond, serif',
                    fontSize:      'clamp(2.8rem, 9vw, 7rem)',
                    fontWeight:    300,
                    color:         '#1A3A2A',
                    letterSpacing: '0.02em',
                    fontStyle:     'italic',
                  }}
                >
                  Yeasin &amp; Hania
                </h1>

                {/* Gold rule */}
                <div className="flex items-center justify-center gap-3 my-5">
                  <div style={{ width: 60, height: 1, background: 'linear-gradient(90deg, transparent, #C8A96E)' }} />
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#C8A96E' }} />
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#C4867A' }} />
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#C8A96E' }} />
                  <div style={{ width: 60, height: 1, background: 'linear-gradient(90deg, #C8A96E, transparent)' }} />
                </div>

                {/* Date & place */}
                <p
                  className="text-sm md:text-base lg:text-lg tracking-[0.25em] mb-4 uppercase"
                  style={{ color: '#4A7A60', fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
                >
                  September 18, 2027
                </p>

                <p
                  className="text-base md:text-lg lg:text-xl max-w-xl mx-auto leading-relaxed"
                  style={{
                    color:      '#4A7A60',
                    fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
                    fontWeight: 400,
                    fontStyle:  'italic',
                  }}
                >
                  Request the pleasure of your company at their wedding celebration
                </p>
              </motion.div>
            </div>
          </section>

          <SectionDivider />

          {/* ── Countdown ──────────────────────────────── */}
          <Countdown />
          <SectionDivider />

          {/* ── The Couple ─────────────────────────────── */}
          <TheCouple />
          <SectionDivider />

          {/* ── Timeline ───────────────────────────────── */}
          <Timeline />
          <SectionDivider />

          {/* ── Location ───────────────────────────────── */}
          <Location />
          <SectionDivider />

          {/* ── Dress Code ─────────────────────────────── */}
          <DressCode />
          <SectionDivider />

          {/* ── Gifts ──────────────────────────────────── */}
          <Gifts />
          <SectionDivider />

          {/* ── Photo Gallery ──────────────────────────── */}
          <PhotoGallery />
          <SectionDivider />

          {/* ── Wishes ─────────────────────────────────── */}
          <Wishes />
          <SectionDivider />

          {/* ── RSVP ───────────────────────────────────── */}
          <RSVP />

          {/* ── Footer ─────────────────────────────────── */}
          <footer
            className="section-compact text-center w-full"
            style={{ borderTop: '1px solid rgba(200,169,110,0.2)' }}
          >
            <div className="w-full max-w-3xl mx-auto px-6">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                <p
                  className="text-lg md:text-xl lg:text-2xl mb-2"
                  style={{
                    color:      '#1A3A2A',
                    fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
                    fontWeight: 400,
                    fontStyle:  'italic',
                  }}
                >
                  With all our love,
                </p>
                <p
                  className="text-2xl md:text-3xl lg:text-4xl mb-6"
                  style={{
                    color:      '#C8A96E',
                    fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
                    fontWeight: 500,
                    fontStyle:  'italic',
                  }}
                >
                  Yeasin Hasan &amp; Hania Amir
                </p>

                {/* Dot pattern */}
                <div className="flex justify-center gap-2 mb-4">
                  {[...Array(7)].map((_, i) => (
                    <div
                      key={i}
                      className="rounded-full"
                      style={{
                        width:      i === 3 ? 8 : 5,
                        height:     i === 3 ? 8 : 5,
                        background: i % 2 === 0 ? '#C8A96E' : '#C4867A',
                        opacity:    0.7,
                      }}
                    />
                  ))}
                </div>

                <p
                  className="text-xs tracking-widest uppercase"
                  style={{ color: '#A07840', fontFamily: 'Inter, sans-serif' }}
                >
                  September 18, 2027
                </p>
              </motion.div>
            </div>
          </footer>
        </motion.main>
      )}

      {/* Music Player */}
      <MusicPlayer />

      {/* Navigation Menu */}
      <Navigation isOpen={isCoverOpen} />

      {/* Scroll To Top */}
      {isCoverOpen && <ScrollToTop />}
    </div>
  );
}