import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Search, X } from 'lucide-react';
import { EXPERTISE, PROJECTS, TIMELINE, type ProjectItem } from '../data/portfolio';
import { CREDENTIALS } from '../data/credentials';

interface SpotlightItem {
  id: string;
  type: 'project' | 'expertise' | 'timeline' | 'credential';
  badge: string;
  title: string;
  sub: string;
  searchText: string;
  href?: string;
  sectionId?: string;
  project?: ProjectItem;
}

interface SpotlightSearchProps {
  open: boolean;
  onClose: () => void;
  onOpenProject: (project: ProjectItem) => void;
}

function highlight(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, i) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark key={i} className="rt-mark">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function SpotlightSearch({
  open,
  onClose,
  onOpenProject,
}: SpotlightSearchProps) {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'all' | SpotlightItem['type']>('all');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const index = useMemo<SpotlightItem[]>(() => {
    const projectItems: SpotlightItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      type: 'project',
      badge: 'Work',
      title: p.title,
      sub: `${p.category} · ${p.technologies.join(', ')}`,
      searchText: `${p.title} ${p.category} ${p.shortDesc} ${p.technologies.join(' ')}`.toLowerCase(),
      project: p,
    }));

    const expertiseItems: SpotlightItem[] = EXPERTISE.map((e) => ({
      id: `exp-${e.id}`,
      type: 'expertise',
      badge: 'Expertise',
      title: e.title,
      sub: e.skills.join(', '),
      searchText: `${e.title} ${e.subtitle} ${e.skills.join(' ')}`.toLowerCase(),
      sectionId: 'expertise',
    }));

    const timelineItems: SpotlightItem[] = TIMELINE.map((t) => ({
      id: `time-${t.id}`,
      type: 'timeline',
      badge: t.kind,
      title: t.title,
      sub: `${t.organization} · ${t.period}`,
      searchText: `${t.title} ${t.organization} ${t.description} ${t.period}`.toLowerCase(),
      sectionId: 'experience',
    }));

    const credItems: SpotlightItem[] = CREDENTIALS.map((c) => ({
      id: `cred-${c.path}`,
      type: 'credential',
      badge: c.ext,
      title: c.title,
      sub: `${c.folder} · ${c.category}`,
      searchText: `${c.title} ${c.category} ${c.folder}`.toLowerCase(),
      href: encodeURI(c.path),
    }));

    return [...projectItems, ...expertiseItems, ...timelineItems, ...credItems];
  }, []);

  const results = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return index
      .filter((item) => {
        const scopeOk = scope === 'all' || item.type === scope;
        const textOk = terms.every((t) => item.searchText.includes(t));
        return scopeOk && textOk;
      })
      .slice(0, query.trim() ? 24 : 10);
  }, [index, query, scope]);

  useEffect(() => {
    if (open) {
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const activateItem = (item: SpotlightItem) => {
    if (item.project) {
      onClose();
      onOpenProject(item.project);
      return;
    }
    if (item.sectionId) {
      onClose();
      document.getElementById(item.sectionId)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      onClose();
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown' && results.length > 0) {
        e.preventDefault();
        setSelectedIdx((i) => (i + 1) % results.length);
      } else if (e.key === 'ArrowUp' && results.length > 0) {
        e.preventDefault();
        setSelectedIdx((i) => (i - 1 + results.length) % results.length);
      } else if (e.key === 'Enter' && results[selectedIdx]) {
        e.preventDefault();
        activateItem(results[selectedIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, selectedIdx, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Real-time portfolio search"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1c1b18]/55 p-4 pt-16 backdrop-blur-sm sm:pt-24"
    >
      <div className="flex max-h-[78vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#1c1b18]/15 bg-[#f6f2ea] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[#1c1b18]/12 bg-[#fcfaf5] px-5 py-3.5">
          <Search className="h-4 w-4 text-[#9a7b4f]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            placeholder="Search projects, skills, Azure AI, Datathon, credentials..."
            className="flex-1 bg-transparent text-sm text-[#1c1b18] placeholder:text-[#57534a]/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-full border border-[#1c1b18]/14 p-1.5 text-[#57534a] hover:bg-[#1c1b18] hover:text-[#fcfaf5]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-b border-[#1c1b18]/10 bg-[#ede7dc]/55 px-5 py-2.5">
          {(
            [
              ['all', 'All'],
              ['project', 'Work'],
              ['expertise', 'Expertise'],
              ['timeline', 'Timeline'],
              ['credential', 'Credentials'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setScope(id);
                setSelectedIdx(0);
              }}
              className={`font-mono-arch rounded-full border px-3 py-1 text-[11px] transition-colors ${
                scope === id
                  ? 'border-[#1c1b18] bg-[#1c1b18] text-[#fcfaf5]'
                  : 'border-[#1c1b18]/12 bg-[#fcfaf5] text-[#57534a] hover:text-[#1c1b18]'
              }`}
            >
              {label}
            </button>
          ))}
          <span className="font-mono-arch ml-auto text-[11px] text-[#6e5430]">
            {results.length} shown
          </span>
        </div>

        <div className="flex-1 space-y-1.5 overflow-y-auto p-3">
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#57534a]">
              No matches for "{query}". Try React, Python, Azure, or Datathon.
            </p>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => activateItem(item)}
                onMouseEnter={() => setSelectedIdx(idx)}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
                  idx === selectedIdx
                    ? 'border-[#9a7b4f] bg-[#fcfaf5]'
                    : 'border-transparent bg-[#fcfaf5]/60 hover:bg-[#fcfaf5]'
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-[#1c1b18]">
                    {highlight(item.title, query)}
                  </div>
                  <div className="truncate text-xs text-[#57534a]">
                    {highlight(item.sub, query)}
                  </div>
                </div>
                <span className="font-mono-arch inline-flex shrink-0 items-center gap-1 rounded-full border border-[#1c1b18]/12 bg-[#ede7dc] px-2.5 py-1 text-[10px] text-[#6e5430] uppercase">
                  {item.badge}
                  {item.href && <ExternalLink className="h-2.5 w-2.5" />}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
