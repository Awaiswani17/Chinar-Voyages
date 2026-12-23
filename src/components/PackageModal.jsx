import React, { useEffect, useState } from 'react';
import {
  X,
  Clock,
  MapPin,
  Star,
  Check,
  MinusCircle,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { formatINR } from '../utils/format';
import SmartImage from './SmartImage';

export default function PackageModal({ pkg, onClose, onBook }) {
  const [openDay, setOpenDay] = useState(1);

  useEffect(() => {
    setOpenDay(1);
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [pkg, onClose]);

  if (!pkg) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${pkg.title} itinerary details`}
    >
      <div
        className="animate-modal-in relative flex max-h-[92vh] w-full max-w-[860px] flex-col overflow-hidden rounded-[28px] bg-canvas shadow-lift"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-ink shadow-md hover:bg-white transition"
          aria-label="Close itinerary modal"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Scrollable body */}
        <div className="overflow-y-auto">
          <div className="relative h-[240px] sm:h-[290px] w-full overflow-hidden">
            <SmartImage
              src={pkg.image}
              fallbackSrc={pkg.fallbackImage}
              alt={pkg.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                <span className="rounded-full bg-white text-ink px-3 py-0.5">
                  {pkg.badge}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-black/45 backdrop-blur-sm px-2.5 py-0.5">
                  <Clock className="h-3 w-3" /> {pkg.duration}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-black/45 backdrop-blur-sm px-2.5 py-0.5">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {pkg.rating} ({pkg.reviews} reviews)
                </span>
              </div>
              <h2 className="mt-2.5 font-serif text-[26px] sm:text-[34px] font-bold leading-tight">
                {pkg.title}
              </h2>
              <div className="mt-1 inline-flex items-center gap-1.5 text-xs text-white/85">
                <MapPin className="h-3.5 w-3.5" /> {pkg.region} · {pkg.departure}
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-7">
            <p className="text-[15px] leading-relaxed text-body">{pkg.summary}</p>

            {/* Day-by-Day Itinerary */}
            <div>
              <h3 className="font-serif text-2xl font-bold text-ink mb-4">
                Day-by-Day Itinerary
              </h3>
              <div className="space-y-2.5">
                {pkg.itinerary.map((step) => {
                  const isOpen = openDay === step.day;
                  return (
                    <div
                      key={step.day}
                      className="overflow-hidden rounded-2xl border border-hairline bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDay(isOpen ? 0 : step.day)}
                        className="flex w-full items-center justify-between gap-4 p-4 text-left"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="inline-flex h-8 min-w-[60px] items-center justify-center rounded-full bg-sand px-2.5 text-[11px] font-bold uppercase tracking-[0.06em] text-ink">
                            Day {step.day}
                          </span>
                          <span className="text-[14.5px] font-bold text-ink">
                            {step.title}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-muted transition-transform ${
                            isOpen ? 'rotate-180 text-ink' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-hairline/70 px-4 pb-4 pt-3 text-[13.5px] leading-relaxed text-body animate-fade-in">
                          {step.detail}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-hairline bg-white p-5">
                <h4 className="font-serif text-lg font-bold text-ink mb-3">
                  What’s Included
                </h4>
                <ul className="space-y-2">
                  {pkg.inclusions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13px] text-body"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-hairline bg-white p-5">
                <h4 className="font-serif text-lg font-bold text-ink mb-3">
                  Exclusions
                </h4>
                <ul className="space-y-2">
                  {pkg.exclusions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13px] text-body"
                    >
                      <MinusCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-hairline bg-white px-6 py-4">
          <div>
            <div className="text-[11px] font-medium text-muted">
              Starting price per adult (twin sharing)
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-2xl font-bold text-ink">
                {formatINR(pkg.price)}
              </span>
              <span className="text-xs text-muted line-through">
                {formatINR(pkg.originalPrice)}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onBook(pkg)}
            className="btn-primary px-7 py-3 text-[14px]"
          >
            <span>Reserve This Package</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
