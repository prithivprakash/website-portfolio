'use client';

import { useScroll, useTransform, useSpring, motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

export function GradientBackground() {
  const { scrollYProgress } = useScroll();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  // Spring-smooth the raw scroll so blobs lag behind with ~1.5s settle time
  const smooth = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 20,
    restDelta: 0.001,
  });

  // Blob 1 — top-left origin, drifts right + down
  const b1x = useTransform(smooth, [0, 1], ['-20%', '40%']);
  const b1y = useTransform(smooth, [0, 1], ['-15%', '30%']);

  // Blob 2 — top-right origin, drifts left + down
  const b2x = useTransform(smooth, [0, 1], ['65%', '10%']);
  const b2y = useTransform(smooth, [0, 1], ['0%', '50%']);

  // Blob 3 — bottom-center, drifts right + down
  const b3x = useTransform(smooth, [0, 1], ['20%', '60%']);
  const b3y = useTransform(smooth, [0, 1], ['60%', '80%']);

  // Blob 4 — bottom-left counter-mover: rises as page scrolls down
  const b4x = useTransform(smooth, [0, 1], ['5%', '45%']);
  const b4y = useTransform(smooth, [0, 1], ['85%', '15%']);

  // Theme-appropriate colors — semi-transparent overlays of base palette
  const colors = isDark
    ? {
        b1: 'radial-gradient(circle, rgba(62, 96, 168, 1) 0%, transparent 70%)',
        b2: 'radial-gradient(circle, rgba(38, 68, 138, 1) 0%, transparent 70%)',
        b3: 'radial-gradient(circle, rgba(90, 124, 200, 1) 0%, transparent 70%)',
        b4: 'radial-gradient(circle, rgba(24, 50, 110, 1) 0%, transparent 70%)',
      }
    : {
        b1: 'radial-gradient(circle, rgba(160, 148, 124, 1) 0%, transparent 70%)',
        b2: 'radial-gradient(circle, rgba(140, 128, 104, 1) 0%, transparent 70%)',
        b3: 'radial-gradient(circle, rgba(180, 168, 144, 1) 0%, transparent 70%)',
        b4: 'radial-gradient(circle, rgba(120, 110, 88, 1) 0%, transparent 70%)',
      };

  return (
    <div
      className="fixed inset-0 overflow-hidden transition-colors duration-700"
      style={{
        zIndex: -10,
        background: isDark ? '#0a0f1c' : '#f8f8f6',
      }}
    >
      {/* Blob 1 — z-depth 0, largest, behind all others */}
      <motion.div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: colors.b1,
          filter: 'blur(120px)',
          opacity: 0.3,
          left: b1x,
          top: b1y,
          zIndex: 0,
        }}
      />

      {/* Blob 2 — z-depth 1 */}
      <motion.div
        style={{
          position: 'absolute',
          width: 650,
          height: 650,
          borderRadius: '50%',
          background: colors.b2,
          filter: 'blur(120px)',
          opacity: 0.3,
          left: b2x,
          top: b2y,
          zIndex: 1,
        }}
      />

      {/* Blob 3 — z-depth 2 */}
      <motion.div
        style={{
          position: 'absolute',
          width: 580,
          height: 580,
          borderRadius: '50%',
          background: colors.b3,
          filter: 'blur(120px)',
          opacity: 0.3,
          left: b3x,
          top: b3y,
          zIndex: 2,
        }}
      />

      {/* Blob 4 — z-depth 3, counter-direction, on top */}
      <motion.div
        style={{
          position: 'absolute',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: colors.b4,
          filter: 'blur(120px)',
          opacity: 0.3,
          left: b4x,
          top: b4y,
          zIndex: 3,
        }}
      />
    </div>
  );
}
