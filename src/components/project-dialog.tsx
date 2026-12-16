import { useEffect, useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Project } from '../data/personal-information';

interface Props {
  projects: Project[];
  index: number | null;
  onChange: (index: number | null) => void;
}

export function ProjectDialog({ projects, index, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const project = index === null ? null : projects[index];

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  const step = (by: number) => {
    if (index !== null) onChange((index + by + projects.length) % projects.length);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-dialog-title"
      onClose={() => onChange(null)}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      }}
      className="viewer m-auto w-[min(64rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-3xl border border-line bg-panel p-0 text-ink shadow-2xl"
    >
      {project && (
        <div>
          <div className="flex h-[min(60dvh,34rem)] items-center justify-center p-4 sm:p-8" style={{ backgroundColor: project.stage }}>
            <img
              key={project.name}
              src={project.image}
              alt={`Screenshot of ${project.name}`}
              width={project.width}
              height={project.height}
              className="word max-h-full w-auto max-w-full rounded-xl shadow-2xl"
            />
          </div>
          <div className="flex flex-wrap items-end justify-between gap-5 p-5 sm:p-8">
            <div>
              <h3 id="project-dialog-title" className="text-3xl font-bold tracking-tight">
                {project.name}
              </h3>
              <p className="mt-2 max-w-md">{project.description}</p>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-link mt-3">
                {project.linkLabel}
                <ArrowUpRight size={18} aria-hidden />
              </a>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => step(-1)} disabled={projects.length < 2} aria-label="Previous project" className="btn btn-line w-11 px-0 disabled:opacity-40">
                <ChevronLeft size={18} aria-hidden />
              </button>
              <button type="button" onClick={() => step(1)} disabled={projects.length < 2} aria-label="Next project" className="btn btn-line w-11 px-0 disabled:opacity-40">
                <ChevronRight size={18} aria-hidden />
              </button>
              <button type="button" onClick={() => ref.current?.close()} className="btn btn-solid">
                <X size={18} aria-hidden />
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
