import React, { useState, useMemo, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Minus,
  Plus,
  Tag,
  ShieldCheck,
  Calendar,
  ArrowRight,
  Copy,
  Check,
  Loader2,
} from 'lucide-react';
import {
  PACKAGES,
  HOTEL_TIERS,
  ADDONS,
  BRAND,
} from '../data/travelData';
import {
  formatINR,
  generateBookingRef,
  getTomorrowISO,
  formatReadableDate,
} from '../utils/format';
import { submitBooking } from '../lib/supabase';

export default function BookingModal({
  initialPackage,
  initialSearch,
  initialPromo = '',
  onClose,
  onConfirmBooking,
  onOpenMyBookings,
}) {
  const [packageId, setPackageId] = useState(initialPackage?.id || PACKAGES[0].id);
  const [travelDate, setTravelDate] = useState(
    initialSearch?.checkIn || getTomorrowISO(21)
  );
  const [adults, setAdults] = useState(initialSearch?.adults || 2);
  const [children, setChildren] = useState(initialSearch?.children || 0);
  const [tierId, setTierId] = useState('standard');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [promoInput, setPromoInput] = useState(initialPromo);
  const [appliedPromo, setAppliedPromo] = useState(
    initialPromo.toUpperCase() === BRAND.promoCode ? BRAND.promoCode : ''
  );
  const [promoMsg, setPromoMsg] = useState(
    initialPromo.toUpperCase() === BRAND.promoCode ? '25% early-bird offer applied!' : ''
  );

  const [guest, setGuest] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    notes: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(null);
  const [refCopied, setRefCopied] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const selectedPkg = useMemo(
    () => PACKAGES.find((p) => p.id === packageId) || PACKAGES[0],
    [packageId]
  );
  const selectedTier = useMemo(
    () => HOTEL_TIERS.find((t) => t.id === tierId) || HOTEL_TIERS[0],
    [tierId]
  );

  const pricing = useMemo(() => {
    const perAdult = Math.round(selectedPkg.price * selectedTier.multiplier);
    const perChild = Math.round(perAdult * 0.6);
    const baseTotal = adults * perAdult + children * perChild;

    const addonsTotal = selectedAddons.reduce((sum, id) => {
      const a = ADDONS.find((item) => item.id === id);
      if (!a) return sum;
      return sum + (a.perPerson ? a.price * (adults + children) : a.price);
    }, 0);

    const subtotal = baseTotal + addonsTotal;
    const discount =
      appliedPromo === BRAND.promoCode ? Math.round(subtotal * BRAND.promoDiscount) : 0;
    const taxable = subtotal - discount;
    const gst = Math.round(taxable * 0.05);
    const grandTotal = taxable + gst;

    return { perAdult, perChild, baseTotal, addonsTotal, subtotal, discount, gst, grandTotal };
  }, [selectedPkg, selectedTier, adults, children, selectedAddons, appliedPromo]);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (code === BRAND.promoCode) {
      setAppliedPromo(code);
      setPromoMsg('CHINAR25 applied — 25% discount unlocked!');
    } else {
      setAppliedPromo('');
      setPromoMsg(`Invalid code. Try ${BRAND.promoCode} for 25% off.`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !guest.fullName.trim() ||
      guest.phone.trim().length < 6 ||
      !guest.email.trim()
    ) {
      setErrorMsg('Please fill in your full name, email, and a valid phone number.');
      return;
    }
    setErrorMsg('');

    const reservation = {
      ref: generateBookingRef(),
      createdAt: new Date().toISOString(),
      packageId: selectedPkg.id,
      packageTitle: selectedPkg.shortTitle,
      duration: selectedPkg.duration,
      region: selectedPkg.region,
      image: selectedPkg.image,
      travelDate,
      adults,
      children,
      tierLabel: selectedTier.label,
      addons: selectedAddons
        .map((id) => ADDONS.find((a) => a.id === id)?.label)
        .filter(Boolean),
      promoCode: appliedPromo || null,
      discount: pricing.discount,
      gst: pricing.gst,
      total: pricing.grandTotal,
      guest: { ...guest },
      status: 'Pending Confirmation',
    };

    setSubmitting(true);
    try {
      await submitBooking(reservation);
      setConfirmed(reservation);
      onConfirmBooking(reservation);
    } catch (err) {
      console.error('Failed to save booking:', err);
      setErrorMsg(
        err?.message ||
          'Could not save your reservation right now. Please try again in a moment.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const copyRef = () => {
    if (!confirmed) return;
    navigator.clipboard?.writeText(confirmed.ref).catch(() => {});
    setRefCopied(true);
    setTimeout(() => setRefCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 bg-black/55 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Reserve tour package"
    >
      <div
        className="animate-modal-in relative flex max-h-[94vh] w-full max-w-[960px] flex-col overflow-hidden rounded-[28px] bg-canvas shadow-lift"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-hairline bg-white px-6 py-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
              {confirmed ? 'Reservation Confirmed' : 'Quick Reservation'}
            </div>
            <h2 className="font-serif text-[22px] sm:text-[26px] font-bold text-ink leading-tight">
              {confirmed ? 'See You in the Himalayas!' : 'Book Your Tour Package'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink hover:bg-sand transition"
            aria-label="Close booking modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        {confirmed ? (
          <div className="overflow-y-auto p-6 sm:p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-serif text-3xl font-bold text-ink">
              Thank You, {confirmed.guest.fullName.split(' ')[0]}!
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-body">
              Your reservation request for{' '}
              <span className="font-semibold text-ink">{confirmed.packageTitle}</span>{' '}
              has been received and saved under{' '}
              <span className="font-semibold text-ink">My Trips</span>. Our Srinagar
              desk will contact you to confirm availability — no payment has been
              charged online.
            </p>

            <div className="mx-auto mt-6 max-w-lg rounded-2xl border border-hairline bg-white p-5 text-left space-y-3">
              <div className="flex items-center justify-between border-b border-hairline pb-3">
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted">
                    Booking Reference
                  </div>
                  <div className="font-mono text-lg font-bold text-ink">
                    {confirmed.ref}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyRef}
                  className="btn-secondary py-1.5 px-3 text-xs"
                >
                  {refCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy ID
                    </>
                  )}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-muted">Departure Date</span>
                  <div className="font-semibold text-ink mt-0.5">
                    {formatReadableDate(confirmed.travelDate)}
                  </div>
                </div>
                <div>
                  <span className="text-muted">Travelers</span>
                  <div className="font-semibold text-ink mt-0.5">
                    {confirmed.adults} Adult{confirmed.adults > 1 ? 's' : ''}
                    {confirmed.children > 0
                      ? `, ${confirmed.children} Child${confirmed.children > 1 ? 'ren' : ''}`
                      : ''}
                  </div>
                </div>
                <div>
                  <span className="text-muted">Stay Category</span>
                  <div className="font-semibold text-ink mt-0.5">
                    {confirmed.tierLabel}
                  </div>
                </div>
                <div>
                  <span className="text-muted">Estimated Total (incl. GST)</span>
                  <div className="font-serif text-base font-bold text-ink mt-0.5">
                    {formatINR(confirmed.total)}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenMyBookings();
                }}
                className="btn-primary px-6 py-3 text-sm"
              >
                View in My Trips
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary px-6 py-3 text-sm"
              >
                Back to Exploring
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.9fr] overflow-y-auto"
          >
            {/* Left Form */}
            <div className="p-5 sm:p-7 space-y-5">
              {/* Package selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.08em] text-muted mb-1.5">
                  Selected Package
                </label>
                <select
                  value={packageId}
                  onChange={(e) => setPackageId(e.target.value)}
                  className="w-full rounded-xl border border-hairline bg-white px-4 py-2.5 text-sm font-semibold text-ink focus:border-ink focus:outline-none cursor-pointer"
                >
                  {PACKAGES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.shortTitle} ({p.duration}) — {formatINR(p.price)}/person
                    </option>
                  ))}
                </select>
              </div>

              {/* Date + Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-bold uppercase tracking-[0.08em] text-muted mb-1.5">
                    Start Date
                  </label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                    <input
                      type="date"
                      value={travelDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full rounded-xl border border-hairline bg-white pl-9 pr-3 py-2.5 text-xs font-semibold text-ink focus:border-ink focus:outline-none"
                      required
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-hairline bg-white px-3.5 py-2">
                  <div>
                    <div className="text-[11px] font-bold text-ink">Adults</div>
                    <div className="text-[10px] text-muted">12+ yrs</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAdults((a) => Math.max(1, a - 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline hover:bg-sand"
                      aria-label="Decrease adults"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-4 text-center text-sm font-bold">{adults}</span>
                    <button
                      type="button"
                      onClick={() => setAdults((a) => Math.min(20, a + 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline hover:bg-sand"
                      aria-label="Increase adults"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-hairline bg-white px-3.5 py-2">
                  <div>
                    <div className="text-[11px] font-bold text-ink">Children</div>
                    <div className="text-[10px] text-muted">2–11 yrs (40% off)</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setChildren((c) => Math.max(0, c - 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline hover:bg-sand"
                      aria-label="Decrease children"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-4 text-center text-sm font-bold">{children}</span>
                    <button
                      type="button"
                      onClick={() => setChildren((c) => Math.min(12, c + 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline hover:bg-sand"
                      aria-label="Increase children"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Hotel Tier */}
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.08em] text-muted mb-2">
                  Hotel &amp; Stay Category
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {HOTEL_TIERS.map((tier) => {
                    const active = tierId === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setTierId(tier.id)}
                        className={`rounded-2xl border p-3 text-left transition ${
                          active
                            ? 'border-ink bg-ink text-white shadow-sm'
                            : 'border-hairline bg-white text-ink hover:border-ink/40'
                        }`}
                      >
                        <div className="text-xs font-bold">{tier.label}</div>
                        <div
                          className={`mt-0.5 text-[10.5px] leading-snug ${
                            active ? 'text-white/75' : 'text-muted'
                          }`}
                        >
                          {tier.subtitle}
                        </div>
                        <div className="mt-2 text-xs font-bold">
                          {formatINR(Math.round(selectedPkg.price * tier.multiplier))}
                          <span
                            className={`text-[10px] font-normal ${
                              active ? 'text-white/70' : 'text-muted'
                            }`}
                          >
                            {' '}
                            / adult
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Add-ons */}
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.08em] text-muted mb-2">
                  Optional Experiences
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex items-start gap-2.5 rounded-xl border p-3 cursor-pointer transition ${
                          checked
                            ? 'border-ink bg-sand/70'
                            : 'border-hairline bg-white hover:border-ink/30'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="mt-0.5 h-4 w-4 accent-[#111110]"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-ink leading-snug">
                            {addon.label}
                          </div>
                          <div className="text-[11px] font-semibold text-body mt-0.5">
                            +{formatINR(addon.price)}{' '}
                            <span className="font-normal text-muted">
                              {addon.perPerson ? 'per guest' : 'flat'}
                            </span>
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Traveler Details */}
              <div className="border-t border-hairline pt-4">
                <div className="text-xs font-bold uppercase tracking-[0.08em] text-muted mb-3">
                  Primary Traveler Details
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={guest.fullName}
                    onChange={(e) => setGuest({ ...guest, fullName: e.target.value })}
                    className="rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Mobile / WhatsApp (+91) *"
                    value={guest.phone}
                    onChange={(e) => setGuest({ ...guest, phone: e.target.value })}
                    className="rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={guest.email}
                    onChange={(e) => setGuest({ ...guest, email: e.target.value })}
                    className="rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Departure City (e.g. Mumbai)"
                    value={guest.city}
                    onChange={(e) => setGuest({ ...guest, city: e.target.value })}
                    className="rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Special requests (Jain meals, senior room, anniversary cake...)"
                  value={guest.notes}
                  onChange={(e) => setGuest({ ...guest, notes: e.target.value })}
                  className="mt-3 w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                />
                {errorMsg && (
                  <p className="mt-2 text-xs font-semibold text-red-600">{errorMsg}</p>
                )}
              </div>
            </div>

            {/* Right Price Summary */}
            <div className="border-t lg:border-t-0 lg:border-l border-hairline bg-sand/60 p-5 sm:p-7 flex flex-col">
              <div className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
                Fare Summary (₹ INR)
              </div>
              <div className="mt-1 font-serif text-xl font-bold text-ink">
                {selectedPkg.shortTitle}
              </div>
              <div className="text-xs text-body">
                {selectedPkg.duration} · {formatReadableDate(travelDate)}
              </div>

              {/* Promo Input */}
              <div className="mt-5">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                      placeholder="Promo (try CHINAR25)"
                      className="w-full rounded-xl border border-hairline bg-white pl-9 pr-3 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-ink focus:border-ink focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={applyPromo}
                    className="rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-white hover:bg-neutral-800 transition"
                  >
                    Apply
                  </button>
                </div>
                {promoMsg && (
                  <div
                    className={`mt-1.5 text-[11px] font-semibold ${
                      appliedPromo ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {promoMsg}
                  </div>
                )}
              </div>

              {/* Itemized Breakdown */}
              <div className="mt-5 space-y-2.5 border-t border-hairline pt-4 text-[13px]">
                <div className="flex justify-between text-body">
                  <span>
                    {adults} Adult{adults > 1 ? 's' : ''} × {formatINR(pricing.perAdult)}
                  </span>
                  <span className="font-semibold text-ink">
                    {formatINR(adults * pricing.perAdult)}
                  </span>
                </div>
                {children > 0 && (
                  <div className="flex justify-between text-body">
                    <span>
                      {children} Child{children > 1 ? 'ren' : ''} ×{' '}
                      {formatINR(pricing.perChild)}
                    </span>
                    <span className="font-semibold text-ink">
                      {formatINR(children * pricing.perChild)}
                    </span>
                  </div>
                )}
                {pricing.addonsTotal > 0 && (
                  <div className="flex justify-between text-body">
                    <span>Selected Add-ons</span>
                    <span className="font-semibold text-ink">
                      {formatINR(pricing.addonsTotal)}
                    </span>
                  </div>
                )}
                {pricing.discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Promo Discount ({appliedPromo})</span>
                    <span>− {formatINR(pricing.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-body">
                  <span>GST (5% Tour Operator Tax)</span>
                  <span className="font-semibold text-ink">
                    {formatINR(pricing.gst)}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-hairline pt-3">
                  <span className="text-sm font-bold text-ink">Estimated Total</span>
                  <span className="font-serif text-[28px] font-bold text-ink">
                    {formatINR(pricing.grandTotal)}
                  </span>
                </div>
              </div>

              <div className="mt-auto pt-6 space-y-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full py-3.5 text-[14px]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Submitting Reservation...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm Reservation Request</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
                <div className="flex items-start gap-2 text-[11px] leading-snug text-muted">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-ink/70" />
                  <span>
                    Zero charge today. Your request is saved securely in our booking
                    system and backed up in <strong>My Trips</strong> on this browser.
                  </span>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
