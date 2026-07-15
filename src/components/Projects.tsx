'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  stats?: { label: string; value: string }[];
}

const projects: Project[] = [
  {
    title: 'Multi-Agent Financial Intelligence',
    description:
      '6 specialized agents operating in parallel to deliver comprehensive financial analysis in under 10 seconds, achieving 90% cost reduction over traditional LLM approaches.',
    tech: ['LangGraph', 'FastAPI', 'Next.js', 'Groq LLaMA 3.3'],
    github: 'https://github.com/prithivprakash/financial-intel-system',
    stats: [
      { label: 'Agents', value: '6' },
      { label: 'Processing time', value: '~10s' },
      { label: 'Cost reduction', value: '90%' },
    ],
  },
  {
    title: 'Research Intelligence RAG',
    description:
      'High-fidelity retrieval system over 200+ research documents. Sub-second query response with 87% relevance score across heterogeneous corpus.',
    tech: ['LangChain', 'FAISS', 'FastAPI'],
    github: 'https://github.com/prithivprakash',
  },
  {
    title: 'TrackSense Railway AI',
    description:
      '91% anomaly detection accuracy. Patent filed. Research published at ICCCI\'24 international conference.',
    tech: ['YOLO', 'OpenCV', 'GPS'],
    github: 'https://github.com/prithivprakash',
  },
  {
    title: 'LegalAI Document Analyzer',
    description:
      'Automated risk clause detection reducing document review time by 60%. Transformer-based NLP pipeline for legal document classification and risk assessment.',
    tech: ['HuggingFace Transformers', 'NLP', 'Python'],
    github: 'https://github.com/prithivprakash/legalAI',
  },
];

function TechTag({ label }: { label: string }) {
  return (
    <span className="px-2.5 py-1 rounded-full text-xs font-[family-name:var(--font-geist-mono)] bg-[#0a0f1c]/6 dark:bg-[#f8f8f6]/6 text-[#0a0f1c]/60 dark:text-[#f8f8f6]/60">
      {label}
    </span>
  );
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

function SmallCard({ project }: { project: Project }) {
  return (
    <motion.div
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
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a0f1c] dark:text-[#f8f8f6] tracking-tight mb-2">
            Projects
          </h2>
          <p className="text-[#0a0f1c]/45 dark:text-[#f8f8f6]/45 text-sm">
            Things I've built
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.08 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {/* Row 1: Large card (2/3) + small card (1/3) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 rounded-2xl border border-[#0a0f1c]/10 dark:border-[#f8f8f6]/10 bg-[#e8e7e3]/35 dark:bg-[#1a2332]/35 p-6 sm:p-8 flex flex-col gap-5 hover:border-[#0a0f1c]/18 dark:hover:border-[#f8f8f6]/18 hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-semibold text-[#0a0f1c] dark:text-[#f8f8f6] text-xl sm:text-2xl leading-snug">
                {projects[0].title}
              </h3>
              <a
                href={projects[0].github}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-[#0a0f1c]/35 dark:text-[#f8f8f6]/35 hover:text-[#0a0f1c] dark:hover:text-[#f8f8f6] hover:bg-[#0a0f1c]/8 dark:hover:bg-[#f8f8f6]/8 transition-all duration-200"
              >
                <ExternalLink size={15} />
              </a>
            </div>

            <p className="text-[#0a0f1c]/60 dark:text-[#f8f8f6]/60 leading-relaxed">
              {projects[0].description}
            </p>

            <div className="flex flex-wrap gap-8 py-5 border-t border-b border-[#0a0f1c]/8 dark:border-[#f8f8f6]/8">
              {projects[0].stats?.map(stat => (
                <div key={stat.label}>
                  <p className="text-2xl sm:text-3xl font-bold text-[#0a0f1c] dark:text-[#f8f8f6] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#0a0f1c]/45 dark:text-[#f8f8f6]/45 mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 mt-auto">
              {projects[0].tech.map(t => <TechTag key={t} label={t} />)}
            </div>
          </motion.div>

          <SmallCard project={projects[1]} />

          {/* Row 2: small card (1/3) + wide card (2/3) */}
          <SmallCard project={projects[2]} />

          <motion.div
            variants={cardVariants}
            className="md:col-span-2 rounded-2xl border border-[#0a0f1c]/10 dark:border-[#f8f8f6]/10 bg-[#e8e7e3]/35 dark:bg-[#1a2332]/35 p-6 sm:p-8 flex flex-col gap-4 hover:border-[#0a0f1c]/18 dark:hover:border-[#f8f8f6]/18 hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-semibold text-[#0a0f1c] dark:text-[#f8f8f6] text-lg leading-snug">
                {projects[3].title}
              </h3>
              <a
                href={projects[3].github}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 w-7 h-7 flex items-center justify-center rounded-full text-[#0a0f1c]/35 dark:text-[#f8f8f6]/35 hover:text-[#0a0f1c] dark:hover:text-[#f8f8f6] hover:bg-[#0a0f1c]/8 dark:hover:bg-[#f8f8f6]/8 transition-all duration-200"
              >
                <ExternalLink size={13} />
              </a>
            </div>
            <p className="text-sm text-[#0a0f1c]/55 dark:text-[#f8f8f6]/55 leading-relaxed flex-1">
              {projects[3].description}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {projects[3].tech.map(t => <TechTag key={t} label={t} />)}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
          className="mt-8 flex justify-center"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm text-[#0a0f1c]/60 dark:text-[#f8f8f6]/60 border border-[#0a0f1c]/10 dark:border-[#f8f8f6]/10 hover:text-[#0a0f1c] dark:hover:text-[#f8f8f6] hover:border-[#0a0f1c]/18 dark:hover:border-[#f8f8f6]/18 transition-all duration-200"
          >
            See more projects
            <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
