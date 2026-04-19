'use client';

import { motion } from 'framer-motion';

export default function LoadingSpinner() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #FFFEF8 0%, #F8F6F3 100%)' }}
    >
      <div className="text-center">
        {/* Animated Hearts */}
        <div className="flex justify-center gap-4 mb-8">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
              style={{
                background: 'linear-gradient(135deg, #8B9A7D 0%, #6B7A5D 100%)',
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              💕
            </motion.div>
          ))}
        </div>

        {/* Loading Text */}
        <motion.p
          className="text-xl md:text-2xl"
          style={{
            color: '#8B9A7D',
            fontFamily: 'var(--font-playfair)',
          }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Preparing your invitation...
        </motion.p>

        {/* Decorative Dots */}
        <div className="flex justify-center gap-2 mt-4">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full"
              style={{ background: '#D4A5A5' }}
              animate={{ scale: [1, 1.5, 1] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}