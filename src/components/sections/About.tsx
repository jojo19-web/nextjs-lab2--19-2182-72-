import Image from 'next/image';
import type { ReactNode } from 'react';

const profileGifUrl = 'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExeXdlM2J4dzJyd3UweXY1aXBnMjh3ZmhxOXJwNDE2MXJ4azhseHNzOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/llWAXObcitkS7x9XiQ/giphy.gif';

interface SkillItem {
  name: string;
  icon: ReactNode;
}

const iconClassName = 'h-7 w-7';

const skills: SkillItem[] = [
  {
    name: 'React',
    icon: (
      <svg viewBox="0 0 48 48" className={iconClassName} aria-hidden="true">
        <circle cx="24" cy="24" r="4" fill="currentColor" />
        <ellipse cx="24" cy="24" rx="18" ry="7" fill="none" stroke="currentColor" strokeWidth="3" />
        <ellipse cx="24" cy="24" rx="18" ry="7" fill="none" stroke="currentColor" strokeWidth="3" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="24" rx="18" ry="7" fill="none" stroke="currentColor" strokeWidth="3" transform="rotate(120 24 24)" />
      </svg>
    ),
  },
  {
    name: 'Next.js',
    icon: (
      <svg viewBox="0 0 48 48" className={iconClassName} aria-hidden="true">
        <circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M16 32V16l16 18V16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    icon: (
      <svg viewBox="0 0 48 48" className={iconClassName} aria-hidden="true">
        <rect x="8" y="8" width="32" height="32" rx="6" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M15 19h14M22 19v17M31 34c2 2 7 2 7-2 0-5-7-3-7-8 0-4 5-4 7-2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    icon: (
      <svg viewBox="0 0 48 48" className={iconClassName} aria-hidden="true">
        <path d="M12 25c3-8 9-10 16-5 3 2 5 2 8-1-3 8-9 10-16 5-3-2-5-2-8 1Z" fill="currentColor" opacity="0.65" />
        <path d="M12 34c3-8 9-10 16-5 3 2 5 2 8-1-3 8-9 10-16 5-3-2-5-2-8 1Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'UI Design',
    icon: (
      <svg viewBox="0 0 48 48" className={iconClassName} aria-hidden="true">
        <rect x="9" y="10" width="30" height="28" rx="5" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M9 18h30M17 27h14M17 33h9" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
      </svg>
    ),
  },
  {
    name: 'Responsive Layouts',
    icon: (
      <svg viewBox="0 0 48 48" className={iconClassName} aria-hidden="true">
        <rect x="7" y="12" width="23" height="17" rx="3" fill="none" stroke="currentColor" strokeWidth="3" />
        <rect x="33" y="18" width="8" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M14 36h10M19 29v7" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
      </svg>
    ),
  },
];

export function About() {
  return (
    <section id="about" className="space-y-10 rounded-[2rem] border border-slate-200/80 bg-white/90 p-8 transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-950/80 sm:p-10">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.28em] text-cyan-600 dark:text-cyan-300">About Me</p>
        <h2 className="text-3xl font-semibold text-slate-950 sm:text-4xl dark:text-slate-100">A developer who values clarity, component design, and polished UI.</h2>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <div className="space-y-6 text-slate-700 dark:text-slate-300">
          <p>
            I am a frontend-focused developer with a passion for building scalable React applications using TypeScript and Tailwind CSS. I enjoy turning ideas into clean, accessible interfaces that feel intuitive on every device.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.name} className="flex items-center gap-4 rounded-2xl border border-slate-300/90 bg-slate-100 px-4 py-3 text-slate-700 shadow-sm dark:border-slate-700/90 dark:bg-slate-900 dark:text-slate-300">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                  {skill.icon}
                </span>
                <span className="text-sm font-semibold">{skill.name}</span>
              </div>
            ))}
          </div>
          <p>
            I focus on reusable components, strong folder structure, and user-friendly navigation patterns. I also enjoy learning new design systems and improving web performance.
          </p>
        </div>
        <div className="rounded-[2rem] border border-slate-200/80 bg-slate-100 p-8 text-center shadow-glow transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-950">
          <div className="relative mx-auto mb-6 h-40 w-40 overflow-hidden rounded-full border-4 border-cyan-300/80 bg-slate-200 shadow-xl shadow-cyan-500/20 dark:border-cyan-400/70 dark:bg-slate-900">
            <Image
              src={profileGifUrl}
              alt="Animated profile visual"
              fill
              unoptimized
              sizes="10rem"
              className="object-cover"
            />
          </div>
          <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">
            I am currently building portfolio projects and refining the frontend experience for clients and collaborators. I enjoy problem solving, working with APIs, and delivering polished layouts.
          </p>
        </div>
      </div>
    </section>
  );
}
