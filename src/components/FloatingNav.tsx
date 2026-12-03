import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Selected Work' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

interface FloatingNavProps {
  activeSection: string;
  onOpenSearch: () => void;
}

export default function FloatingNav({ activeSection, onOpenSearch }: FloatingNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-5 left-1/2 z-50 w-[min(94vw,980px)] -translate-x-1/2">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-between gap-2 rounded-full border border-[#1c1b18]/12 bg-[#fcfaf5]/90 px-4 py-2 shadow-[0_14px_40px_rgba(28,27,24,0.08)] backdrop-blur-md"
      >
        <a
          href="#home"
          className="font-mono-arch flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#1c1b18] uppercase"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#9a7b4f]" />
          {PROFILE.brand}
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#1c1b18] text-[#fcfaf5]'
                    : 'text-[#57534a] hover:bg-[#ede7dc] hover:text-[#1c1b18]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search portfolio (Ctrl+K)"
            className="font-mono-arch inline-flex items-center gap-1.5 rounded-full border border-[#1c1b18]/14 bg-[#ede7dc]/70 px-3 py-1.5 text-[11px] font-medium text-[#1c1b18] transition-colors hover:bg-[#1c1b18] hover:text-[#fcfaf5]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-current/20 px-1 text-[10px] opacity-75 lg:inline">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1c1b18]/14 text-[#1c1b18] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mt-2 rounded-3xl border border-[#1c1b18]/12 bg-[#fcfaf5]/96 p-3 shadow-xl backdrop-blur-md md:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-2xl px-3.5 py-2.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1c1b18] text-[#fcfaf5]'
                      : 'text-[#57534a] hover:bg-[#ede7dc] hover:text-[#1c1b18]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
