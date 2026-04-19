'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BsX, BsChevronLeft, BsChevronRight } from 'react-icons/bs';

interface Photo {
  id:      string;
  src:     string;
  alt:     string;
  caption?: string;
}

export default function PhotoGallery({ photos }: { photos?: Photo[] }) {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  const defaultPhotos: Photo[] = [
    { id: '1', src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop', alt: 'Couple photo',        caption: 'Our engagement day'       },
    { id: '2', src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=600&fit=crop', alt: 'Wedding venue',       caption: 'Beautiful Villa Montalcino' },
    { id: '3', src: 'https://images.unsplash.com/photo-1519225421980-715cb0202128?w=800&h=600&fit=crop', alt: 'Wedding ceremony',    caption: 'The perfect venue'        },
    { id: '4', src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&h=600&fit=crop', alt: 'Couple portrait',     caption: 'Together forever'         },
    { id: '5', src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&h=600&fit=crop', alt: 'Wedding decorations', caption: 'Beautiful details'        },
    { id: '6', src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop', alt: 'Couple laughing',     caption: 'Happy moments'            },
  ];

  const gallery = photos || defaultPhotos;

  const goTo = (delta: number) =>
    setSelectedPhoto(prev => prev === null ? null : (prev + delta + gallery.length) % gallery.length);

  return (
    <div id="gallery" className="section-content w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-6xl mx-auto px-4 md:px-6"
      >
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <p className="text-xs tracking-[0.4em] mb-3 uppercase" style={{ color: '#A07840', fontFamily: 'Inter, sans-serif' }}>
            Our Memories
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
            Photo Gallery
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {gallery.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              style={{ boxShadow: '0 8px 30px rgba(26,58,42,0.1)' }}
              onClick={() => setSelectedPhoto(index)}
              whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
            >
              {/* Fixed aspect ratio wrapper */}
              <div
                className="relative w-full overflow-hidden"
                style={{ paddingTop: '75%' /* 4:3 */ }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Caption */}
              {photo.caption && (
                <div
                  className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <p className="text-white text-sm font-medium" style={{ fontFamily: 'var(--font-inter)' }}>
                    {photo.caption}
                  </p>
                </div>
              )}

              {/* Gold border on hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 transition-all duration-300 rounded-2xl" />
            </motion.div>
          ))}
        </div>

        {/* ── Lightbox ──────────────────────────────────────── */}
        <AnimatePresence>
          {selectedPhoto !== null && (
            <motion.div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedPhoto(null)}
            >
              {/* Close */}
              <button
                className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
                onClick={e => { e.stopPropagation(); setSelectedPhoto(null); }}
              >
                <BsX className="w-6 h-6" />
              </button>

              {/* Prev */}
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
                onClick={e => { e.stopPropagation(); goTo(-1); }}
              >
                <BsChevronLeft className="w-5 h-5" />
              </button>

              {/* Next */}
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
                onClick={e => { e.stopPropagation(); goTo(1); }}
              >
                <BsChevronRight className="w-5 h-5" />
              </button>

              {/* Image — strictly bounded */}
              <motion.div
                className="relative flex items-center justify-center px-16 md:px-20 w-full h-full"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={e => e.stopPropagation()}
              >
                <img
                  src={gallery[selectedPhoto].src}
                  alt={gallery[selectedPhoto].alt}
                  style={{
                    maxWidth:   '100%',
                    maxHeight:  '80vh',
                    width:      'auto',
                    height:     'auto',
                    objectFit:  'contain',
                    borderRadius: 12,
                    boxShadow:  '0 25px 60px rgba(0,0,0,0.5)',
                    display:    'block',
                  }}
                />
              </motion.div>

              {/* Counter */}
              <div
                className="absolute bottom-5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm"
                onClick={e => e.stopPropagation()}
              >
                <p className="text-white text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
                  {selectedPhoto + 1} / {gallery.length}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}