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
      badge: 'Project',
      title: p.title,
      sub: `${p.category} · ${p.technologies.join(', ')}`,
      searchText: `${p.title} ${p.category} ${p.shortDesc} ${p.technologies.join(' ')}`.toLowerCase(),
      project: p,
    }));

    const expertiseItems: SpotlightItem[] = EXPERTISE.map((e) => ({
      id: `exp-${e.id}`,
      type: 'expertise',
      badge: 'Stack',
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
      aria-label="Search portfolio"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#141517]/50 p-4 pt-16 backdrop-blur-sm sm:pt-24"
    >
      <div className="flex max-h-[78vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#141517]/15 bg-[#ffffff] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[#141517]/10 px-4 py-3">
          <Search className="h-4 w-4 text-[#1e40af]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            placeholder="Search projects, skills, Azure AI, Datathon, credentials..."
            aria-label="Search portfolio items"
            className="flex-1 bg-transparent text-sm text-[#141517] placeholder:text-[#52555c]/75 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg border border-[#141517]/12 p-1.5 text-[#52555c] hover:bg-[#141517] hover:text-[#ffffff]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-b border-[#141517]/10 bg-[#f8f8f6] px-4 py-2.5">
          {(
            [
              ['all', 'All'],
              ['project', 'Projects'],
              ['expertise', 'Stack'],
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
              className={`font-mono-tech rounded-lg border px-2.5 py-1 text-[11px] transition-colors ${
                scope === id
                  ? 'border-[#141517] bg-[#141517] text-[#ffffff]'
                  : 'border-[#141517]/12 bg-[#ffffff] text-[#52555c] hover:text-[#141517]'
              }`}
            >
              {label}
            </button>
          ))}
          <span className="font-mono-tech ml-auto text-[11px] text-[#52555c]">
            {results.length} shown
          </span>
        </div>

        <div className="flex-1 space-y-1 overflow-y-auto p-3">
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#52555c]">
              No matches for &ldquo;{query}&rdquo;. Try React, Python, Azure, or Datathon.
            </p>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => activateItem(item)}
                onMouseEnter={() => setSelectedIdx(idx)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                  idx === selectedIdx
                    ? 'border-[#1e40af]/40 bg-[#f8f8f6]'
                    : 'border-transparent bg-[#ffffff] hover:bg-[#f8f8f6]'
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-[#141517]">
                    {highlight(item.title, query)}
                  </div>
                  <div className="truncate text-xs text-[#52555c]">
                    {highlight(item.sub, query)}
                  </div>
                </div>
                <span className="font-mono-tech inline-flex shrink-0 items-center gap-1 rounded-md border border-[#141517]/10 bg-[#f0f0ec] px-2 py-0.5 text-[10px] text-[#1e40af] uppercase">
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
