import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="project-card group flex flex-col overflow-hidden rounded-xl border border-[#141517]/10 bg-[#ffffff] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#141517]/25 hover:shadow-[0_12px_32px_rgba(20,21,23,0.06)]">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-[#141517]/10 bg-[#f0f0ec]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech text-xs font-medium text-[#1e40af]">
            {project.category}
          </span>
          <span className="font-mono-tech text-xs text-[#52555c]">{project.year}</span>
        </div>

        <h3 className="mt-2 text-xl font-bold tracking-tight text-[#141517]">
          {project.title}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#52555c]">
          {project.shortDesc}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech rounded-lg border border-[#141517]/10 bg-[#f8f8f6] px-2.5 py-1 text-[11px] text-[#141517]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 border-t border-[#141517]/10 pt-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141517] transition-colors hover:text-[#1e40af]"
          >
            View details
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function SelectedWorkSection({
  onSelectProject,
}: {
  onSelectProject: (project: ProjectItem) => void;
}) {
  return (
    <section
      id="work"
      className="mx-auto w-full max-w-7xl border-t border-[#141517]/10 px-6 py-20 md:px-12 lg:px-20 lg:py-24"
    >
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-[#141517] sm:text-4xl">
          Selected Projects
        </h2>
        <p className="mt-2 text-base text-[#52555c]">
          Web applications built with React, PHP, JavaScript, and responsive CSS.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
        ))}
      </div>
    </section>
  );
}
