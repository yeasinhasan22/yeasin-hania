'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface Wish {
  name:    string;
  message: string;
  date:    string;
}

export default function Wishes() {
  const [wishes] = useState<Wish[]>([
    {
      name:    'Sarah & Michael',
      message: 'Wishing you both a lifetime of love and happiness. Your journey together is just beginning — may every chapter be more beautiful than the last!',
      date:    'March 15, 2027',
    },
    {
      name:    'The Johnson Family',
      message: 'So happy for you both! Yeasin and Hania, may your love story be as beautiful and radiant as each of you.',
      date:    'March 10, 2027',
    },
    {
      name:    'Jessica',
      message: 'Hania, you look absolutely stunning! Yeasin, you are the luckiest man in the world. Congratulations to this beautiful couple!',
      date:    'March 8, 2027',
    },
  ]);

  const [newWish, setNewWish] = useState({ name: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your warm wishes! This feature requires a backend to save messages.');
    setNewWish({ name: '', message: '' });
  };

  return (
    <div id="wishes" className="section-content w-full">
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
            From Our Loved Ones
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
            Warm Wishes
          </h2>
        </div>

        {/* Wish cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-8">
          {wishes.map((wish, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="glass-card rounded-2xl p-6 h-full flex flex-col relative group"
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
            >
              {/* Large quote mark */}
              <div
                className="absolute top-3 right-4 text-4xl leading-none pointer-events-none"
                style={{ color: '#C8A96E', opacity: 0.2, fontFamily: 'Georgia, serif' }}
              >
                "
              </div>

              {/* Star constellation */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 14 14">
                    <path
                      d="M7 1.5 L8.2 5 L12 5 L9 7.3 L10.2 10.8 L7 8.5 L3.8 10.8 L5 7.3 L2 5 L5.8 5 Z"
                      fill="#C8A96E"
                      opacity="0.75"
                    />
                  </svg>
                ))}
              </div>

              {/* Message */}
              <p
                className="text-sm leading-relaxed flex-grow mb-5"
                style={{
                  color:      '#4A7A60',
                  fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
                  fontStyle:  'italic',
                  fontSize:   '1.05rem',
                }}
              >
                &ldquo;{wish.message}&rdquo;
              </p>

              {/* Author */}
              <div
                className="pt-4"
                style={{ borderTop: '1px solid rgba(200,169,110,0.2)' }}
              >
                <p
                  className="font-semibold text-sm mb-0.5"
                  style={{ color: '#1A3A2A', fontFamily: 'var(--font-playfair)' }}
                >
                  {wish.name}
                </p>
                <p
                  className="text-xs"
                  style={{ color: '#A07840', fontFamily: 'var(--font-inter)' }}
                >
                  {wish.date}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Send Wishes Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="glass-card rounded-3xl p-8 md:p-10 relative overflow-hidden"
        >
          {/* Bloom */}
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none"
            style={{ background: '#C4867A', filter: 'blur(70px)', opacity: 0.06 }}
          />

          <h3
            className="text-center mb-6 relative z-10"
            style={{
              fontFamily: 'var(--font-cormorant), Cormorant Garamond, serif',
              fontSize:   'clamp(1.4rem, 4vw, 2.2rem)',
              fontWeight: 500,
              color:      '#1A3A2A',
              fontStyle:  'italic',
            }}
          >
            Send Your Wishes
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
            {/* Name */}
            <div>
              <label
                htmlFor="wish-name"
                className="block text-xs font-semibold mb-2 tracking-wider uppercase"
                style={{ color: '#A07840', fontFamily: 'var(--font-inter)' }}
              >
                Your Name
              </label>
              <input
                type="text"
                id="wish-name"
                value={newWish.name}
                onChange={e => setNewWish({ ...newWish, name: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl focus:outline-none transition-all"
                style={{
                  background:   'rgba(245,237,214,0.5)',
                  border:       '1px solid rgba(200,169,110,0.35)',
                  fontFamily:   'var(--font-inter)',
                  color:        '#1A3A2A',
                }}
                placeholder="Your name"
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="wish-message"
                className="block text-xs font-semibold mb-2 tracking-wider uppercase"
                style={{ color: '#A07840', fontFamily: 'var(--font-inter)' }}
              >
                Your Message
              </label>
              <textarea
                id="wish-message"
                value={newWish.message}
                onChange={e => setNewWish({ ...newWish, message: e.target.value })}
                required
                rows={4}
                className="w-full px-4 py-3 rounded-xl focus:outline-none transition-all resize-none"
                style={{
                  background: 'rgba(245,237,214,0.5)',
                  border:     '1px solid rgba(200,169,110,0.35)',
                  fontFamily: 'var(--font-inter)',
                  color:      '#1A3A2A',
                }}
                placeholder="Write your heartfelt message to the couple..."
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              className="w-full py-3.5 rounded-full text-white font-semibold"
              style={{
                background: 'linear-gradient(135deg, #C8A96E 0%, #A07840 100%)',
                fontFamily: 'var(--font-inter)',
                boxShadow:  '0 8px 25px rgba(200,169,110,0.4)',
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Send Wishes 💛
            </motion.button>
          </form>

          <p
            className="text-xs text-center mt-4 relative z-10"
            style={{ color: '#A07840', fontFamily: 'var(--font-inter)' }}
          >
            Note: A backend service is required to save messages
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}