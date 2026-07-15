import type { Metadata } from 'next';
import { GradientBackground } from '@/components/GradientBackground';
import { Header } from '@/components/Header';
import { AllProjects } from '@/components/AllProjects';

export const metadata: Metadata = {
  title: 'All Projects — Prithiv Prakash',
  description: 'Every project from prithivprakash on GitHub, in one place.',
};

export default function ProjectsPage() {
  return (
    <>
      <GradientBackground />
      <Header />
      <main>
        <AllProjects />
      </main>
      <footer className="py-8 px-6 sm:px-8 text-center border-t border-[#0a0f1c]/6 dark:border-[#f8f8f6]/6">
        <p className="text-xs text-[#0a0f1c]/30 dark:text-[#f8f8f6]/30 font-[family-name:var(--font-geist-mono)]">
          © 2026 Prithiv Prakash
        </p>
      </footer>
    </>
  );
}
