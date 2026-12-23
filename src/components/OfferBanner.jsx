import React from 'react';
import { ArrowRight, Copy, Check } from 'lucide-react';
import { BRAND, OFFER_BANNER_IMAGE } from '../data/travelData';
import SmartImage from './SmartImage';

export default function OfferBanner({ onBookOffer, onCopyCode, codeCopied }) {
  return (
    <section className="py-12 sm:py-16">
      <div className="container-editorial">
        <div className="relative overflow-hidden rounded-[28px] min-h-[270px] sm:min-h-[300px] shadow-lift">
          {/* Background scenic Himalayan photo */}
          <SmartImage
            src={OFFER_BANNER_IMAGE}
            fallbackSrc="/images/dest-pangong.jpg"
            alt="Golden hour over the Himalayan passes linking Kashmir and Ladakh"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Dusk-lavender to warm-amber atmospheric gradient echoing reference */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#3E5278]/95 via-[#6C6A88]/80 to-[#E59B69]/40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-between gap-6 p-7 sm:p-12 lg:p-14 md:flex-row md:items-center">
            <div className="max-w-[520px]">
              <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
                <span>Special Offer</span>
                <span className="h-[1px] w-10 bg-white/60" />
              </div>

              <h2 className="mt-2 font-serif text-[40px] sm:text-[52px] font-bold leading-[1.04] tracking-[-0.02em] text-white">
                Get 25% Off
              </h2>

              <p className="mt-2.5 text-[15px] sm:text-[17px] text-white/90 font-medium">
                On Early-Bird Kashmir &amp; Ladakh Summer Packages
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onBookOffer}
                  className="btn-light px-7 py-3 text-[14px]"
                >
                  <span>Book Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onCopyCode}
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 backdrop-blur-md px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white/25"
                  aria-label="Copy promo code CHINAR25"
                >
                  <span>Code: {BRAND.promoCode}</span>
                  {codeCopied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Subtle editorial callout badge on desktop */}
            <div className="hidden md:flex flex-col items-end text-right text-white">
              <div className="rounded-2xl border border-white/25 bg-black/20 backdrop-blur-md px-6 py-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/75">
                  Booking Window
                </div>
                <div className="mt-1 font-serif text-xl font-bold">
                  Apr – Jul 2027
                </div>
                <div className="mt-1 text-xs text-white/80">
                  Instant discount at checkout
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
