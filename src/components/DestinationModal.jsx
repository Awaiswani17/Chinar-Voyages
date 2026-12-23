import React, { useEffect } from 'react';
import {
  X,
  MapPin,
  Mountain,
  Calendar,
  Clock,
  Check,
  ArrowRight,
  Info,
} from 'lucide-react';
import { PACKAGES } from '../data/travelData';
import { formatINR } from '../utils/format';
import SmartImage from './SmartImage';

export default function DestinationModal({
  destination,
  onClose,
  onViewPackage,
  onBookPackage,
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

  if (!destination) return null;

  const matchingPackages = PACKAGES.filter((p) =>
    p.destinations.includes(destination.id)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${destination.name} destination guide`}
    >
      <div
        className="animate-modal-in relative max-h-[92vh] w-full max-w-[820px] overflow-y-auto rounded-[28px] bg-canvas shadow-lift"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-ink shadow-md hover:bg-white transition"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Hero Photo */}
        <div className="relative h-[260px] sm:h-[320px] w-full overflow-hidden rounded-t-[28px]">
          <SmartImage
            src={destination.image}
            fallbackSrc={destination.fallbackImage}
            alt={destination.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]">
              <MapPin className="h-3 w-3" />
              {destination.region}
            </div>
            <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] font-bold leading-tight">
              {destination.name}
            </h2>
            <p className="text-sm text-white/85">{destination.subtitle}</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Quick Facts */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-hairline bg-white p-3.5 text-center sm:text-left">
              <div className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-muted">
                <Mountain className="h-3.5 w-3.5" />
                Altitude
              </div>
              <div className="mt-1 text-sm font-bold text-ink">
                {destination.altitude}
              </div>
            </div>
            <div className="rounded-2xl border border-hairline bg-white p-3.5 text-center sm:text-left">
              <div className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-muted">
                <Calendar className="h-3.5 w-3.5" />
                Best Season
              </div>
              <div className="mt-1 text-xs sm:text-sm font-bold text-ink">
                {destination.bestTime}
              </div>
            </div>
            <div className="rounded-2xl border border-hairline bg-white p-3.5 text-center sm:text-left">
              <div className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-muted">
                <Clock className="h-3.5 w-3.5" />
                Ideal Stay
              </div>
              <div className="mt-1 text-sm font-bold text-ink">
                {destination.idealDuration}
              </div>
            </div>
          </div>

          <p className="text-[15px] leading-relaxed text-body">
            {destination.description}
          </p>

          <div>
            <h3 className="font-serif text-xl font-bold text-ink mb-3">
              Signature Experiences
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {destination.highlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-2.5 rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-[13px] text-body"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-start gap-3 rounded-2xl bg-sand p-4 text-[13px] text-body">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
            <div>
              <span className="font-bold text-ink">Local Insider Tip: </span>
              {destination.tips}
            </div>
          </div>

          {/* Matching Packages */}
          {matchingPackages.length > 0 && (
            <div>
              <h3 className="font-serif text-xl font-bold text-ink mb-3">
                Packages Visiting {destination.name}
              </h3>
              <div className="space-y-3">
                {matchingPackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-hairline bg-white p-4"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                        {pkg.duration} · {pkg.departure}
                      </div>
                      <div className="font-serif text-lg font-bold text-ink truncate">
                        {pkg.shortTitle}
                      </div>
                      <div className="text-sm font-bold text-ink mt-0.5">
                        {formatINR(pkg.price)}{' '}
                        <span className="text-xs font-normal text-muted">
                          per person
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onViewPackage(pkg)}
                        className="btn-secondary py-2 px-4 text-xs"
                      >
                        Itinerary
                      </button>
                      <button
                        type="button"
                        onClick={() => onBookPackage(pkg)}
                        className="btn-primary py-2 px-4 text-xs"
                      >
                        Book <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
