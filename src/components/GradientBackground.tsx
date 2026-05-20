'use client';

import { useScroll, useTransform, motion } from 'framer-motion';

export function GradientBackground() {
  const { scrollYProgress } = useScroll();

  const orb1Y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const orb1X = useTransform(scrollYProgress, [0, 1], ['-5%', '25%']);
  const orb2Y = useTransform(scrollYProgress, [0, 1], ['50%', '10%']);
  const orb2X = useTransform(scrollYProgress, [0, 1], ['60%', '20%']);
  const orb3Y = useTransform(scrollYProgress, [0, 1], ['20%', '65%']);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#f8f8f6] dark:bg-[#0a0f1c] transition-colors duration-500">
      {/* Dark mode orbs */}
      <motion.div
        className="absolute w-[700px] h-[700px] rounded-full hidden dark:block pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(26,35,50,0.7) 0%, transparent 70%)',
          filter: 'blur(120px)',
          top: orb1Y,
          left: orb1X,
        }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full hidden dark:block pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(22,32,64,0.55) 0%, transparent 70%)',
          filter: 'blur(100px)',
          top: orb2Y,
          left: orb2X,
        }}
      />
      <motion.div
        className="absolute w-[350px] h-[350px] rounded-full hidden dark:block right-[8%] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(26,35,50,0.45) 0%, transparent 70%)',
          filter: 'blur(80px)',
          top: orb3Y,
        }}
      />

      {/* Light mode orbs */}
      <motion.div
        className="absolute w-[700px] h-[700px] rounded-full block dark:hidden pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(208,206,200,0.7) 0%, transparent 70%)',
          filter: 'blur(120px)',
          top: orb1Y,
          left: orb1X,
        }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full block dark:hidden pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(190,188,182,0.5) 0%, transparent 70%)',
          filter: 'blur(100px)',
          top: orb2Y,
          left: orb2X,
        }}
      />
      <motion.div
        className="absolute w-[350px] h-[350px] rounded-full block dark:hidden right-[8%] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(208,206,200,0.45) 0%, transparent 70%)',
          filter: 'blur(80px)',
          top: orb3Y,
        }}
      />
    </div>
  );
}
