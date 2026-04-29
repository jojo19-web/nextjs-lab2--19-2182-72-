import type { NavigationItem } from '@/lib/types';

const navigationItems: NavigationItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

interface NavigationProps {
  onLinkClick?: () => void;
}

export function Navigation({ onLinkClick }: NavigationProps) {
  return (
    <nav aria-label="Primary navigation">
      <ul className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:gap-2">
        {navigationItems.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              onClick={onLinkClick}
              className="block rounded-full px-4 py-2 font-medium text-slate-700 transition hover:bg-cyan-50 hover:text-cyan-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-cyan-300"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
