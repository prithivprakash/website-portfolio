'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
import { Copy, Check, ArrowUpRight } from 'lucide-react';

function GithubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const EMAIL = 'aprithiv2004@gmail.com';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older browsers
      const el = document.createElement('textarea');
      el.value = EMAIL;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
          className="text-center"
        >
          <p className="text-[#0a0f1c]/40 dark:text-[#f8f8f6]/40 text-xs font-[family-name:var(--font-geist-mono)] tracking-[0.2em] uppercase mb-6">
            Get in touch
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0a0f1c] dark:text-[#f8f8f6] tracking-tight mb-5">
            Let's build something
          </h2>

          <p className="text-[#0a0f1c]/55 dark:text-[#f8f8f6]/55 text-base sm:text-lg leading-relaxed mb-12 max-w-sm mx-auto">
            Open to roles, collaborations, and interesting problems in AI and agentic systems.
          </p>

          {/* Email copy */}
          <div className="flex flex-col items-center gap-3 mb-12">
            <motion.button
              onClick={copyEmail}
              className="group inline-flex items-center gap-3 px-6 sm:px-8 py-4 rounded-2xl border border-[#0a0f1c]/12 dark:border-[#f8f8f6]/12 bg-[#e8e7e3]/35 dark:bg-[#1a2332]/35 hover:border-[#0a0f1c]/22 dark:hover:border-[#f8f8f6]/22 transition-all duration-300"
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-[#0a0f1c] dark:text-[#f8f8f6] font-[family-name:var(--font-geist-mono)] text-sm sm:text-base">
                {EMAIL}
              </span>
              <span className="text-[#0a0f1c]/35 dark:text-[#f8f8f6]/35 group-hover:text-[#0a0f1c] dark:group-hover:text-[#f8f8f6] transition-colors duration-200">
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </span>
            </motion.button>

            <AnimatePresence>
              {copied && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="text-xs text-[#0a0f1c]/40 dark:text-[#f8f8f6]/40 font-[family-name:var(--font-geist-mono)]"
                >
                  Copied to clipboard
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Social links */}
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <a
              href="https://github.com/prithivprakash"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0a0f1c]/12 dark:border-[#f8f8f6]/12 text-[#0a0f1c]/60 dark:text-[#f8f8f6]/60 hover:text-[#0a0f1c] dark:hover:text-[#f8f8f6] hover:border-[#0a0f1c]/22 dark:hover:border-[#f8f8f6]/22 text-sm font-medium transition-all duration-200"
            >
              <GithubIcon size={15} />
              GitHub
              <ArrowUpRight size={11} className="opacity-40" />
            </a>
            <a
              href="https://linkedin.com/in/prithivprakash"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0a0f1c]/12 dark:border-[#f8f8f6]/12 text-[#0a0f1c]/60 dark:text-[#f8f8f6]/60 hover:text-[#0a0f1c] dark:hover:text-[#f8f8f6] hover:border-[#0a0f1c]/22 dark:hover:border-[#f8f8f6]/22 text-sm font-medium transition-all duration-200"
            >
              <LinkedinIcon size={15} />
              LinkedIn
              <ArrowUpRight size={11} className="opacity-40" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
