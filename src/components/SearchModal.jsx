import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, MapPin, Compass, BookOpen, ArrowRight } from 'lucide-react';
import { DESTINATIONS, PACKAGES, BLOG_POSTS } from '../data/travelData';
import { formatINR } from '../utils/format';

export default function SearchModal({
  onClose,
  onSelectDestination,
  onViewPackage,
  onSelectPost,
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    const dests = DESTINATIONS.filter(
      (d) =>
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.subtitle.toLowerCase().includes(q)
    ).slice(0, q ? 6 : 3);

    const pkgs = PACKAGES.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q) ||
        p.categories.some((c) => c.toLowerCase().includes(q)) ||
        p.summary.toLowerCase().includes(q)
    ).slice(0, q ? 6 : 3);

    const posts = BLOG_POSTS.filter(
      (b) =>
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q)
    ).slice(0, q ? 4 : 2);

    return { dests, pkgs, posts };
  }, [q]);

  const hasResults =
    results.dests.length > 0 || results.pkgs.length > 0 || results.posts.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global search"
    >
      <div
        className="animate-modal-in w-full max-w-[640px] overflow-hidden rounded-[24px] bg-white shadow-lift"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-hairline px-5 py-4">
          <Search className="h-5 w-5 text-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Pangong, Gulmarg, honeymoon, permits, Srinagar..."
            className="w-full bg-transparent text-[15px] text-ink placeholder:text-muted/75 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-sand transition"
            aria-label="Close search"
          >
            <X className="h-4 w-4 text-ink" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-5">
          {!hasResults ? (
            <div className="py-10 text-center text-sm text-muted">
              No results found for “<span className="font-semibold text-ink">{query}</span>”.
            </div>
          ) : (
            <>
              {results.dests.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                    <MapPin className="h-3.5 w-3.5" /> Destinations
                  </div>
                  <div className="space-y-1">
                    {results.dests.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => onSelectDestination(d)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-sand transition"
                      >
                        <div>
                          <div className="text-sm font-bold text-ink">{d.name}</div>
                          <div className="text-xs text-muted">
                            {d.region} · {d.subtitle}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.pkgs.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                    <Compass className="h-3.5 w-3.5" /> Tour Packages
                  </div>
                  <div className="space-y-1">
                    {results.pkgs.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onViewPackage(p)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-sand transition"
                      >
                        <div className="min-w-0 pr-3">
                          <div className="text-sm font-bold text-ink truncate">
                            {p.shortTitle}
                          </div>
                          <div className="text-xs text-muted">
                            {p.duration} · {p.region}
                          </div>
                        </div>
                        <span className="shrink-0 text-xs font-bold text-ink">
                          {formatINR(p.price)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.posts.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                    <BookOpen className="h-3.5 w-3.5" /> Travel Guides
                  </div>
                  <div className="space-y-1">
                    {results.posts.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => onSelectPost(b)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-sand transition"
                      >
                        <div className="min-w-0 pr-3">
                          <div className="text-sm font-bold text-ink truncate">
                            {b.title}
                          </div>
                          <div className="text-xs text-muted">
                            {b.category} · {b.readTime}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
