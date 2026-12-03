import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

export default function AboutSection() {
  const [imgMissing, setImgMissing] = useState(false);

  return (
    <section
      id="about"
      className="mx-auto w-full max-w-7xl px-6 py-20 md:px-12 lg:px-20 lg:py-24"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Portrait & Quick Facts */}
        <div className="lg:col-span-4">
          <div className="overflow-hidden rounded-xl border border-[#141517]/10 bg-[#f0f0ec]">
            <div className="aspect-[4/5] w-full overflow-hidden">
              {!imgMissing ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt="Maheswari M"
                  loading="lazy"
                  onError={() => setImgMissing(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-4xl font-bold text-[#1e40af]">
                  MM
                </div>
              )}
            </div>
          </div>

          <dl className="mt-5 divide-y divide-[#141517]/10 border-y border-[#141517]/10 text-sm">
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-[#52555c]">Based in</dt>
              <dd className="font-medium text-[#141517]">{PROFILE.location}</dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-[#52555c]">Degree</dt>
              <dd className="font-medium text-[#141517]">MCA (2025–2027)</dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-[#52555c]">Languages</dt>
              <dd className="font-medium text-[#141517]">{PROFILE.languages.join(', ')}</dd>
            </div>
          </dl>
        </div>

        {/* Right: First-person Bio & Focus */}
        <div className="lg:col-span-8">
          <h2 className="text-3xl font-bold tracking-tight text-[#141517] sm:text-4xl">
            About
          </h2>

          <p className="mt-6 max-w-[65ch] text-lg leading-relaxed font-medium text-[#141517] sm:text-xl">
            {PROFILE.summary}
          </p>

          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#52555c]">
            {PROFILE.philosophy}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#141517]/10 pt-8 sm:grid-cols-2">
            <div>
              <h3 className="font-mono-tech text-xs font-medium tracking-wider text-[#1e40af] uppercase">
                What I work on
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#141517]">
                {PROFILE.interests.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1e40af]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs font-medium tracking-wider text-[#52555c] uppercase">
                How I work
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#141517]">
                {PROFILE.softSkills.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141517]/35" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
