import React from 'react';
import { Instagram, Facebook, Youtube, Mail } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BRAND } from '../data/travelData';

export default function Footer({ onNavigate, onOpenLegal }) {
  const socials = [
    { icon: Facebook, label: 'Facebook', href: '#contact' },
    { icon: Instagram, label: 'Instagram', href: '#contact' },
    { icon: Youtube, label: 'YouTube', href: '#contact' },
    { icon: Mail, label: 'Email', href: `mailto:${BRAND.email}` },
  ];

  return (
    <footer className="border-t border-hairline bg-canvas py-9">
      <div className="container-editorial">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Logo */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-left"
          >
            <BrandLogo size="sm" />
          </button>

          {/* Center Social Icons + Divider + Legal Links matching Reference */}
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-7">
            <div className="flex items-center gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white transition hover:bg-neutral-700 hover:-translate-y-0.5"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </div>

            <span className="hidden sm:block h-5 w-[1px] bg-hairline" aria-hidden="true" />

            <div className="flex flex-wrap items-center justify-center gap-5 text-[12.5px] font-medium text-body">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-ink transition"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-ink transition"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="hover:text-ink transition"
              >
                Contact
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-hairline/60 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-muted">
          <span>
            © {new Date().getFullYear()} {BRAND.name}. Sample data for demonstration.
          </span>
          <span>Crafted in Srinagar &amp; Leh · Prices in Indian Rupees (₹ INR)</span>
        </div>
      </div>
    </footer>
  );
}
