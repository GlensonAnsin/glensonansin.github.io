import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { inProgress, profile, projects, type Project } from '../data/personal-information';
import { runTransition, tiltHandlers } from '../hooks/interactions';
import { ProjectDialog } from './project-dialog';

const filters = [
  { label: 'All', kinds: null },
  { label: 'Web', kinds: ['Web app', 'Website'] },
  { label: 'Mobile', kinds: ['Mobile app'] },
  { label: 'Developer tools', kinds: ['Developer tool'] },
];

interface CardProps {
  project: Project;
  featured: boolean;
  onOpen: () => void;
}

function ProjectCard({ project, featured, onOpen }: CardProps) {
  const name = `project-${project.name.toLowerCase().replaceAll(' ', '-')}`;

  return (
    <article
      style={{ '--vt': name } as CSSProperties}
      className={`project reveal ${featured ? 'grid gap-6 lg:col-span-2 lg:grid-cols-[1.6fr_1fr] lg:items-center lg:gap-12' : 'flex flex-col gap-5'}`}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Enlarge screenshot of ${project.name}`}
        {...tiltHandlers}
        className="tilt group relative flex aspect-[4/3] w-full cursor-zoom-in items-center overflow-hidden rounded-3xl p-5 sm:p-8"
        style={{ backgroundColor: project.stage }}
      >
        <img
          src={project.image}
          alt=""
          width={project.width}
          height={project.height}
          loading="lazy"
          className="mx-auto max-h-full w-auto max-w-full rounded-xl shadow-2xl transition-transform duration-500 motion-safe:group-hover:scale-[1.05]"
        />
        <span className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg transition duration-300 pointer-fine:translate-y-3 pointer-fine:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <Maximize2 size={15} aria-hidden />
          Enlarge
        </span>
      </button>
      <div>
        <h3 className={featured ? 'text-4xl font-bold tracking-tight sm:text-5xl' : 'text-3xl font-bold tracking-tight'}>
          {project.name}
        </h3>
        <p className="mt-2 text-muted">{project.kind}</p>
        <p className="mt-3 max-w-md text-lg">{project.description}</p>
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-link group/link mt-4">
          {project.linkLabel}
          <span className="sr-only"> for {project.name} (opens in a new tab)</span>
          <ArrowUpRight size={18} aria-hidden className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </a>
      </div>
    </article>
  );
}

export function Work() {
  const [filter, setFilter] = useState(filters[0]);
  const [open, setOpen] = useState<number | null>(null);
  const shown = projects.filter((p) => !filter.kinds || filter.kinds.includes(p.kind));

  return (
    <section id="work" className="border-t border-line py-20 sm:py-28">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="section-title reveal">Selected work</h2>
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {filters.map((option) => (
              <button
                key={option.label}
                type="button"
                aria-pressed={option === filter}
                onClick={() => runTransition('filter', () => setFilter(option))}
                className="btn btn-line aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <p role="status" className="sr-only">
          Showing {shown.length} {shown.length === 1 ? 'project' : 'projects'}
        </p>

        <div className="mt-12 grid gap-x-10 gap-y-16 lg:grid-cols-2">
          {shown.map((project, i) => (
            <ProjectCard
              key={project.name}
              project={project}
              featured={i === 0 && (!filter.kinds || shown.length === 1)}
              onOpen={() => setOpen(i)}
            />
          ))}
        </div>

        <div className="reveal mt-20 rounded-3xl border border-line bg-panel p-6 sm:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="text-2xl font-bold tracking-tight">In progress</h3>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-link">
              More on GitHub
              <ArrowUpRight size={18} aria-hidden />
            </a>
          </div>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {inProgress.map((item) => (
              <li key={item.name}>
                <p className="font-display text-xl font-semibold">{item.name}</p>
                <p className="mt-2 text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ProjectDialog projects={shown} index={open} onChange={setOpen} />
    </section>
  );
}
