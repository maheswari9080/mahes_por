import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

export default function AboutSection() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgMissing, setImgMissing] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
    setTilt({ rx, ry });
  };

  return (
    <section
      id="about"
      className="relative mx-auto w-full max-w-7xl px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#1c1b18]/12 pb-6">
        <div>
          <span className="font-mono-arch text-xs tracking-[0.2em] text-[#9a7b4f] uppercase">
            02 / PERSONAL STORY
          </span>
          <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight text-[#1c1b18] sm:text-5xl">
            About Maheswari M
          </h2>
        </div>
        <span className="font-mono-arch text-xs text-[#57534a] uppercase">
          THANJAVUR · TAMIL NADU · INDIA
        </span>
      </div>

      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Asymmetrical Portrait Arch with 3D Tilt */}
        <div className="lg:col-span-5">
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
            className="mx-auto max-w-sm rounded-t-[200px] rounded-b-3xl border border-[#1c1b18]/12 bg-[#fcfaf5] p-4 shadow-[0_26px_65px_rgba(28,27,24,0.08)] transition-transform duration-200 ease-out"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[185px] rounded-b-2xl border border-[#1c1b18]/10 bg-[#ede7dc]">
              {!imgMissing ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt="Maheswari M portrait"
                  loading="lazy"
                  onError={() => setImgMissing(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="font-display flex h-full w-full items-center justify-center text-6xl font-semibold text-[#6e5430]">
                  MM
                </div>
              )}
            </div>
            <div className="mt-4 flex items-baseline justify-between px-2">
              <span className="font-mono-arch text-[11px] tracking-widest text-[#9a7b4f] uppercase">
                FIG. 01 // PORTRAIT
              </span>
              <span className="font-display text-xl font-semibold text-[#1c1b18]">
                {PROFILE.name}
              </span>
            </div>
          </div>
        </div>

        {/* Editorial Biography & Philosophy */}
        <div className="space-y-8 lg:col-span-7">
          <p className="font-display text-2xl leading-snug font-medium text-[#1c1b18] sm:text-3xl">
            {PROFILE.summary}
          </p>

          <p className="text-base leading-relaxed text-[#57534a]">{PROFILE.philosophy}</p>

          <div className="grid grid-cols-1 gap-6 border-t border-[#1c1b18]/12 pt-8 sm:grid-cols-2">
            <div>
              <h3 className="font-mono-arch mb-3 text-xs font-semibold tracking-[0.18em] text-[#9a7b4f] uppercase">
                Creative &amp; Technical Focus
              </h3>
              <ul className="space-y-2 text-sm text-[#1c1b18]">
                {PROFILE.interests.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a7b4f]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono-arch mb-3 text-xs font-semibold tracking-[0.18em] text-[#9a7b4f] uppercase">
                Core Strengths &amp; Languages
              </h3>
              <ul className="space-y-2 text-sm text-[#1c1b18]">
                {PROFILE.softSkills.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1c1b18]/40" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {PROFILE.languages.map((lang) => (
                  <span
                    key={lang}
                    className="font-mono-arch rounded-full border border-[#1c1b18]/14 bg-[#ede7dc] px-3 py-1 text-[11px] text-[#1c1b18]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
