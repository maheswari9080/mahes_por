import { Suspense, lazy } from 'react';
import { ArrowUpRight, Download, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { WebGLErrorBoundary } from './three/WebGLErrorBoundary';

const HeroArchitectureScene = lazy(() => import('./three/HeroArchitectureScene'));

interface HeroSectionProps {
  scrollProgress: number;
}

export default function HeroSection({ scrollProgress }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden border-b border-[#141517]/10 px-6 pt-12 pb-16 md:px-12 lg:px-20"
    >
      <WebGLErrorBoundary fallback={null}>
        <Suspense fallback={null}>
          <HeroArchitectureScene scrollProgress={scrollProgress} />
        </Suspense>
      </WebGLErrorBoundary>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-xl">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-[#52555c]">
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[#1e40af]" />
              <span>{PROFILE.availability}</span>
            </span>
            <span className="hidden text-[#141517]/25 sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#1e40af]" />
              {PROFILE.location}
            </span>
          </p>

          <h1 className="mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-[#141517] sm:text-5xl lg:text-6xl">
            Building practical web apps{' '}
            <span className="font-semibold italic text-[#1e40af]">and applied AI tools.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52555c] sm:text-lg">
            {PROFILE.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-lg bg-[#141517] px-5 py-3 text-sm font-medium text-[#ffffff] transition-all duration-150 hover:bg-[#1e40af] active:scale-[0.98]"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#141517]/15 bg-[#ffffff] px-5 py-3 text-sm font-medium text-[#141517] transition-colors duration-150 hover:border-[#141517]/35 hover:bg-[#f0f0ec] active:scale-[0.98]"
            >
              <Download className="h-4 w-4 text-[#52555c]" />
              Resume (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
