import React, { useState } from 'react';
import { Star, Quote, ChevronDown, CheckCircle2 } from 'lucide-react';
import { BRAND, TESTIMONIALS, FAQS } from '../data/travelData';
import SmartImage from './SmartImage';

const STATS = [
  { value: '12+', label: 'Years in Kashmir & Ladakh' },
  { value: '28k+', label: 'Happy Indian Travelers' },
  { value: '4.9/5', label: 'Average Guest Rating' },
  { value: '100%', label: 'Verified Local Team' },
];

export default function AboutTestimonials({ onPlanTrip }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="about" className="py-12 sm:py-16">
      <div className="container-editorial">
        {/* About Editorial Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div className="relative">
            <div className="overflow-hidden rounded-[24px] shadow-card aspect-[4/3]">
              <SmartImage
                src="/images/hero-kashmir.jpg"
                alt="Traditional shikara boats and wooden houseboats on Dal Lake in Srinagar"
                className="h-full w-full object-cover object-[75%_50%]"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-6 rounded-2xl border border-hairline bg-white px-5 py-4 shadow-lift max-w-[260px]">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                Local Roots
              </div>
              <div className="mt-1 font-serif text-lg font-bold text-ink">
                Born in Srinagar, Guided Across Ladakh
              </div>
              <div className="mt-1 text-[11.5px] text-body">
                {BRAND.registration}
              </div>
            </div>
          </div>

          <div className="lg:pl-4 pt-2 sm:pt-6 lg:pt-0">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-muted mb-3">
              <span>Why Chinar Voyages</span>
              <span className="h-[1px] w-8 bg-ink/25" />
            </div>
            <h2 className="font-serif text-[34px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-ink">
              Travel With People Who Call the Valley Home
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-body">
              Unlike call-center aggregators, our itineraries are designed and operated
              directly from Residency Road, Srinagar and Fort Road, Leh. That means
              personally inspected houseboats, seasoned mountain drivers, seamless
              Inner Line Permits, and real support just a phone call away.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Hand-inspected houseboats & alpine stays',
                'Private SUVs with oxygen & first-aid kits',
                'Pure-veg, Jain & Kashmiri Wazwan dining',
                'Flexible rescheduling for weather advisories',
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 text-[13.5px] font-medium text-ink"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-hairline pt-6">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-[26px] sm:text-[28px] font-bold text-ink leading-none">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-[11.5px] leading-snug text-muted">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={onPlanTrip}
                className="btn-primary px-6 py-3 text-[13.5px]"
              >
                Speak With a Local Planner
              </button>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-serif text-[30px] sm:text-[36px] font-bold tracking-[-0.02em] text-ink">
                Loved Across India
              </h3>
              <p className="mt-1.5 text-[14.5px] text-body">
                Stories from families, couples, and road-trippers who traveled with us.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-4 py-2 text-xs font-semibold text-ink">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span>4.9 / 5 from 1,700+ verified reviews (sample)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="flex flex-col rounded-[22px] border border-hairline bg-white p-6 shadow-card"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-ink/15" />
                </div>
                <p className="text-[14px] leading-relaxed text-body flex-1">
                  “{t.quote}”
                </p>
                <div className="mt-5 border-t border-hairline/80 pt-4">
                  <div className="text-sm font-bold text-ink">{t.name}</div>
                  <div className="text-xs text-muted mt-0.5">
                    {t.city} · {t.package}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Helpful FAQs for Indian travelers */}
        <div className="mt-16 rounded-[26px] border border-hairline bg-white p-6 sm:p-10 shadow-card">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.4fr]">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
                Good to Know
              </div>
              <h3 className="mt-2 font-serif text-[28px] sm:text-[34px] font-bold leading-tight text-ink">
                Travel Essentials &amp; FAQs
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-body">
                Quick answers about permits, postpaid SIM cards, flight options, and
                meal customization for Indian visitors.
              </p>
            </div>
            <div className="divide-y divide-hairline">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="py-4 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="text-[14.5px] font-semibold text-ink">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-ink' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-body animate-fade-in">
                        {faq.a.replaceAll('**', '')}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
