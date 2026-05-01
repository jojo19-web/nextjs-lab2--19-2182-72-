import Image from 'next/image';
import type { Project } from '@/lib/types';

interface CardProps {
  project: Project;
}

export function Card({ project }: CardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-white/70 bg-white/85 p-6 shadow-xl shadow-slate-900/10 backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-slate-700/80 dark:bg-slate-900/85 sm:p-8">
      <div className="relative h-56 overflow-hidden rounded-3xl bg-slate-100/80 dark:bg-slate-950/80">
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          sizes="(min-width: 1280px) 28rem, (min-width: 768px) 45vw, 90vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="mt-6 space-y-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-950 dark:text-slate-100">{project.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="rounded-full border border-slate-300/70 bg-white/70 px-3 py-1 text-xs text-slate-700 dark:border-slate-700/80 dark:bg-slate-950/70 dark:text-slate-300">
              {tech}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-500 dark:bg-cyan-500 dark:text-slate-950"
            >
              GitHub
            </a>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full border border-slate-300 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-950/50 dark:text-slate-100 dark:hover:text-cyan-300"
            >
              Live Demo
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
