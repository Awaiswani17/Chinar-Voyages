import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  Loader2,
} from 'lucide-react';
import { BRAND } from '../data/travelData';
import { submitInquiry } from '../lib/supabase';

export default function ContactSection({ onNotify }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    region: 'Kashmir + Ladakh Combo',
    month: 'May 2027',
    travelers: '2 Adults',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || form.phone.trim().length < 6) {
      const msg = 'Please enter your name and a valid phone number so we can reach you.';
      setErrorMsg(msg);
      onNotify?.(msg, 'error');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);
    try {
      await submitInquiry(form);
      setSubmitted(true);
      onNotify?.(
        `Thank you, ${form.name.split(' ')[0]}! Your inquiry has been saved — our Srinagar desk will call you shortly.`,
        'success'
      );
    } catch (err) {
      console.error('Failed to save inquiry:', err);
      const msg =
        err?.message || 'Could not submit your inquiry right now. Please try again.';
      setErrorMsg(msg);
      onNotify?.(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 bg-sand/50 border-t border-hairline/80"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.15fr] lg:items-start">
          {/* Left Office Details */}
          <div>
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-muted mb-3">
              <span>Plan Your Journey</span>
              <span className="h-[1px] w-8 bg-ink/25" />
            </div>
            <h2 className="font-serif text-[34px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-ink">
              Let’s Craft Your Himalayan Escape
            </h2>
            <p className="mt-3.5 text-[14.5px] leading-relaxed text-body max-w-[460px]">
              Need a custom honeymoon, corporate retreat, senior-friendly family
              itinerary, or Ladakh bike/SUV expedition? Speak directly with our local
              team in Srinagar or Leh.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-hairline bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand text-ink">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.08em] text-muted">
                    Srinagar Head Office
                  </div>
                  <div className="mt-0.5 text-[13.5px] font-medium text-ink">
                    {BRAND.hqAddress}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-hairline bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand text-ink">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.08em] text-muted">
                    Leh Operations Desk
                  </div>
                  <div className="mt-0.5 text-[13.5px] font-medium text-ink">
                    {BRAND.lehAddress}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 rounded-2xl border border-hairline bg-white p-4 transition hover:border-ink/35"
                >
                  <Phone className="h-4 w-4 text-ink shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-muted">Call Us</div>
                    <div className="text-[13px] font-bold text-ink truncate">
                      {BRAND.phone}
                    </div>
                  </div>
                </a>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-hairline bg-white p-4 transition hover:border-ink/35"
                >
                  <Mail className="h-4 w-4 text-ink shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-muted">Email</div>
                    <div className="text-[13px] font-bold text-ink truncate">
                      {BRAND.email}
                    </div>
                  </div>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {BRAND.hours}
                </span>
                <a
                  href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
                    'Hi Chinar Voyages! I would like help planning a Kashmir / Ladakh trip.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="rounded-[26px] border border-hairline bg-white p-6 sm:p-9 shadow-card">
            {submitted ? (
              <div className="py-10 text-center animate-fade-in">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-bold text-ink">
                  Inquiry Received!
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-sm text-body">
                  Thank you, <span className="font-semibold text-ink">{form.name}</span>.
                  Our Kashmir &amp; Ladakh travel specialist will send a customized
                  day-wise PDF quote for{' '}
                  <span className="font-semibold text-ink">{form.region}</span> to{' '}
                  <span className="font-semibold text-ink">{form.phone}</span>. Your
                  inquiry has been saved in our system.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      ...form,
                      name: '',
                      phone: '',
                      email: '',
                      message: '',
                    });
                  }}
                  className="btn-secondary mt-6 text-xs"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="font-serif text-[24px] font-bold text-ink">
                    Request a Free Custom Quote
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Replies within 2 business hours · Saved directly to our inquiry desk
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full rounded-xl border border-hairline bg-canvas/70 px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:bg-white focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-hairline bg-canvas/70 px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:bg-white focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="aarav@example.in"
                      className="w-full rounded-xl border border-hairline bg-canvas/70 px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:bg-white focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5">
                      Destination Preference
                    </label>
                    <select
                      value={form.region}
                      onChange={(e) => setForm({ ...form, region: e.target.value })}
                      className="w-full rounded-xl border border-hairline bg-canvas/70 px-4 py-2.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none transition cursor-pointer"
                    >
                      <option>Kashmir Valley Tour</option>
                      <option>Ladakh Expedition</option>
                      <option>Kashmir + Ladakh Combo</option>
                      <option>Kashmir Honeymoon</option>
                      <option>Gulmarg Winter Ski Trip</option>
                      <option>Family / Senior Friendly</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5">
                      Preferred Month
                    </label>
                    <select
                      value={form.month}
                      onChange={(e) => setForm({ ...form, month: e.target.value })}
                      className="w-full rounded-xl border border-hairline bg-canvas/70 px-4 py-2.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none transition cursor-pointer"
                    >
                      <option>Jan – Feb 2027 (Snow)</option>
                      <option>Mar – Apr 2027 (Tulips)</option>
                      <option>May 2027</option>
                      <option>Jun – Jul 2027 (Summer)</option>
                      <option>Aug – Sep 2027</option>
                      <option>Oct – Nov 2027 (Autumn)</option>
                      <option>Flexible</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5">
                      Group Size
                    </label>
                    <input
                      type="text"
                      value={form.travelers}
                      onChange={(e) => setForm({ ...form, travelers: e.target.value })}
                      placeholder="e.g. 2 Adults, 1 Child"
                      className="w-full rounded-xl border border-hairline bg-canvas/70 px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:bg-white focus:outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink mb-1.5">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Hotel category, vegetarian/Jain food preference, flight arrival city, honeymoon décor..."
                    className="w-full resize-none rounded-xl border border-hairline bg-canvas/70 px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:bg-white focus:outline-none transition"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-semibold text-red-600">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full py-3.5 text-[14px]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Get My Custom Itinerary</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
