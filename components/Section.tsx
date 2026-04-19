'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

export default function Section({
  children,
  className = '',
  id,
  delay = 0,
}: SectionProps) {
  return (
    <motion.section
      id={id}
      className={`py-16 md:py-24 lg:py-32 px-4 md:px-8 ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, delay }}
    >
      <div className="w-full max-w-7xl mx-auto">
        {children}
      </div>
    </motion.section>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeader({
  title,
  subtitle,
  centered = true,
}: SectionHeaderProps) {
  return (
    <motion.div
      className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <h2
        className="text-4xl md:text-5xl lg:text-6xl mb-4"
        style={{
          color: '#2C4C3B',
          fontFamily: 'var(--font-playfair)',
          fontWeight: 400,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="text-lg md:text-xl"
          style={{ color: '#8B9A7D', fontFamily: 'var(--font-inter)' }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

interface DecorativeDividerProps {
  className?: string;
}

export function DecorativeDivider({ className = '' }: DecorativeDividerProps) {
  return (
    <div className={`flex items-center justify-center gap-4 py-8 ${className}`}>
      <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-[#8B9A7D]" />
      <div className="w-2 h-2 rounded-full" style={{ background: '#D4A5A5' }} />
      <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-[#8B9A7D]" />
    </div>
  );
}

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = '', hover = false, onClick }: CardProps) {
  return (
    <motion.div
      className={`p-6 md:p-8 rounded-2xl overflow-hidden ${hover ? 'cursor-pointer' : ''} ${className}`}
      style={{
        background: 'linear-gradient(135deg, #FFFEF8 0%, #F8F6F3 100%)',
        border: '1px solid rgba(139, 154, 125, 0.2)',
        boxShadow: '0 10px 30px rgba(139, 154, 125, 0.1)',
      }}
      whileHover={hover ? { scale: 1.02, y: -5 } : {}}
      transition={{ duration: 0.3 }}
      onClick={onClick}
    >
      {/* Hover Background */}
      {hover && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(139, 154, 125, 0.03) 0%, rgba(212, 165, 165, 0.03) 100%)',
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Decorative Corners */}
      <div className="absolute top-4 right-4 w-2 h-2 rounded-full opacity-40"
        style={{ background: '#D4A5A5' }}
      />
    </motion.div>
  );
}