export function formatINR(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

export function generateBookingRef() {
  const year = new Date().getFullYear() + 1;
  const code = Math.floor(1000 + Math.random() * 9000);
  return `CV-${year}-${code}`;
}

export function getTomorrowISO(daysAhead = 14) {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().split('T')[0];
}

export function formatReadableDate(iso) {
  if (!iso) return 'Flexible Date';
  const parsed = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
