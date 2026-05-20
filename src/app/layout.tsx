import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Prithiv Prakash — AI Engineer',
  description:
    'AI Engineer specializing in agentic systems, multi-agent pipelines, and intelligent automation.',
  keywords: ['AI Engineer', 'Multi-Agent Systems', 'LangGraph', 'FastAPI', 'Machine Learning', 'Agentic Systems'],
  authors: [{ name: 'Prithiv Prakash' }],
  openGraph: {
    title: 'Prithiv Prakash — AI Engineer',
    description:
      'AI Engineer specializing in agentic systems, multi-agent pipelines, and intelligent automation.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prithiv Prakash — AI Engineer',
    description:
      'AI Engineer specializing in agentic systems, multi-agent pipelines, and intelligent automation.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('portfolio-theme');if(t==='light'){document.documentElement.classList.remove('dark')}else{document.documentElement.classList.add('dark')}}catch(e){}`,
          }}
        />
      </head>
      <body className="font-[family-name:var(--font-geist-sans)] antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
