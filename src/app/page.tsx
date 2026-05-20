import { GradientBackground } from '@/components/GradientBackground';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { Experience } from '@/components/Experience';
import { Contact } from '@/components/Contact';

export default function Home() {
  return (
    <>
      <GradientBackground />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="py-8 px-6 sm:px-8 text-center border-t border-[#0a0f1c]/6 dark:border-[#f8f8f6]/6">
        <p className="text-xs text-[#0a0f1c]/30 dark:text-[#f8f8f6]/30 font-[family-name:var(--font-geist-mono)]">
          © 2026 Prithiv Prakash
        </p>
      </footer>
    </>
  );
}
