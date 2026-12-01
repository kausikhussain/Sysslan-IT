/**
 * LINTEL Store Configuration
 * Clearly editable brand identity, currency formatting, and demo placeholder details.
 * No real-world addresses, registrations, or live payment services are claimed.
 */
export const STORE_CONFIG = {
  brandName: "LINTEL",
  tagline: "Objects of proportion for studio, wardrobe, and transit.",
  currency: "USD",
  locale: "en-US",
  demoNotice: "Frontend demonstration only. No orders, payments, or messages are transmitted.",
  contact: {
    email: "hello@example.com",
    location: "Address: placeholder",
    hours: "Mon–Fri, 09:00–18:00 (demo schedule)"
  },
  // Social links render in the footer only when a valid https:// destination is supplied.
  socials: []
};

export function formatMoney(amount, currency = STORE_CONFIG.currency) {
  return new Intl.NumberFormat(STORE_CONFIG.locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2
  }).format(amount);
}
