'use client';

import { useEffect, useState } from 'react';
import { Navigation } from './Navigation';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = storedTheme ?? (prefersDark ? 'dark' : 'light');

    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';

    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/80 shadow-sm shadow-slate-900/5 backdrop-blur-xl transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 sm:flex-nowrap sm:px-10 lg:px-12">
        <a href="#home" className="text-lg font-semibold uppercase tracking-[0.24em] text-slate-950 transition-colors duration-300 dark:text-cyan-300">
          Portfolio
        </a>

        <div className="order-3 hidden w-full sm:order-2 sm:block sm:w-auto">
          <Navigation onLinkClick={() => setMenuOpen(false)} />
        </div>

        <div className="order-2 flex items-center gap-3 sm:order-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 min-w-16 items-center justify-center rounded-full border border-slate-300 bg-white/90 px-3 text-sm font-semibold text-slate-950 shadow-sm transition hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? 'Sun' : 'Moon'}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            className="inline-flex items-center rounded-full border border-slate-300 bg-white/90 p-3 text-slate-950 shadow-sm transition hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span className="sr-only">Toggle navigation</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>

        <div className={`${menuOpen ? 'block' : 'hidden'} order-4 w-full sm:hidden`}>
          <Navigation onLinkClick={() => setMenuOpen(false)} />
        </div>
      </div>
    </header>
  );
}
