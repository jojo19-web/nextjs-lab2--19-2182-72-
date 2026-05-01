import Image from 'next/image';

const profileGifUrl = 'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExeXdlM2J4dzJyd3UweXY1aXBnMjh3ZmhxOXJwNDE2MXJ4azhseHNzOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/llWAXObcitkS7x9XiQ/giphy.gif';

export function About() {
  const skills = [
    { label: 'React', icon: '⚛️' },
    { label: 'Next.js', icon: '⏭️' },
    { label: 'TypeScript', icon: 'TS' },
    { label: 'Tailwind CSS', icon: '🌬️' },
    { label: 'UI Design', icon: '🎨' },
    { label: 'Responsive Layouts', icon: '📱' },
  ];

  return (
    <section id="about" className="portfolio-panel space-y-10 p-8 sm:p-10">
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
              <span key={skill.label} className="flex items-center gap-3 rounded-2xl border border-slate-300/70 bg-white/70 px-4 py-3 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-300">
                <span aria-hidden="true" className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cyan-500/10 text-base text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-300">
                  {skill.icon}
                </span>
                {skill.label}
              </span>
            ))}
          </div>
          <p>
            I focus on reusable components, strong folder structure, and user-friendly navigation patterns. I also enjoy learning new design systems and improving web performance.
          </p>
        </div>
        <div className="rounded-[2rem] border border-white/70 bg-slate-50/85 p-8 text-center shadow-xl shadow-cyan-950/10 backdrop-blur dark:border-slate-700/70 dark:bg-slate-950/80">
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
          <h3 className="text-xl font-semibold text-slate-950 dark:text-slate-100">Jonathan Marl S. Echeche</h3>
          <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300">
            I am currently building portfolio projects and refining the frontend experience for clients and collaborators. I enjoy problem solving, working with APIs, and delivering polished layouts.
          </p>
        </div>
      </div>
    </section>
  );
}
