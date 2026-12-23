import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { BRAND } from '../data/travelData';

export default function LegalModal({ type, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="animate-modal-in max-h-[82vh] w-full max-w-[580px] overflow-y-auto rounded-[24px] bg-white p-6 sm:p-8 shadow-lift"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
          <h2 className="font-serif text-2xl font-bold text-ink">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-sand transition"
            aria-label="Close legal modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-body">
          {isPrivacy ? (
            <>
              <p>
                Inquiry and reservation details submitted on{' '}
                <strong>{BRAND.name}</strong> (name, phone number, email, travel dates,
                and preferences) are stored securely in our Supabase database so our
                Srinagar &amp; Leh desk can prepare your itinerary and contact you.
              </p>
              <p>
                Public visitors cannot read other travelers’ submissions — database
                access is restricted with Row Level Security (RLS). Your browser also
                keeps a local summary inside <strong>My Trips</strong> for convenience.
              </p>
              <p>
                For live operations, guest ID proofs collected for Ladakh Inner Line
                Permits (ILP) are used strictly for J&amp;K / Ladakh Tourism &amp;
                District Administration filing and are never shared with third-party
                marketers.
              </p>
            </>
          ) : (
            <>
              <p>
                All itineraries, prices (in ₹ INR), hotel tiers, and promotions shown on
                this site are sample values provided for preview and planning purposes.
              </p>
              <p>
                Standard high-altitude travel policy: Mountain weather across Zoji La,
                Khardung La, and Chang La may occasionally adjust daily routing for
                guest safety. Alternate verified stays are arranged promptly at no
                hidden markup.
              </p>
              <p>
                Indian nationals require a valid government photo ID (Aadhaar, Passport,
                or Voter ID) for Ladakh Inner Line Permits. Postpaid Jio/Airtel/BSNL
                SIM cards are recommended across J&amp;K and Ladakh.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button type="button" onClick={onClose} className="btn-primary py-2.5 px-6 text-xs">
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
