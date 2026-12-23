import React from 'react';
import { BadgeIndianRupee, ShieldCheck, Headphones, Star } from 'lucide-react';

const ITEMS = [
  {
    icon: BadgeIndianRupee,
    title: 'Best Prices',
    subtitle: 'Transparent ₹ INR Rates',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Verified',
    subtitle: 'Houseboats, Hotels & Cabs',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    subtitle: 'Srinagar & Leh Local Desks',
  },
  {
    icon: Star,
    title: 'Trusted by',
    subtitle: '28,000+ Indian Travelers',
  },
];

export default function TrustStrip() {
  return (
    <section aria-label="Why travel with us" className="py-10 sm:py-12">
      <div className="container-editorial">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-hairline lg:divide-x border-b border-hairline/70 pb-8">
          {ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex flex-col items-center text-center px-4 py-4 ${
                  idx % 2 === 1 ? 'border-l border-hairline lg:border-l-0' : ''
                } ${idx >= 2 ? 'border-t border-hairline lg:border-t-0' : ''}`}
              >
                <Icon
                  className="h-8 w-8 text-ink mb-3"
                  strokeWidth={1.35}
                  aria-hidden="true"
                />
                <div className="text-[14.5px] font-bold text-ink leading-snug">
                  {item.title}
                </div>
                <div className="text-[12.5px] text-muted mt-0.5">{item.subtitle}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
