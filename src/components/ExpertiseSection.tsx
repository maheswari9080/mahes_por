import { useState } from 'react';
import { EXPERTISE, type ExpertiseCluster } from '../data/portfolio';

function GeometricDiagram({
  type,
  active,
}: {
  type: ExpertiseCluster['geometry'];
  active: boolean;
}) {
  const stroke = active ? '#9a7b4f' : '#57534a';
  const fill = active ? 'rgba(154, 123, 79, 0.14)' : 'rgba(237, 231, 220, 0.6)';

  if (type === 'monolith') {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14 transition-transform duration-500" aria-hidden="true">
        <rect x="16" y="12" width="22" height="56" fill={fill} stroke={stroke} strokeWidth="1.5" />
        <rect x="42" y="24" width="22" height="44" fill="none" stroke={stroke} strokeWidth="1.5" />
        <line x1="10" y1="68" x2="70" y2="68" stroke={stroke} strokeWidth="1.5" />
      </svg>
    );
  }
  if (type === 'arch') {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14 transition-transform duration-500" aria-hidden="true">
        <path
          d="M18 68 V38 A22 22 0 0 1 62 38 V68 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.5"
        />
        <circle cx="40" cy="38" r="7" fill="none" stroke={stroke} strokeWidth="1.5" />
      </svg>
    );
  }
  if (type === 'prism') {
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14 transition-transform duration-500" aria-hidden="true">
        <polygon points="40,12 66,58 14,58" fill={fill} stroke={stroke} strokeWidth="1.5" />
        <line x1="40" y1="12" x2="40" y2="58" stroke={stroke} strokeWidth="1.2" />
        <circle cx="40" cy="42" r="4" fill={stroke} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className="h-14 w-14 transition-transform duration-500" aria-hidden="true">
      <rect x="14" y="14" width="22" height="22" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <rect x="44" y="14" width="22" height="22" fill="none" stroke={stroke} strokeWidth="1.5" />
      <rect x="14" y="44" width="22" height="22" fill="none" stroke={stroke} strokeWidth="1.5" />
      <rect x="44" y="44" width="22" height="22" fill={fill} stroke={stroke} strokeWidth="1.5" />
    </svg>
  );
}

export default function ExpertiseSection() {
  const [activeId, setActiveId] = useState<string>(EXPERTISE[0].id);

  return (
    <section
      id="expertise"
      className="mx-auto w-full max-w-7xl px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#1c1b18]/12 pb-6">
        <div>
          <span className="font-mono-arch text-xs tracking-[0.2em] text-[#9a7b4f] uppercase">
            04 / EXPERTISE
          </span>
          <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight text-[#1c1b18] sm:text-5xl">
            Technical Disciplines
          </h2>
        </div>
        <span className="font-mono-arch text-xs text-[#57534a] uppercase">
          SELECT A CLUSTER TO INSPECT
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {EXPERTISE.map((cluster) => {
          const isActive = cluster.id === activeId;
          return (
            <button
              key={cluster.id}
              type="button"
              onClick={() => setActiveId(cluster.id)}
              onMouseEnter={() => setActiveId(cluster.id)}
              aria-pressed={isActive}
              className={`group flex flex-col justify-between rounded-3xl border p-7 text-left transition-all duration-300 ${
                isActive
                  ? 'border-[#9a7b4f] bg-[#fcfaf5] shadow-[0_22px_55px_rgba(28,27,24,0.08)]'
                  : 'border-[#1c1b18]/12 bg-[#ede7dc]/45 hover:border-[#9a7b4f]/50 hover:bg-[#fcfaf5]'
              }`}
            >
              <div className="flex w-full items-start justify-between gap-4">
                <div>
                  <span className="font-mono-arch text-xs tracking-widest text-[#9a7b4f]">
                    {cluster.index}
                  </span>
                  <h3 className="font-display mt-1 text-3xl font-semibold text-[#1c1b18]">
                    {cluster.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#57534a]">{cluster.subtitle}</p>
                </div>
                <GeometricDiagram type={cluster.geometry} active={isActive} />
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#1c1b18]/10 pt-5">
                {cluster.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`font-mono-arch rounded-full border px-3 py-1 text-xs transition-colors ${
                      isActive
                        ? 'border-[#9a7b4f]/40 bg-[#ede7dc] text-[#1c1b18]'
                        : 'border-[#1c1b18]/12 bg-[#fcfaf5] text-[#57534a]'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
