import React, { useState } from 'react';
import { ArrowRight, MapPin, Mountain } from 'lucide-react';
import { DESTINATIONS } from '../data/travelData';
import SmartImage from './SmartImage';

export default function DestinationsSection({ onSelectDestination }) {
  const [regionFilter, setRegionFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    regionFilter === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.region === regionFilter);

  const displayed = showAll || regionFilter !== 'All' ? filtered : filtered.slice(0, 3);

  return (
    <section id="destinations" className="py-10 sm:py-16">
      <div className="container-editorial">
        <div
          className={`grid grid-cols-1 gap-10 items-start ${
            !showAll && regionFilter === 'All'
              ? 'lg:grid-cols-[0.82fr_1.65fr] lg:items-center'
              : 'lg:grid-cols-1'
          }`}
        >
          {/* Left Editorial Intro */}
          <div
            className={
              showAll || regionFilter !== 'All'
                ? 'flex flex-col md:flex-row md:items-end justify-between gap-6'
                : ''
            }
          >
            <div>
              <h2 className="font-serif text-[36px] sm:text-[44px] font-bold leading-[1.08] tracking-[-0.02em] text-ink">
                Popular
                {!showAll && regionFilter === 'All' ? <br /> : ' '}
                Destinations
              </h2>
              <p className="mt-4 max-w-[320px] text-[14.5px] leading-relaxed text-body">
                Explore the most loved valleys, alpine lakes, and mountain passes
                across Kashmir &amp; Ladakh.
              </p>

              {/* Subtle region tabs */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {['All', 'Kashmir', 'Ladakh'].map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => {
                      setRegionFilter(region);
                      if (region !== 'All') setShowAll(true);
                    }}
                    className={`pill-filter ${
                      regionFilter === region ? 'pill-filter-active' : ''
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>

            <div className={showAll || regionFilter !== 'All' ? '' : 'mt-6'}>
              <button
                type="button"
                onClick={() => {
                  if (regionFilter !== 'All') {
                    setRegionFilter('All');
                    setShowAll(false);
                  } else {
                    setShowAll((prev) => !prev);
                  }
                }}
                className="btn-primary px-6 py-3 text-[13.5px]"
              >
                <span>
                  {showAll && regionFilter === 'All'
                    ? 'Show Top 3'
                    : regionFilter !== 'All'
                    ? 'Reset to Top 3'
                    : 'View All Destinations'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Portrait Destination Cards matching Reference */}
          <div
            className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${
              showAll || regionFilter !== 'All'
                ? 'md:grid-cols-3 lg:grid-cols-4'
                : 'md:grid-cols-3'
            }`}
          >
            {displayed.map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => onSelectDestination(dest)}
                className="group relative aspect-[3/4] w-full overflow-hidden rounded-[22px] bg-sand text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <SmartImage
                  src={dest.image}
                  fallbackSrc={dest.fallbackImage}
                  alt={`${dest.name}, ${dest.region}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Bottom readability overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300" />

                {/* Region & Altitude top pill */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-ink">
                    <Mountain className="h-3 w-3" />
                    {dest.altitude}
                  </span>
                </div>

                {/* Bottom Location Label */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-center gap-1.5 text-white">
                    <MapPin className="h-4 w-4 shrink-0 text-white/95" strokeWidth={2.2} />
                    <span className="font-serif text-[21px] font-bold leading-tight tracking-[-0.01em]">
                      {dest.name}
                    </span>
                  </div>
                  <div className="mt-1 pl-[22px] flex items-center justify-between gap-2">
                    <span className="text-[13px] font-medium text-white/85">
                      {dest.region}
                    </span>
                    <span className="text-[11px] font-semibold text-white/0 transition-all duration-300 group-hover:text-white/90 inline-flex items-center gap-1">
                      Explore <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
