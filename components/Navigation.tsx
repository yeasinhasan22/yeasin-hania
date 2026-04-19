'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { BsList, BsX } from 'react-icons/bs';

interface NavigationProps {
  isOpen: boolean;
}

export default function Navigation({ isOpen }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const sections = [
    { id: 'countdown', label: 'Countdown' },
    { id: 'couple', label: 'The Couple' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'location', label: 'Location' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'wishes', label: 'Wishes' },
    { id: 'rsvp', label: 'RSVP' },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setMenuOpen(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Menu Toggle Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        onClick={() => setMenuOpen(!menuOpen)}
        className="fixed top-6 right-6 z-40 w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
        style={{
          background: 'linear-gradient(135deg, #8B9A7D 0%, #6B7A5D 100%)',
          boxShadow: '0 8px 25px rgba(139, 154, 125, 0.4)',
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {menuOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <BsX className="w-6 h-6 text-white" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <BsList className="w-6 h-6 text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Full Screen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-30 flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 254, 248, 0.98) 0%, rgba(248, 246, 243, 0.98) 100%)',
              backdropFilter: 'blur(10px)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Close Button Area */}
            <div
              className="absolute inset-0"
              onClick={() => setMenuOpen(false)}
            />

            {/* Menu Content */}
            <motion.div
              className="relative z-10 text-center px-6 md:px-8 max-w-2xl mx-auto"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <h2
                className="text-2xl md:text-3xl lg:text-4xl font-serif mb-8 md:mb-12"
                style={{
                  color: '#2C4C3B',
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: 400,
                }}
              >
                Menu
              </h2>

              <nav className="space-y-4 md:space-y-6">
                {sections.map((section, index) => (
                  <motion.button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="block w-full text-lg md:text-xl lg:text-2xl font-serif transition-all duration-300 hover:scale-105 py-2 md:py-3"
                    style={{
                      color: '#8B9A7D',
                      fontFamily: 'Playfair Display, serif',
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.1 + index * 0.08,
                    }}
                    whileHover={{ color: '#2C4C3B' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {section.label}
                  </motion.button>
                ))}
              </nav>

              {/* Decorative Element */}
              <motion.div
                className="flex justify-center gap-3 mt-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full"
                    style={{
                      background: i % 2 === 0 ? '#8B9A7D' : '#D4A5A5',
                      opacity: 0.6,
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}