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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141517]/55 p-4 backdrop-blur-sm sm:p-8"
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#141517]/15 bg-[#ffffff] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg border border-[#141517]/15 bg-[#f8f8f6] text-[#141517] transition-colors hover:bg-[#141517] hover:text-[#ffffff]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-6 aspect-[16/9] overflow-hidden rounded-lg border border-[#141517]/10 bg-[#f0f0ec]">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono-tech text-xs font-medium text-[#1e40af]">
            {project.category}
          </span>
          <span className="font-mono-tech rounded-lg border border-[#141517]/12 bg-[#f8f8f6] px-2.5 py-0.5 text-[11px] text-[#52555c]">
            {project.year}
          </span>
        </div>

        <h3
          id="project-modal-title"
          className="mt-2 text-2xl font-bold tracking-tight text-[#141517] sm:text-3xl"
        >
          {project.title}
        </h3>

        <p className="mt-3 text-base leading-relaxed text-[#52555c]">{project.fullDesc}</p>

        <div className="mt-6 border-t border-[#141517]/10 pt-5">
          <h4 className="font-mono-tech mb-3 text-xs font-medium tracking-wider text-[#1e40af] uppercase">
            Highlights
          </h4>
          <ul className="space-y-2 text-sm text-[#141517]">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1e40af]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech rounded-lg border border-[#141517]/12 bg-[#f8f8f6] px-3 py-1.5 text-xs text-[#141517]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
