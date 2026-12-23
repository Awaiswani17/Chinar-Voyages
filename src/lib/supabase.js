import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey)
  : null;

/**
 * Save a custom trip inquiry from the Contact form into `public.inquiries`.
 * Note: intentionally avoids `.select()` so the table can stay INSERT-only for anon users,
 * preventing public reads of other visitors' personal contact details.
 */
export async function submitInquiry(form) {
  if (!supabase) {
    throw new Error('Supabase is not configured. Check your .env.local file.');
  }

  const payload = {
    full_name: form.name.trim(),
    phone: form.phone.trim(),
    email: form.email?.trim() || null,
    destination_preference: form.region || 'Kashmir + Ladakh Combo',
    preferred_month: form.month || null,
    group_size: form.travelers?.trim() || null,
    message: form.message?.trim() || null,
    status: 'new',
  };

  const { error } = await supabase.from('inquiries').insert(payload);
  if (error) {
    throw error;
  }
}

/**
 * Save a tour package reservation from the Booking modal into `public.bookings`.
 * Note: intentionally avoids `.select()` so `public.bookings` stays INSERT-only for anon users.
 */
export async function submitBooking(reservation) {
  if (!supabase) {
    throw new Error('Supabase is not configured. Check your .env.local file.');
  }

  const payload = {
    booking_ref: reservation.ref,
    package_id: reservation.packageId,
    package_title: reservation.packageTitle,
    duration: reservation.duration,
    region: reservation.region,
    travel_date: reservation.travelDate,
    adults: reservation.adults,
    children: reservation.children,
    hotel_tier: reservation.tierLabel,
    addons: reservation.addons || [],
    promo_code: reservation.promoCode || null,
    discount_inr: reservation.discount || 0,
    gst_inr: reservation.gst || 0,
    total_inr: reservation.total,
    guest_name: reservation.guest.fullName.trim(),
    guest_email: reservation.guest.email.trim(),
    guest_phone: reservation.guest.phone.trim(),
    departure_city: reservation.guest.city?.trim() || null,
    special_requests: reservation.guest.notes?.trim() || null,
    status: 'pending_confirmation',
  };

  const { error } = await supabase.from('bookings').insert(payload);
  if (error) {
    throw error;
  }
}
