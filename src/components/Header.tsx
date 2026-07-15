'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#f8f8f6]/80 dark:bg-[#0a0f1c]/80 backdrop-blur-md border-b border-[#0a0f1c]/8 dark:border-[#f8f8f6]/8'
          : ''
      }`}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-[#0a0f1c] dark:text-[#f8f8f6] font-bold text-lg tracking-tight select-none"
        >
          PP
        </Link>

        <nav className="hidden sm:flex items-center gap-6 text-sm text-[#0a0f1c]/50 dark:text-[#f8f8f6]/50">
          {['Projects', 'Experience', 'Contact'].map(item => {
            const id = item.toLowerCase();
            return (
              <Link
                key={item}
                href={`/#${id}`}
                onClick={e => {
                  if (pathname === '/') {
                    e.preventDefault();
                    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="hover:text-[#0a0f1c] dark:hover:text-[#f8f8f6] transition-colors duration-200"
              >
                {item}
              </Link>
            );
          })}
        </nav>

        <button
          onClick={toggleTheme}
          className="w-9 h-9 flex items-center justify-center rounded-full text-[#0a0f1c]/50 dark:text-[#f8f8f6]/50 hover:text-[#0a0f1c] dark:hover:text-[#f8f8f6] hover:bg-[#0a0f1c]/8 dark:hover:bg-[#f8f8f6]/8 transition-all duration-200"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>
    </motion.header>
  );
}
