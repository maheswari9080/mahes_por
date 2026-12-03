import { EXPERTISE } from '../data/portfolio';

export default function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="mx-auto w-full max-w-7xl border-t border-[#141517]/10 px-6 py-20 md:px-12 lg:px-20 lg:py-24"
    >
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-[#141517] sm:text-4xl">
          Technical Stack
        </h2>
        <p className="mt-2 text-base text-[#52555c]">
          Languages, frameworks, and tools I use across web development and applied AI.
        </p>
      </div>

      <div className="divide-y divide-[#141517]/10 border-y border-[#141517]/10">
        {EXPERTISE.map((cluster) => (
          <div
            key={cluster.id}
            className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-center md:gap-8"
          >
            <div className="md:col-span-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono-tech text-xs text-[#1e40af]">{cluster.index}</span>
                <h3 className="text-lg font-semibold text-[#141517]">{cluster.title}</h3>
              </div>
              <p className="mt-1 pl-7 text-sm text-[#52555c]">{cluster.subtitle}</p>
            </div>

            <div className="flex flex-wrap gap-2 md:col-span-8">
              {cluster.skills.map((skill) => (
                <span
                  key={skill}
                  className="font-mono-tech rounded-lg border border-[#141517]/10 bg-[#ffffff] px-3 py-1.5 text-xs font-medium text-[#141517]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
