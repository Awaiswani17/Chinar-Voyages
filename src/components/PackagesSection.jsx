import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  MapPin,
  Star,
  Check,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import { PACKAGES, DESTINATIONS } from '../data/travelData';
import { formatINR } from '../utils/format';
import SmartImage from './SmartImage';

const CATEGORY_TABS = [
  'All',
  'Kashmir',
  'Ladakh',
  'Combo',
  'Honeymoon',
  'Adventure',
  'Family',
];

export default function PackagesSection({
  activeSearchFilter,
  onClearSearchFilter,
  onViewPackage,
  onBookPackage,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popular');

  const activeDestObj = useMemo(() => {
    if (!activeSearchFilter || activeSearchFilter === 'all') return null;
    return DESTINATIONS.find((d) => d.id === activeSearchFilter) || null;
  }, [activeSearchFilter]);

  const filteredPackages = useMemo(() => {
    let list = [...PACKAGES];

    // Apply hero search filter if set
    if (activeSearchFilter && activeSearchFilter !== 'all') {
      if (['Kashmir', 'Ladakh', 'Combo'].includes(activeSearchFilter)) {
        list = list.filter((p) => p.region === activeSearchFilter);
      } else {
        list = list.filter((p) => p.destinations.includes(activeSearchFilter));
      }
    }

    // Apply category tab filter
    if (selectedCategory !== 'All') {
      list = list.filter(
        (p) =>
          p.region === selectedCategory || p.categories.includes(selectedCategory)
      );
    }

    // Sort
    if (sortBy === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'duration') {
      list.sort((a, b) => a.days - b.days);
    } else {
      list.sort((a, b) => b.reviews - a.reviews);
    }

    return list;
  }, [activeSearchFilter, selectedCategory, sortBy]);

  const handleResetAll = () => {
    setSelectedCategory('All');
    setSortBy('popular');
    onClearSearchFilter();
  };

  return (
    <section id="packages" className="py-12 sm:py-16 bg-sand/45 border-y border-hairline/70">
      <div className="container-editorial">
        {/* Heading Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-muted mb-3">
              <span>Handcrafted Itineraries</span>
              <span className="h-[1px] w-8 bg-ink/25" />
            </div>
            <h2 className="font-serif text-[34px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-ink">
              Tour Packages
            </h2>
            <p className="mt-2.5 max-w-[540px] text-[14.5px] text-body">
              All-inclusive land packages in ₹ INR with verified stays, private local
              cabs, daily meals, and permits — ready to customize and reserve.
            </p>
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <SlidersHorizontal className="h-4 w-4 text-muted" />
            <label htmlFor="package-sort" className="text-xs font-semibold text-muted">
              Sort:
            </label>
            <select
              id="package-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border border-hairline bg-white px-4 py-2 text-xs font-semibold text-ink focus:outline-none focus:border-ink/40 cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="duration">Duration: Short to Long</option>
            </select>
          </div>
        </div>

        {/* Category Pills + Active Search Badge */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_TABS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`pill-filter ${
                  selectedCategory === cat ? 'pill-filter-active' : ''
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {activeSearchFilter && activeSearchFilter !== 'all' && (
            <button
              type="button"
              onClick={onClearSearchFilter}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink/10 px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-ink/15 transition"
            >
              <span>
                Filtered by: {activeDestObj ? activeDestObj.name : activeSearchFilter}
              </span>
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Packages Grid */}
        {filteredPackages.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-hairline bg-white p-12 text-center">
            <p className="font-serif text-2xl font-bold text-ink">
              No matching packages found
            </p>
            <p className="mt-2 text-sm text-body">
              Try clearing your filters to explore all Kashmir &amp; Ladakh tours.
            </p>
            <button
              type="button"
              onClick={handleResetAll}
              className="btn-primary mt-5"
            >
              Show All Packages
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((pkg) => {
              const savingsPct = Math.round(
                ((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100
              );
              return (
                <article
                  key={pkg.id}
                  className="group flex flex-col overflow-hidden rounded-[22px] border border-hairline/90 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                    <SmartImage
                      src={pkg.image}
                      fallbackSrc={pkg.fallbackImage}
                      alt={pkg.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-[11px] font-bold text-ink shadow-sm">
                        {pkg.badge}
                      </span>
                      <span className="rounded-full bg-ink/80 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold text-white">
                        {savingsPct}% Off
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                      <span className="inline-flex items-center gap-1 text-xs font-medium">
                        <Clock className="h-3.5 w-3.5" />
                        {pkg.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/50 backdrop-blur-sm px-2 py-0.5 text-[11px] font-semibold">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {pkg.rating} ({pkg.reviews})
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                      <MapPin className="h-3.5 w-3.5 text-ink/70" />
                      <span>
                        {pkg.region} · {pkg.departure}
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif text-[21px] font-bold leading-snug text-ink group-hover:text-neutral-700 transition">
                      {pkg.shortTitle}
                    </h3>

                    <p className="mt-2 text-[13.5px] leading-relaxed text-body line-clamp-2">
                      {pkg.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-hairline/80 pt-4">
                      {pkg.highlights.slice(0, 3).map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-[12.5px] text-body"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Footer Pricing + CTAs */}
                    <div className="mt-auto pt-5">
                      <div className="flex items-baseline justify-between border-t border-hairline/80 pt-4">
                        <div>
                          <div className="text-[11px] font-medium text-muted">
                            Starting per person
                          </div>
                          <div className="flex items-baseline gap-2 mt-0.5">
                            <span className="font-serif text-[24px] font-bold text-ink">
                              {formatINR(pkg.price)}
                            </span>
                            <span className="text-xs text-muted line-through">
                              {formatINR(pkg.originalPrice)}
                            </span>
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          Sample Rate
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => onViewPackage(pkg)}
                          className="btn-secondary py-2.5 px-3 text-xs sm:text-[13px]"
                        >
                          View Itinerary
                        </button>
                        <button
                          type="button"
                          onClick={() => onBookPackage(pkg)}
                          className="btn-primary py-2.5 px-3 text-xs sm:text-[13px]"
                        >
                          <span>Book Now</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
