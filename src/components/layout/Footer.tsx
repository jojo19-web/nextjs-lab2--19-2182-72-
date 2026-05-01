import type { SocialLink } from '@/lib/types';
import { Navigation } from './Navigation';

const socialLinks: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com/', icon: 'GH' },
  { platform: 'LinkedIn', url: 'https://linkedin.com/', icon: 'IN' },
  { platform: 'Twitter', url: 'https://twitter.com/', icon: 'TW' },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white/90 py-10 transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950/95">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:px-10 lg:grid-cols-[1fr_auto] lg:items-center lg:px-12">
        <div>
          <p className="text-sm text-slate-600 dark:text-slate-400">Copyright {new Date().getFullYear()} Your Name. All rights reserved.</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-500">
            Reach me at <a href="mailto:hello@example.com" className="text-cyan-600 hover:text-cyan-500 dark:text-cyan-300">hello@example.com</a>.
          </p>
          <div className="mt-5">
            <Navigation />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-700 dark:text-slate-300">
          {socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-100 px-4 py-2 text-slate-700 transition hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-cyan-300"
              aria-label={`Visit my ${link.platform}`}
            >
              <span className="text-xs font-bold tracking-widest">{link.icon}</span>
              <span>{link.platform}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
