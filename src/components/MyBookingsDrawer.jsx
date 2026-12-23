import React, { useEffect } from 'react';
import { X, Trash2, Calendar, Users, Briefcase } from 'lucide-react';
import { formatINR, formatReadableDate } from '../utils/format';
import SmartImage from './SmartImage';

export default function MyBookingsDrawer({
  bookings,
  onClose,
  onCancelBooking,
  onExplorePackages,
}) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="My reserved trips"
    >
      <div
        className="flex h-full w-full max-w-[440px] flex-col bg-canvas shadow-lift"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-hairline bg-white px-6 py-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
              Saved Locally
            </div>
            <h2 className="font-serif text-2xl font-bold text-ink">My Trips</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline hover:bg-sand transition"
            aria-label="Close my trips drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {bookings.length === 0 ? (
            <div className="py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sand text-ink/60">
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-bold text-ink">
                No reservations yet
              </h3>
              <p className="mt-1.5 text-sm text-body">
                Pick a Kashmir or Ladakh tour package to reserve your dates and preview
                an instant fare breakdown.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExplorePackages();
                }}
                className="btn-primary mt-6 text-xs"
              >
                Explore Tour Packages
              </button>
            </div>
          ) : (
            bookings.map((b) => (
              <div
                key={b.ref}
                className="overflow-hidden rounded-2xl border border-hairline bg-white shadow-sm"
              >
                <div className="flex gap-3.5 p-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                    <SmartImage
                      src={b.image}
                      alt={b.packageTitle}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold text-muted">
                        {b.ref}
                      </span>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                        {b.status}
                      </span>
                    </div>
                    <h4 className="mt-1 font-serif text-[17px] font-bold text-ink leading-snug truncate">
                      {b.packageTitle}
                    </h4>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-body">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatReadableDate(b.travelDate)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {b.adults}A{b.children > 0 ? ` · ${b.children}C` : ''}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-hairline/80 bg-sand/40 px-4 py-2.5">
                  <div>
                    <span className="text-[10.5px] text-muted">{b.tierLabel} · </span>
                    <span className="text-sm font-bold text-ink">
                      {formatINR(b.total)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCancelBooking(b.ref)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 transition"
                    title="Removes this summary from your browser"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
