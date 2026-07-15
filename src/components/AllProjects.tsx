'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Code2 } from 'lucide-react';
import { allProjects } from '@/data/allProjects';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

function TechTag({ label }: { label: string }) {
  return (
    <span className="px-2.5 py-1 rounded-full text-xs font-[family-name:var(--font-geist-mono)] bg-[#0a0f1c]/6 dark:bg-[#f8f8f6]/6 text-[#0a0f1c]/60 dark:text-[#f8f8f6]/60">
      {label}
    </span>
  );
}

export function AllProjects() {
  return (
    <section className="pt-32 pb-24 md:pb-32 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-12"
        >
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm text-[#0a0f1c]/45 dark:text-[#f8f8f6]/45 hover:text-[#0a0f1c] dark:hover:text-[#f8f8f6] transition-colors duration-200 mb-6"
          >
            <ArrowLeft size={14} />
            Back to home
          </Link>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0a0f1c] dark:text-[#f8f8f6] tracking-tight mb-2">
                All Projects
              </h1>
              <p className="text-[#0a0f1c]/45 dark:text-[#f8f8f6]/45 text-sm">
                Everything I&apos;ve built, from GitHub
              </p>
            </div>

            <a
              href="https://github.com/prithivprakash?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm text-[#0a0f1c]/60 dark:text-[#f8f8f6]/60 border border-[#0a0f1c]/10 dark:border-[#f8f8f6]/10 hover:text-[#0a0f1c] dark:hover:text-[#f8f8f6] hover:border-[#0a0f1c]/18 dark:hover:border-[#f8f8f6]/18 transition-all duration-200"
            >
              <Code2 size={15} />
              View GitHub profile
            </a>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.06 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {allProjects.map(project => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              className="rounded-2xl border border-[#0a0f1c]/10 dark:border-[#f8f8f6]/10 bg-[#e8e7e3]/35 dark:bg-[#1a2332]/35 p-6 flex flex-col gap-4 hover:border-[#0a0f1c]/18 dark:hover:border-[#f8f8f6]/18 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-[#0a0f1c] dark:text-[#f8f8f6] text-[0.95rem] leading-snug">
                  {project.title}
                </h3>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 w-7 h-7 flex items-center justify-center rounded-full text-[#0a0f1c]/35 dark:text-[#f8f8f6]/35 hover:text-[#0a0f1c] dark:hover:text-[#f8f8f6] hover:bg-[#0a0f1c]/8 dark:hover:bg-[#f8f8f6]/8 transition-all duration-200"
                >
                  <ExternalLink size={13} />
                </a>
              </div>
              <p className="text-sm text-[#0a0f1c]/55 dark:text-[#f8f8f6]/55 leading-relaxed flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map(t => <TechTag key={t} label={t} />)}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
