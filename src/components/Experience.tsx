'use client';

import { motion } from 'framer-motion';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const experiences = [
  {
    company: 'National Institute of Ocean Technology (NIOT)',
    role: 'Inplant Trainee',
    period: 'Mar 2025 – Apr 2025',
    bullets: [
      'Built YOLO-based detection pipeline for AUV docking with 88% accuracy',
      'Modeled underwater acoustic communication systems for autonomous navigation',
      '40% reduction in manual intervention through automated monitoring workflows',
    ],
  },
  {
    company: 'Cloud IT Solutions',
    role: 'ML Intern',
    period: 'Jun 2024 – Jul 2024',
    bullets: [
      'Trained GAN architecture achieving 25% image fidelity improvement',
      'Optimized OpenCV preprocessing pipeline for 35% faster throughput',
      'Researched and documented cloud deployment strategies for ML model serving',
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a0f1c] dark:text-[#f8f8f6] tracking-tight mb-2">
            Experience
          </h2>
          <p className="text-[#0a0f1c]/45 dark:text-[#f8f8f6]/45 text-sm">
            Where I've contributed
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[#0a0f1c]/10 dark:bg-[#f8f8f6]/10" />

          <div className="flex flex-col gap-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12, ease: EASE }}
                className="relative pl-10"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-[1.35rem] w-[15px] h-[15px] rounded-full border-2 border-[#0a0f1c]/20 dark:border-[#f8f8f6]/20 bg-[#f8f8f6] dark:bg-[#0a0f1c]" />

                <div className="rounded-2xl border border-[#0a0f1c]/10 dark:border-[#f8f8f6]/10 bg-[#e8e7e3]/35 dark:bg-[#1a2332]/35 p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 mb-5">
                    <div>
                      <h3 className="font-semibold text-[#0a0f1c] dark:text-[#f8f8f6]">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-[#0a0f1c]/60 dark:text-[#f8f8f6]/60 mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-xs text-[#0a0f1c]/40 dark:text-[#f8f8f6]/40 font-[family-name:var(--font-geist-mono)] shrink-0 sm:text-right">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {exp.bullets.map(bullet => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm text-[#0a0f1c]/55 dark:text-[#f8f8f6]/55 leading-relaxed"
                      >
                        <span className="mt-[0.45rem] w-[5px] h-[5px] shrink-0 rounded-full bg-[#0a0f1c]/20 dark:bg-[#f8f8f6]/20" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
