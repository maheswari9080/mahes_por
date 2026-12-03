import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Projects' },
  { id: 'expertise', label: 'Stack' },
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
    <header className="sticky top-0 z-40 border-b border-[#141517]/10 bg-[#f8f8f6]/90 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6 md:px-12 lg:px-20"
      >
        <a
          href="#home"
          className="text-sm font-semibold tracking-tight text-[#141517] transition-colors hover:text-[#1e40af]"
        >
          {PROFILE.name}
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#141517] text-[#ffffff]'
                    : 'text-[#52555c] hover:bg-[#f0f0ec] hover:text-[#141517]'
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
            className="inline-flex items-center gap-2 rounded-lg border border-[#141517]/12 bg-[#ffffff] px-3 py-1.5 text-xs font-medium text-[#52555c] transition-colors hover:border-[#141517]/30 hover:text-[#141517]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="font-mono-tech hidden rounded border border-[#141517]/15 bg-[#f8f8f6] px-1.5 py-0.5 text-[10px] text-[#52555c] lg:inline">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#141517]/12 bg-[#ffffff] text-[#141517] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-[#141517]/10 bg-[#f8f8f6] px-6 py-3 md:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#141517] text-[#ffffff]'
                      : 'text-[#52555c] hover:bg-[#f0f0ec] hover:text-[#141517]'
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
