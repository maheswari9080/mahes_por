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
      className="mx-auto w-full max-w-7xl border-t border-[#141517]/10 px-6 py-20 md:px-12 lg:px-20 lg:py-24"
    >
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-[#141517] sm:text-4xl">
          Education &amp; Experience
        </h2>
        <p className="mt-2 text-base text-[#52555c]">
          Academic background, virtual internships, and {CREDENTIALS.length} verified certificates.
        </p>
      </div>

      {/* Clean Editorial Timeline */}
      <div className="space-y-8 border-l border-[#141517]/15 pl-6 sm:pl-8">
        {TIMELINE.map((entry) => (
          <article key={entry.id} className="relative">
            <span
              className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-[#f8f8f6] bg-[#1e40af] sm:-left-[37px]"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <h3 className="text-lg font-bold text-[#141517] sm:text-xl">{entry.title}</h3>
                <span className="font-mono-tech text-xs text-[#1e40af]">{entry.kind}</span>
              </div>
              <span className="font-mono-tech text-xs text-[#52555c]">{entry.period}</span>
            </div>

            <p className="mt-1 text-sm font-medium text-[#52555c]">{entry.organization}</p>
            <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#52555c]">
              {entry.description}
            </p>

            <ul className="mt-3 flex flex-wrap gap-1.5">
              {entry.highlights.map((h) => (
                <li
                  key={h}
                  className="font-mono-tech rounded-lg border border-[#141517]/10 bg-[#ffffff] px-2.5 py-1 text-[11px] text-[#141517]"
                >
                  {h}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Verified Credential Archive */}
      <div className="mt-16 rounded-xl border border-[#141517]/10 bg-[#ffffff] p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#141517]/10 pb-5">
          <div>
            <h3 className="text-xl font-bold text-[#141517]">
              Certificates &amp; Internship Records
            </h3>
            <p className="mt-1 text-sm text-[#52555c]">
              Search or filter all {CREDENTIALS.length} local PDF and image records.
            </p>
          </div>
          <span className="font-mono-tech text-xs text-[#52555c]">
            {filteredCredentials.length} of {CREDENTIALS.length} files
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 basis-64">
            <label htmlFor="credential-filter" className="sr-only">
              Filter verified credentials
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#52555c]" />
            <input
              id="credential-filter"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter Azure AI, IBM Datathon, Python, Edunet..."
              className="w-full rounded-lg border border-[#141517]/15 bg-[#f8f8f6] py-2 pr-9 pl-10 text-sm text-[#141517] placeholder:text-[#52555c]/75 focus:border-[#1e40af] focus:bg-[#ffffff] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear filter"
                className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md bg-[#f0f0ec] text-[#141517]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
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
                  className={`font-mono-tech rounded-lg border px-3 py-2 text-xs transition-colors ${
                    active
                      ? 'border-[#141517] bg-[#141517] text-[#ffffff]'
                      : 'border-[#141517]/12 bg-[#f8f8f6] text-[#52555c] hover:border-[#141517]/30 hover:text-[#141517]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {visibleCredentials.length === 0 ? (
          <p className="py-10 text-center text-sm text-[#52555c]">
            No verified files match &ldquo;{query}&rdquo;. Clear the search to view all records.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCredentials.map((cred) => (
              <a
                key={cred.path}
                href={encodeURI(cred.path)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-lg border border-[#141517]/10 bg-[#f8f8f6] p-3.5 transition-colors hover:border-[#1e40af]/50 hover:bg-[#ffffff]"
              >
                <div className="min-w-0">
                  <span className="font-mono-tech block text-[10px] tracking-wider text-[#1e40af] uppercase">
                    {cred.ext} · {cred.folder}
                  </span>
                  <strong className="mt-1 block truncate text-sm font-medium text-[#141517]">
                    {cred.title}
                  </strong>
                </div>
                <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-[#52555c] transition-colors group-hover:text-[#1e40af]" />
              </a>
            ))}
          </div>
        )}

        {!query.trim() && filteredCredentials.length > 9 && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-lg border border-[#141517]/15 bg-[#f8f8f6] px-4 py-2 text-xs font-semibold text-[#141517] transition-colors hover:bg-[#141517] hover:text-[#ffffff]"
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
