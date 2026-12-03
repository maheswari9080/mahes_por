import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1b18]/60 p-4 backdrop-blur-sm sm:p-8"
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#1c1b18]/15 bg-[#f6f2ea] p-6 shadow-2xl sm:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#1c1b18]/15 bg-[#fcfaf5] text-[#1c1b18] transition-colors hover:bg-[#1c1b18] hover:text-[#fcfaf5]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-6 aspect-[16/9] overflow-hidden rounded-2xl border border-[#1c1b18]/12 bg-[#ede7dc]">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-arch text-xs tracking-wider text-[#9a7b4f] uppercase">
            {project.index} // {project.category}
          </span>
          <span className="font-mono-arch rounded-full border border-[#1c1b18]/15 px-2.5 py-0.5 text-[11px] text-[#57534a]">
            {project.year}
          </span>
        </div>

        <h3
          id="project-modal-title"
          className="font-display mt-2 text-3xl font-semibold text-[#1c1b18] sm:text-4xl"
        >
          {project.title}
        </h3>

        <p className="mt-4 text-base leading-relaxed text-[#57534a]">{project.fullDesc}</p>

        <div className="mt-6 border-t border-[#1c1b18]/12 pt-6">
          <h4 className="font-mono-arch mb-3 text-xs font-semibold tracking-widest text-[#9a7b4f] uppercase">
            Key Architecture &amp; Deliverables
          </h4>
          <ul className="space-y-2 text-sm text-[#1c1b18]">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a7b4f]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono-arch rounded-full border border-[#1c1b18]/14 bg-[#ede7dc] px-3.5 py-1.5 text-xs text-[#1c1b18]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
