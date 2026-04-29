import { Card } from '@/components/ui/Card';
import type { Project } from '@/lib/types';

const projects: Project[] = [
  {
    id: 1,
    title: 'Task Tracker UI',
    description: 'A task management dashboard built with Next.js, Tailwind, and reusable UI components for tracking progress and deadlines.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1517430816045-df4b7de17219?auto=format&fit=crop&w=900&q=80',
    githubUrl: 'https://github.com/',
    liveUrl: 'https://vercel.com/',
  },
  {
    id: 2,
    title: 'Portfolio Landing',
    description: 'A responsive personal portfolio page with hero animation, project cards, and fluid text layouts for a modern web presence.',
    technologies: ['React', 'TypeScript', 'CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    githubUrl: 'https://github.com/',
    liveUrl: 'https://vercel.com/',
  },
  {
    id: 3,
    title: 'E-commerce Product Grid',
    description: 'A product catalog interface with card layouts, filters, and quick action buttons designed for shopping experiences.',
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
    githubUrl: 'https://github.com/',
    liveUrl: 'https://vercel.com/',
  },
];

export function Projects() {
  return (
    <section id="projects" className="space-y-8 rounded-[2rem] border border-slate-200/80 bg-white/90 p-8 transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-950/80 sm:p-10">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.28em] text-cyan-600 dark:text-cyan-300">Featured Work</p>
        <h2 className="text-3xl font-semibold text-slate-950 sm:text-4xl dark:text-slate-100">Projects built with clean components and responsive layout.</h2>
        <p className="max-w-2xl text-slate-600 dark:text-slate-300">
          Each project showcases reusable component patterns, type-safe props, and modern Tailwind styling for a polished interface.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
