import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  MapPin,
  Calendar,
  Users,
  Minus,
  Plus,
  ChevronDown,
} from 'lucide-react';
import { HERO_IMAGE, DESTINATIONS } from '../data/travelData';
import SmartImage from './SmartImage';

export default function Hero({
  searchState,
  onSearchChange,
  onSearchSubmit,
  onPlanTrip,
}) {
  const [travelersOpen, setTravelersOpen] = useState(false);
  const popoverRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setTravelersOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalTravelers = searchState.adults + searchState.children;
  const travelerLabel = `${searchState.adults} Adult${searchState.adults > 1 ? 's' : ''}${
    searchState.children > 0
      ? `, ${searchState.children} Child${searchState.children > 1 ? 'ren' : ''}`
      : ''
  }`;

  return (
    <section id="home" className="relative pt-20 sm:pt-0">
      {/* Full-bleed Hero Artwork */}
      <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] w-full overflow-hidden">
        <SmartImage
          src={HERO_IMAGE}
          alt="Traveler overlooking Dal Lake shikaras and snow-capped Himalayan peaks in Srinagar, Kashmir"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-[72%_45%] sm:object-[62%_50%]"
        />

        {/* Soft pastel sunrise gradient wash for guaranteed serif legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#F9F6F2]/95 via-[#F7EFE8]/80 to-transparent sm:from-[#FAF7F3]/90 sm:via-[#F7F1EB]/50 sm:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas via-canvas/35 to-transparent"
        />

        {/* Hero Copy */}
        <div className="relative z-10 container-editorial flex min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] items-center pt-16 pb-36 sm:pb-32 lg:pb-36">
          <div className="max-w-[560px]">
            <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-ink/75 mb-4">
              <span>Explore Kashmir &amp; Ladakh</span>
              <span className="h-[1px] w-10 bg-ink/40" />
            </div>

            <h1 className="font-serif text-[42px] leading-[1.05] font-bold tracking-[-0.02em] text-ink sm:text-[58px] lg:text-[66px]">
              Discover Paradise,
              <br />
              Live the Heights
            </h1>

            <p className="mt-5 max-w-[440px] text-[15px] leading-relaxed text-ink/75 sm:text-[16.5px]">
              Curated Kashmir valley escapes and high-altitude Ladakh expeditions —
              handcrafted by locals in Srinagar &amp; Leh for Indian travelers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onPlanTrip}
                className="btn-primary px-7 py-3.5 text-[14px]"
              >
                <span>Plan Your Trip</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#destinations"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/75 backdrop-blur-sm border border-ink/15 px-5 py-3.5 text-[14px] font-semibold text-ink transition hover:bg-white"
              >
                <span>Explore Destinations</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Quick Search Pill overlapping Hero bottom */}
      <div className="relative z-20 container-editorial -mt-20 sm:-mt-14 lg:-mt-11">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit();
          }}
          className="mx-auto max-w-[960px] rounded-[28px] lg:rounded-full bg-white p-3.5 sm:p-4 lg:pl-7 lg:pr-3 lg:py-3 shadow-pill border border-hairline/70"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_auto] lg:items-center lg:gap-0">
            {/* Destination */}
            <label className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 lg:rounded-none lg:px-3 lg:py-1.5 lg:border-r lg:border-hairline cursor-pointer hover:bg-sand/40 lg:hover:bg-transparent transition">
              <MapPin className="h-5 w-5 shrink-0 text-ink/75" strokeWidth={1.7} />
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink">
                  Destination
                </div>
                <div className="relative flex items-center">
                  <select
                    value={searchState.destination}
                    onChange={(e) =>
                      onSearchChange({ ...searchState, destination: e.target.value })
                    }
                    className="w-full appearance-none bg-transparent pr-5 text-[13.5px] font-medium text-muted focus:outline-none focus:text-ink cursor-pointer truncate"
                    aria-label="Choose destination"
                  >
                    <option value="all">Where to? (All)</option>
                    <option value="Kashmir">All Kashmir Tours</option>
                    <option value="Ladakh">All Ladakh Tours</option>
                    <option value="Combo">Kashmir + Ladakh Combo</option>
                    <optgroup label="Specific Destinations">
                      {DESTINATIONS.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name} ({d.region})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-0 h-3.5 w-3.5 text-muted" />
                </div>
              </div>
            </label>

            {/* Check In */}
            <label className="flex items-center gap-3 rounded-2xl px-3 py-2.5 lg:rounded-none lg:px-5 lg:py-1.5 lg:border-r lg:border-hairline cursor-pointer hover:bg-sand/40 lg:hover:bg-transparent transition">
              <Calendar className="h-5 w-5 shrink-0 text-ink/75" strokeWidth={1.7} />
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink">
                  Check In
                </div>
                <input
                  type="date"
                  value={searchState.checkIn}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) =>
                    onSearchChange({ ...searchState, checkIn: e.target.value })
                  }
                  className="w-full bg-transparent text-[13.5px] font-medium text-muted focus:outline-none focus:text-ink cursor-pointer"
                  aria-label="Select travel date"
                />
              </div>
            </label>

            {/* Travelers */}
            <div className="relative" ref={popoverRef}>
              <button
                type="button"
                onClick={() => setTravelersOpen((prev) => !prev)}
                className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 lg:rounded-none lg:px-5 lg:py-1.5 text-left hover:bg-sand/40 lg:hover:bg-transparent transition"
                aria-expanded={travelersOpen}
              >
                <Users className="h-5 w-5 shrink-0 text-ink/75" strokeWidth={1.7} />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink">
                    Travelers
                  </div>
                  <div className="truncate text-[13.5px] font-medium text-muted">
                    {travelerLabel}
                  </div>
                </div>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-muted transition-transform ${
                    travelersOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {travelersOpen && (
                <div className="animate-slide-down absolute left-0 right-0 sm:left-auto sm:w-64 top-full mt-3 rounded-2xl border border-hairline bg-white p-4 shadow-lift z-30">
                  <div className="flex items-center justify-between py-2">
                    <div>
                      <div className="text-sm font-semibold text-ink">Adults</div>
                      <div className="text-[11px] text-muted">Ages 12+</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onSearchChange({
                            ...searchState,
                            adults: Math.max(1, searchState.adults - 1),
                          })
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline text-ink hover:bg-sand disabled:opacity-40"
                        disabled={searchState.adults <= 1}
                        aria-label="Decrease adults"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-4 text-center text-sm font-semibold">
                        {searchState.adults}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onSearchChange({
                            ...searchState,
                            adults: Math.min(16, searchState.adults + 1),
                          })
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline text-ink hover:bg-sand"
                        aria-label="Increase adults"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between py-2 border-t border-hairline/80 mt-1 pt-3">
                    <div>
                      <div className="text-sm font-semibold text-ink">Children</div>
                      <div className="text-[11px] text-muted">Ages 2 – 11</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onSearchChange({
                            ...searchState,
                            children: Math.max(0, searchState.children - 1),
                          })
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline text-ink hover:bg-sand disabled:opacity-40"
                        disabled={searchState.children <= 0}
                        aria-label="Decrease children"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-4 text-center text-sm font-semibold">
                        {searchState.children}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onSearchChange({
                            ...searchState,
                            children: Math.min(10, searchState.children + 1),
                          })
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline text-ink hover:bg-sand"
                        aria-label="Increase children"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTravelersOpen(false)}
                    className="btn-primary mt-3 w-full py-2 text-xs"
                  >
                    Done ({totalTravelers} Guest{totalTravelers > 1 ? 's' : ''})
                  </button>
                </div>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn-primary sm:col-span-2 lg:col-span-1 w-full lg:w-auto px-7 py-3.5 text-[14px] whitespace-nowrap"
            >
              <span>Search Tours</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
