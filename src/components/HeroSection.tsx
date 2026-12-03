import { Suspense, lazy } from 'react';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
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
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-6 pt-28 pb-10 md:px-12 lg:px-20"
    >
      <WebGLErrorBoundary fallback={null}>
        <Suspense fallback={null}>
          <HeroArchitectureScene scrollProgress={scrollProgress} />
        </Suspense>
      </WebGLErrorBoundary>

      {/* Architectural Metadata Header */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-b border-[#1c1b18]/12 pb-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-arch inline-flex items-center gap-2 rounded-full border border-[#9a7b4f]/35 bg-[#ede7dc]/85 px-3.5 py-1 text-[11px] font-medium tracking-wider text-[#6e5430] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9a7b4f]" />
            {PROFILE.availability}
          </span>
          <span className="font-mono-arch inline-flex items-center gap-1.5 text-xs text-[#57534a]">
            <MapPin className="h-3.5 w-3.5 text-[#9a7b4f]" />
            {PROFILE.location}
          </span>
        </div>
        <span className="font-mono-arch text-[11px] tracking-[0.2em] text-[#57534a] uppercase">
          DIGITAL ARCHITECTURE · EDITION 2026
        </span>
      </div>

      {/* Main Editorial Copy */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl py-12">
        <div className="max-w-3xl">
          <p className="font-mono-arch mb-4 text-xs tracking-[0.22em] text-[#9a7b4f] uppercase">
            {PROFILE.name} — {PROFILE.title}
          </p>

          <h1 className="font-display text-5xl leading-[0.94] font-semibold tracking-[-0.025em] text-[#1c1b18] sm:text-7xl lg:text-[5.5rem]">
            DESIGNING IDEAS <br />
            <span className="italic text-[#6e5430]">INTO REALITY.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#57534a] sm:text-lg">
            {PROFILE.heroSubtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-[#1c1b18] px-6 py-3.5 text-sm font-medium text-[#fcfaf5] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#6e5430]"
            >
              Explore My Work
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-[#1c1b18]/20 bg-[#fcfaf5]/85 px-6 py-3.5 text-sm font-medium text-[#1c1b18] transition-colors duration-200 hover:border-[#9a7b4f] hover:bg-[#ede7dc]"
            >
              Discover My Story
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-[#1c1b18]/12 pt-5">
        <a
          href="#about"
          className="font-mono-arch group inline-flex items-center gap-2.5 text-xs tracking-[0.18em] text-[#57534a] uppercase transition-colors hover:text-[#1c1b18]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1c1b18]/20 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:border-[#9a7b4f]">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
          Scroll to Enter Exhibition
        </a>
        <span className="font-mono-arch hidden text-[11px] text-[#57534a] sm:inline">
          01 / 06 — HERO PAVILION
        </span>
      </div>
    </section>
  );
}
