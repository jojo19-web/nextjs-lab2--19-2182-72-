import './globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';

export const metadata: Metadata = {
  title: 'Jonathan Marl S. Echeche | Portfolio',
  description: "Jonathan Marl S. Echeche's personal portfolio built with Next.js, TypeScript, and Tailwind CSS.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-950 antialiased transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        <Header />
        <main className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
