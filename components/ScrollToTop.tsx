'use client';

import { motion, useScroll, useAnimation } from 'framer-motion';
import { useState, useEffect } from 'react';
import { BsArrowUp } from 'react-icons/bs';

export default function ScrollToTop() {
  const { scrollY } = useScroll();
  const controls = useAnimation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsVisible(latest > 400);
    });
  }, [scrollY]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: isVisible ? 1 : 0,
        scale: isVisible ? 1 : 0,
        y: isVisible ? 0 : 20,
      }}
      transition={{ duration: 0.3 }}
      onClick={scrollToTop}
      className="fixed bottom-24 left-6 z-40 w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
      style={{
        background: 'linear-gradient(135deg, #8B9A7D 0%, #6B7A5D 100%)',
        boxShadow: '0 8px 25px rgba(139, 154, 125, 0.4)',
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <BsArrowUp className="w-5 h-5 text-white" />
    </motion.button>
  );
}