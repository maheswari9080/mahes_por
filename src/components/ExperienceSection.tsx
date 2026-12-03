import { useMemo, useState } from 'react';
import { ExternalLink, Search, X } from 'lucide-react';
import { TIMELINE } from '../data/portfolio';
import { CREDENTIALS } from '../data/credentials';

const FOLDERS = [
  { id: 'all', label: 'All Verified' },
  { id: 'Internship', label: 'Internships (36)' },
  { id: 'Online course cer', label: 'Courses & AI (95)' },
  { id: 'Extra certi', label: 'Datathon & Extra (2)' },
];

export default function ExperienceSection() {
  const [folder, setFolder] = useState('all');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const filteredCredentials = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CREDENTIALS.filter((item) => {
      const folderMatch = folder === 'all' || item.folder === folder;
      const queryMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.folder.toLowerCase().includes(q);
      return folderMatch && queryMatch;
    });
  }, [folder, query]);

  const visibleCredentials = useMemo(() => {
    if (showAll || query.trim().length > 0) return filteredCredentials;
    return filteredCredentials.slice(0, 9);
  }, [filteredCredentials, showAll, query]);

  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-7xl px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#1c1b18]/12 pb-6">
        <div>
          <span className="font-mono-arch text-xs tracking-[0.2em] text-[#9a7b4f] uppercase">
            05 / EXPERIENCE &amp; CREDENTIALS
          </span>
          <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight text-[#1c1b18] sm:text-5xl">
            Timeline &amp; Verified Archive
          </h2>
        </div>
        <span className="font-mono-arch text-xs text-[#57534a] uppercase">
          EDUCATION · INTERNSHIPS · {CREDENTIALS.length} CREDENTIALS
        </span>
      </div>

      {/* Clean Editorial Vertical Timeline */}
      <div className="relative space-y-6 border-l border-[#1c1b18]/18 pl-6 sm:pl-10">
        {TIMELINE.map((entry) => (
          <article
            key={entry.id}
            className="relative rounded-3xl border border-[#1c1b18]/12 bg-[#fcfaf5] p-6 shadow-[0_14px_40px_rgba(28,27,24,0.04)] sm:p-8"
          >
            <span
              className="absolute top-8 -left-[31px] h-3 w-3 rounded-full border-2 border-[#f6f2ea] bg-[#9a7b4f] sm:-left-[47px]"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-arch text-xs font-medium tracking-wider text-[#9a7b4f] uppercase">
                {entry.kind}
              </span>
              <span className="font-mono-arch text-xs text-[#57534a]">{entry.period}</span>
            </div>

            <h3 className="font-display mt-2 text-2xl font-semibold text-[#1c1b18] sm:text-3xl">
              {entry.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#6e5430]">{entry.organization}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#57534a]">{entry.description}</p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {entry.highlights.map((h) => (
                <li
                  key={h}
                  className="font-mono-arch rounded-full border border-[#1c1b18]/10 bg-[#ede7dc]/75 px-3 py-1 text-[11px] text-[#1c1b18]"
                >
                  {h}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Verified Credential Vault */}
      <div className="mt-16 rounded-3xl border border-[#1c1b18]/12 bg-[#fcfaf5] p-6 shadow-[0_20px_55px_rgba(28,27,24,0.05)] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1c1b18]/10 pb-5">
          <div>
            <span className="font-mono-arch text-xs tracking-widest text-[#9a7b4f] uppercase">
              VERIFIED DOCUMENT VAULT
            </span>
            <h3 className="font-display mt-1 text-2xl font-semibold text-[#1c1b18]">
              Certificates, Internships &amp; Datathon Records
            </h3>
          </div>
          <span className="font-mono-arch text-xs text-[#57534a]">
            {filteredCredentials.length} of {CREDENTIALS.length} files
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 basis-64">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#57534a]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter Azure AI, IBM Datathon, Python, Edunet..."
              aria-label="Filter verified credentials"
              className="w-full rounded-full border border-[#1c1b18]/15 bg-[#f6f2ea] py-2.5 pr-9 pl-10 text-sm text-[#1c1b18] placeholder:text-[#57534a]/70 focus:border-[#9a7b4f] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear filter"
                className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-[#ede7dc] text-[#1c1b18]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {FOLDERS.map((f) => {
              const active = folder === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFolder(f.id);
                    setShowAll(false);
                  }}
                  className={`font-mono-arch rounded-full border px-3.5 py-2 text-[11px] transition-colors ${
                    active
                      ? 'border-[#1c1b18] bg-[#1c1b18] text-[#fcfaf5]'
                      : 'border-[#1c1b18]/14 bg-[#f6f2ea] text-[#57534a] hover:border-[#9a7b4f] hover:text-[#1c1b18]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {visibleCredentials.length === 0 ? (
          <p className="py-10 text-center text-sm text-[#57534a]">
            No verified files match "{query}". Clear the search to view all records.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCredentials.map((cred) => (
              <a
                key={cred.path}
                href={encodeURI(cred.path)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-2xl border border-[#1c1b18]/10 bg-[#f6f2ea]/75 p-4 transition-all hover:border-[#9a7b4f] hover:bg-[#fcfaf5]"
              >
                <div className="min-w-0">
                  <span className="font-mono-arch block text-[10px] tracking-wider text-[#9a7b4f] uppercase">
                    {cred.ext} · {cred.folder}
                  </span>
                  <strong className="mt-1 block truncate text-sm font-medium text-[#1c1b18]">
                    {cred.title}
                  </strong>
                </div>
                <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-[#57534a] transition-colors group-hover:text-[#9a7b4f]" />
              </a>
            ))}
          </div>
        )}

        {!query.trim() && filteredCredentials.length > 9 && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="font-mono-arch rounded-full border border-[#1c1b18]/18 bg-[#ede7dc] px-5 py-2.5 text-xs font-medium text-[#1c1b18] transition-colors hover:bg-[#1c1b18] hover:text-[#fcfaf5]"
            >
              {showAll
                ? 'Show Compact View (9)'
                : `Show All ${filteredCredentials.length} Credentials`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
