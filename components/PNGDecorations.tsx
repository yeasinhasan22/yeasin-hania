'use client';

import { motion } from 'framer-motion';

export default function PNGDecorations() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Full Screen Background Images */}
      <div
        className="absolute inset-0 opacity-12"
        style={{
          backgroundImage: 'url(/images/background-designs.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      <div
        className="absolute inset-0 opacity-8 mix-blend-multiply"
        style={{
          backgroundImage: 'url(/images/background-designs-2.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      {/* Corner Floral Decorations - Large */}
      <motion.img
        src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImZsb3JhbEdyYWQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiM4QjlBN0QiIHN0b3Atb3BhY2l0eT0iMC40Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjRDVBQTVBIiBzdG9wLW9wYWNpdHk9IjAuMiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik0wLDAgUTUwLDUwIDgwLDMwIFQxMjAsNTAgUTE1MCwzMCAxODAsNTAgVDIyMCw4MCBRMTkwLDEwMCAxNjAsMTIwIFQxMjAsMTQwIFE5MCwxMjAgNjAsMTQwIFQyMCwxMjAgUTAsMTAwIDAsODAgVjBaIiBmaWxsPSJ1cmwoI2Zsb3JhbEdyYWQpIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI0MCIgY3k9IjQwIiByPSI4IiBmaWxsPSIjOEI5QTdEIiBvcGFjaXR5PSIwLjI1Ii8+PGNpcmNsZSBjeD0iNjAiIGN5PSI2MCIgcj0iNiIgZmlsbD0iI0Q1QTVBNSIgb3BhY2l0eT0iMC4yIi8+PHBhdGggZD0iTTUwLDEwMCBRNzAsOTAgOTAsMTAwIFQxMzAsMTIwIiBmaWxsPSJub25lIiBzdHJva2U9IiM4QjlBN0QiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC4zIi8+PC9zdmc+"
        alt=""
        className="absolute top-0 left-0 w-48 md:w-64 lg:w-80 opacity-25"
        initial={{ opacity: 0, scale: 0.8, x: -50, y: -50 }}
        animate={{ opacity: 0.25, scale: 1, x: 0, y: 0 }}
        transition={{ duration: 1, delay: 2.5 }}
      />

      <motion.img
        src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImZsb3JhbEdyYWQyIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjOEI5QTdEIiBzdG9wLW9wYWNpdHk9IjAuNCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI0Q1QTVBNSIgc3RvcC1vcGFjaXR5PSIwLjIiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBkPSJNMCwwIFE1MCw1MCA4MCwzMCBUMTIwLDUwIFExNTAsMzAgMTgwLDUwIFQyMjAsODAgUTE5MCwxMDAgMTYwLDEyMCBUMTIwLDE0MCBROTAsMTIwIDYwLDE0MCBUMjAsMTIwIFQwLDgwIiBmaWxsPSJ1cmwoI2Zsb3JhbEdyYWQyKSIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iOCIgZmlsbD0iIzhCOUE3RCIgb3BhY2l0eT0iMC4yNSIvPjxjaXJjbGUgY3g9IjYwIiBjeT0iNjAiIHI9IjYiIGZpbGw9IiNENUExQTUiIG9wYWNpdHk9IjAuMiIvPjwvc3ZnPg=="
        alt=""
        className="absolute top-0 right-0 w-48 md:w-64 lg:w-80 opacity-25"
        style={{ transform: 'scaleX(-1)' }}
        initial={{ opacity: 0, scale: 0.8, x: 50, y: -50 }}
        animate={{ opacity: 0.25, scale: 1, x: 0, y: 0 }}
        transition={{ duration: 1, delay: 2.6 }}
      />

      <motion.img
        src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImZsb3JhbEdyYWQzIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjOEI5QTdEIiBzdG9wLW9wYWNpdHk9IjAuNCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI0Q1QTVBNSIgc3RvcC1vcGFjaXR5PSIwLjIiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBkPSJNMCwwIFE1MCw1MCA4MCwzMCBUMTIwLDUwIFExNTAsMzAgMTgwLDUwIFQyMjAsODAgUTE5MCwxMDAgMTYwLDEyMCBUMTIwLDE0MCBROTAsMTIwIDYwLDE0MCBUMjAsMTIwIiBmaWxsPSJ1cmwoI2Zsb3JhbEdyYWQzKSIgb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iOCIgZmlsbD0iIzhCOUE3RCIgb3BhY2l0eT0iMC4yNSIvPjxjaXJjbGUgY3g9IjYwIiBjeT0iNjAiIHI9IjYiIGZpbGw9IiNENUExQTUiIG9wYWNpdHk9IjAuMiIvPjwvc3ZnPg=="
        alt=""
        className="absolute bottom-0 left-0 w-48 md:w-64 lg:w-80 opacity-25"
        style={{ transform: 'scaleY(-1)' }}
        initial={{ opacity: 0, scale: 0.8, x: -50, y: 50 }}
        animate={{ opacity: 0.25, scale: 1, x: 0, y: 0 }}
        transition={{ duration: 1, delay: 2.7 }}
      />

      <motion.img
        src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImZsb3JhbEdyYWQ0IiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjOEI5QTdEIiBzdG9wLW9wYWNpdHk9IjAuNCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI0Q1QTVBNSIgc3RvcC1vcGFjaXR5PSIwLjIiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBkPSJNMCwwIFE1MCw1MCA4MCwzMCBUMTIwLDUwIFExNTAsMzAgMTgwLDUwIFQyMjAsODAgUTE5MCwxMDAgMTYwLDEyMCBUMTIwLDE0MCBROTAsMTIwIDYwLDE0MCBUMiw1MCAiIGZpbGw9InVybCgjZmxvcmFsR3JhZDQpIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI0MCIgY3k9IjQwIiByPSI4IiBmaWxsPSIjOEI5QTdEIiBvcGFjaXR5PSIwLjI1Ii8+PGNpcmNsZSBjeD0iNjAiIGN5PSI2MCIgcj0iNiIgZmlsbD0iI0Q1QTVBNSIgb3BhY2l0eT0iMC4yIi8+PC9zdmc+"
        alt=""
        className="absolute bottom-0 right-0 w-48 md:w-64 lg:w-80 opacity-25"
        style={{ transform: 'scale(-1, -1)' }}
        initial={{ opacity: 0, scale: 0.8, x: 50, y: 50 }}
        animate={{ opacity: 0.25, scale: 1, x: 0, y: 0 }}
        transition={{ duration: 1, delay: 2.8 }}
      />

      {/* Scattered Floral Elements - Medium */}
      {[...Array(8)].map((_, i) => {
        const positions = [
          { top: '15%', left: '8%', rotate: -15 },
          { top: '25%', right: '12%', rotate: 20 },
          { bottom: '35%', left: '15%', rotate: 10 },
          { bottom: '20%', right: '18%', rotate: -25 },
          { top: '45%', left: '5%', rotate: 30 },
          { top: '65%', right: '8%', rotate: -20 },
          { bottom: '45%', left: '22%', rotate: 15 },
          { top: '80%', right: '25%', rotate: -10 },
        ];
        const pos = positions[i];
        return (
          <motion.img
            key={`floral-${i}`}
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSI4IiBmaWxsPSIjOEI5QTdEIiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI0NSIgY3k9IjQ1IiByPSI2IiBmaWxsPSIjRDVBQTVBIiBvcGFjaXR5PSIwLjI1Ii8+PHBhdGggZD0iTTIwLDMwIFEzMCAyMCA0MCwzMCBUNjAsNDAgUTcwLDMwIDgwLDQwIFQxMDAsNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzhCOUE3RCIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIwLjMiLz48L3N2Zz4="
            alt=""
            className={`absolute w-20 md:w-28 lg:w-36 opacity-20`}
            style={{
              top: pos.top,
              left: pos.left,
              right: pos.right,
              bottom: pos.bottom,
            }}
            initial={{ opacity: 0, scale: 0.5, rotate: pos.rotate }}
            animate={{ opacity: 0.2, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 3 + i * 0.15 }}
          />
        );
      })}

      {/* Curly/Vine Elements - Small */}
      {[...Array(12)].map((_, i) => {
        const positions = [
          { top: '10%', left: '25%' },
          { top: '20%', right: '20%' },
          { top: '35%', left: '30%' },
          { top: '50%', right: '28%' },
          { top: '70%', left: '35%' },
          { top: '85%', right: '32%' },
          { bottom: '15%', left: '40%' },
          { bottom: '30%', right: '38%' },
          { top: '40%', left: '12%' },
          { top: '60%', right: '15%' },
          { bottom: '50%', left: '18%' },
          { top: '75%', right: '22%' },
        ];
        const pos = positions[i];
        return (
          <motion.img
            key={`curly-${i}`}
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEwLDIwIFEyMCwxMCAzMCwyMCBUNTAsMzAgUTcwLDIwIDgwLDQwIE03MCw2MCBRNTAsODAgMzAsNzAgVDEwLDYwIiBmaWxsPSJub25lIiBzdHJva2U9IiM4QjlBN0QiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC4zNSIvPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjMiIGZpbGw9IiNENUExQTUiIG9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjIiIGZpbGw9IiM4QjlBN0QiIG9wYWNpdHk9IjAuMjUiLz48L3N2Zz4="
            alt=""
            className={`absolute w-12 md:w-16 lg:w-20 opacity-25`}
            style={{
              top: pos.top,
              left: pos.left,
              right: pos.right,
              bottom: pos.bottom,
            }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 0.25, scale: 1 }}
            transition={{ duration: 0.8, delay: 3.5 + i * 0.1 }}
          />
        );
      })}

      {/* Floating Petals - Animated */}
      {[...Array(15)].map((_, i) => {
        const colors = ['#8B9A7D', '#D4A5A5'];
        const positions = [
          { left: '5%', top: '25%', delay: 0, duration: 5 },
          { left: '15%', top: '45%', delay: 0.5, duration: 6 },
          { left: '25%', top: '65%', delay: 1, duration: 5.5 },
          { left: '35%', top: '85%', delay: 1.5, duration: 6.5 },
          { left: '45%', top: '15%', delay: 2, duration: 5.2 },
          { left: '55%', top: '35%', delay: 2.5, duration: 6.2 },
          { left: '65%', top: '55%', delay: 3, duration: 5.8 },
          { left: '75%', top: '75%', delay: 3.5, duration: 6.8 },
          { left: '85%', top: '20%', delay: 4, duration: 5.3 },
          { left: '95%', top: '40%', delay: 0.3, duration: 6.3 },
          { left: '10%', top: '70%', delay: 0.8, duration: 5.7 },
          { left: '20%', top: '90%', delay: 1.3, duration: 6.7 },
          { left: '30%', top: '10%', delay: 1.8, duration: 5.4 },
          { left: '40%', top: '30%', delay: 2.3, duration: 6.4 },
          { left: '50%', top: '50%', delay: 2.8, duration: 5.9 },
        ];
        const pos = positions[i];
        return (
          <motion.div
            key={`petal-${i}`}
            className="absolute w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 rounded-full pointer-events-none"
            style={{
              background: colors[i % 2],
              left: pos.left,
              top: pos.top,
            }}
            animate={{
              y: [0, -25, 0],
              rotate: [0, 360],
              opacity: [0.25, 0.4, 0.25],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: pos.duration,
              repeat: Infinity,
              delay: pos.delay,
              ease: "easeInOut",
            }}
          />
        );
      })}

      {/* Additional Decorative Leaves */}
      {[...Array(6)].map((_, i) => {
        const positions = [
          { top: '18%', left: '32%', rotate: -30 },
          { top: '38%', right: '25%', rotate: 45 },
          { bottom: '28%', left: '28%', rotate: 60 },
          { bottom: '42%', right: '30%', rotate: -45 },
          { top: '58%', left: '38%', rotate: 30 },
          { top: '72%', right: '35%', rotate: -60 },
        ];
        const pos = positions[i];
        return (
          <motion.img
            key={`leaf-${i}`}
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGVsbGlwc2UgY3g9IjMwIiBjeT0iMzAiIHJ4PSI4IiByeT0iMjAiIGZpbGw9IiM4QjlBN0QiIG9wYWNpdHk9IjAuMyIvPjxwYXRoIGQ9Ik0zMCAxMCBRNDAgMjAgMzAgMzAgVDIwIDMwIFEzMCAyMCAzMCAxMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjODlBOUQiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC4yIi8+PC9zdmc+"
            alt=""
            className={`absolute w-10 md:w-14 lg:w-18 opacity-20`}
            style={{
              top: pos.top,
              left: pos.left,
              right: pos.right,
              bottom: pos.bottom,
            }}
            initial={{ opacity: 0, rotate: pos.rotate, scale: 0.6 }}
            animate={{ opacity: 0.2, rotate: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 4 + i * 0.2 }}
          />
        );
      })}
    </div>
  );
}
