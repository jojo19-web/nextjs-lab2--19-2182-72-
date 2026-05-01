import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section id="home" className="portfolio-panel relative overflow-hidden px-6 py-24 sm:px-10 lg:px-14">
      <div className="absolute inset-x-0 top-0 h-72 bg-hero-gradient opacity-70" />
      <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-slate-900/10 blur-3xl dark:bg-cyan-500/10" />
      <div className="relative mx-auto max-w-4xl space-y-8 text-center">
        <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-700 shadow-sm shadow-cyan-500/10 dark:text-cyan-300">
          Web Developer Portfolio
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl dark:text-slate-100">
          Crafting modern digital experiences with React and Next.js.
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-300">
          I build accessible, responsive interfaces with reusable components, clean TypeScript, and polished Tailwind styling.
        </p>
        <div className="mx-auto flex max-w-xs flex-col gap-4 sm:max-w-none sm:flex-row sm:justify-center">
          <a href="#projects">
            <Button>View Projects</Button>
          </a>
          <a href="#contact">
            <Button variant="outline">Contact Me</Button>
          </a>
        </div>
      </div>
    </section>
  );
}
