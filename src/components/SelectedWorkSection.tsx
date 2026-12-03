import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -5;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 5;
    setTilt({ rx, ry });
  };

  return (
    <article
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className="project-reveal group flex flex-col overflow-hidden rounded-3xl border border-[#1c1b18]/12 bg-[#fcfaf5] shadow-[0_22px_55px_rgba(28,27,24,0.06)] transition-transform duration-200 ease-out"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-[#1c1b18]/10 bg-[#ede7dc]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2">
          <span className="font-mono-arch rounded-full bg-[#fcfaf5]/90 px-3 py-1 text-[11px] font-medium text-[#1c1b18] backdrop-blur-sm">
            {project.index}
          </span>
          <span className="font-mono-arch rounded-full bg-[#1c1b18]/85 px-3 py-1 text-[11px] text-[#fcfaf5]">
            {project.year}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <span className="font-mono-arch text-[11px] tracking-[0.18em] text-[#9a7b4f] uppercase">
          {project.category}
        </span>

        <h3 className="font-display mt-2 text-3xl font-semibold text-[#1c1b18]">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#57534a]">{project.shortDesc}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono-arch rounded-full border border-[#1c1b18]/12 bg-[#ede7dc]/80 px-3 py-1 text-[11px] text-[#1c1b18]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 border-t border-[#1c1b18]/10 pt-5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="font-mono-arch inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#1c1b18] uppercase transition-colors hover:text-[#6e5430]"
          >
            View Project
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
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="mx-auto w-full max-w-7xl px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#1c1b18]/12 pb-6">
        <div>
          <span className="font-mono-arch text-xs tracking-[0.2em] text-[#9a7b4f] uppercase">
            03 / SELECTED WORK
          </span>
          <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight text-[#1c1b18] sm:text-5xl">
            Architectural Case Studies
          </h2>
        </div>
        <span className="font-mono-arch text-xs text-[#57534a] uppercase">
          4 VERIFIED BUILDS · FULL-STACK &amp; REACT
        </span>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
        ))}
      </div>
    </section>
  );
}
