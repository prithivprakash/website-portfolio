'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail } from 'lucide-react';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

export function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="min-h-screen flex flex-col justify-center pt-16 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.p
            variants={item}
            className="text-[#0a0f1c]/40 dark:text-[#f8f8f6]/40 text-xs font-[family-name:var(--font-geist-mono)] tracking-[0.2em] uppercase mb-8"
          >
            Available for opportunities
          </motion.p>

          <motion.h1
            variants={item}
            className="text-[clamp(3rem,10vw,7rem)] font-bold text-[#0a0f1c] dark:text-[#f8f8f6] tracking-tight leading-[1.02] mb-6"
          >
            Prithiv
            <br />
            Prakash
          </motion.h1>

          <motion.div variants={item} className="flex items-center gap-3 mb-8 flex-wrap">
            <span className="text-xl sm:text-2xl font-light text-[#0a0f1c]/65 dark:text-[#f8f8f6]/65">
              AI Engineer
            </span>
            <span className="w-1 h-1 rounded-full bg-[#0a0f1c]/25 dark:bg-[#f8f8f6]/25" />
            <span className="text-base text-[#0a0f1c]/45 dark:text-[#f8f8f6]/45">
              Agentic Systems
            </span>
          </motion.div>

          <motion.p
            variants={item}
            className="text-base sm:text-lg text-[#0a0f1c]/55 dark:text-[#f8f8f6]/55 leading-relaxed mb-12 max-w-lg"
          >
            I build autonomous systems that think, collaborate, and act —
            turning complex workflows into intelligent multi-agent pipelines.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-3">
            <button
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#0a0f1c]/15 dark:border-[#f8f8f6]/15 text-[#0a0f1c] dark:text-[#f8f8f6] text-sm font-medium hover:bg-[#0a0f1c]/5 dark:hover:bg-[#f8f8f6]/5 hover:border-[#0a0f1c]/25 dark:hover:border-[#f8f8f6]/25 transition-all duration-200"
            >
              View Projects
              <ArrowDown size={14} className="opacity-60" />
            </button>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#0a0f1c]/15 dark:border-[#f8f8f6]/15 text-[#0a0f1c] dark:text-[#f8f8f6] text-sm font-medium hover:bg-[#0a0f1c]/5 dark:hover:bg-[#f8f8f6]/5 hover:border-[#0a0f1c]/25 dark:hover:border-[#f8f8f6]/25 transition-all duration-200"
            >
              <Download size={14} className="opacity-60" />
              Resume
            </a>

            <button
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0a0f1c] dark:bg-[#f8f8f6] text-[#f8f8f6] dark:text-[#0a0f1c] text-sm font-medium hover:opacity-85 transition-all duration-200"
            >
              <Mail size={14} />
              Get in Touch
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
