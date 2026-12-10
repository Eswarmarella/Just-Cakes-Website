/**
 * ─────────────────────────────────────────────────────────────
 *  JUST CAKES — BUSINESS SETTINGS
 *  Everything a shop owner may need to change lives in this file.
 *  After editing, run `npm run build` and re-upload the /dist folder.
 * ─────────────────────────────────────────────────────────────
 */

export const SITE = {
  name: "Just Cakes",
  url: "https://www.justcakes.in", // ← your real domain (used for SEO tags & sitemap)

  /** WhatsApp number that receives every order & enquiry: country code + number, digits only */
  whatsapp: "917401202609",
  whatsappDisplay: "+91 74012 02609",
  /** Phone numbers shown on the site (first one is primary) */
  phones: [
    { tel: "+917401202600", display: "+91 74012 02600" },
    { tel: "+919963329594", display: "+91 99633 29594" },
  ],

  /** UPI — ⚠ replace with your real UPI ID */
  upiId: "justcakes@upi",
  upiPayeeName: "Just Cakes",

  address: {
    line1: "4/120, Sunnambu Kolathur Main Rd",
    line2: "S. Kolathur, Viduthalai Nagar",
    locality: "Kovilambakkam",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600129",
    country: "IN",
    landmark: "Near Adithya Chettinad Hotel / Tea Park",
  },
  geo: { lat: 12.9416, lng: 80.1856 }, // approximate — replace with your exact Google Maps pin

  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Just+Cakes+Sunnambu+Kolathur+Main+Rd+Kovilambakkam+Chennai+600129",
  mapsEmbed:
    "https://maps.google.com/maps?q=Just%20Cakes%2C%20Sunnambu%20Kolathur%20Main%20Rd%2C%20Kovilambakkam%2C%20Chennai%20600129&z=15&output=embed",
  /** Replace with your Google "Get more reviews" short link (g.page/r/...) */
  reviewUrl: "https://www.google.com/maps/search/?api=1&query=Just+Cakes+Kovilambakkam+Chennai",
  instagram: "", // e.g. "https://instagram.com/justcakes.chennai" — hidden when empty

  rating: { value: 4.6, count: 151 },
  celebrations: "15,000+",

  /** Opening hours (24h clock, Chennai time) */
  hours: { open: "09:00", close: "22:30", label: "Open daily · 9:00 AM – 10:30 PM" },

  /** FSSAI licence number — shown in the footer only when filled in */
  fssai: "",

  /**
   * Optional: where the "Submit request" button posts the order/quote form
   * (e.g. a free Formspree or Web3Forms endpoint). Leave empty to show
   * WhatsApp sending only.
   */
  formEndpoint: "",
} as const;

export const PRIMARY_PHONE = SITE.phones[0];

/** Ordering rules */
export const ORDER = {
  timezone: "Asia/Kolkata",
  /** Express delivery: hours needed between ordering and the start of a same-day slot */
  prepHours: 2,
  /** Days ahead needed for custom/theme cakes (0 = same day allowed) */
  customLeadDays: 1,
  /** How many days ahead customers can pick */
  bookingWindowDays: 14,
  /** Pickup & delivery slots, 24h clock (Chennai time) */
  slots: [
    { start: 9, end: 11 },
    { start: 11, end: 13 },
    { start: 13, end: 15 },
    { start: 15, end: 17 },
    { start: 17, end: 19 },
    { start: 19, end: 21 },
    { start: 21, end: 22.5 },
  ],
  /** Days the shop is closed, 0 = Sunday … 6 = Saturday */
  closedWeekdays: [] as number[],
  /** Free delivery when the cart subtotal reaches this (0 = never free) */
  freeDeliveryAbove: 1500,
  /** Extra per kg for eggless cakes */
  egglessPerKg: 50,
} as const;

/** Delivery areas and fees (₹). ⚠ Adjust to your real coverage and charges. */
export const DELIVERY_AREAS: { name: string; fee: number }[] = [
  { name: "Kovilambakkam", fee: 40 },
  { name: "S. Kolathur", fee: 40 },
  { name: "Keelkattalai", fee: 60 },
  { name: "Nanmangalam", fee: 60 },
  { name: "Medavakkam", fee: 70 },
  { name: "Madipakkam", fee: 80 },
  { name: "Pallikaranai", fee: 80 },
  { name: "Puzhuthivakkam", fee: 80 },
  { name: "Velachery", fee: 100 },
];

/** Optional add-ons offered with cakes */
export const ADDONS = [
  { id: "candles", name: "Candles (pack of 10)", price: 20 },
  { id: "number", name: "Number candle", price: 40 },
  { id: "knife", name: "Cake knife", price: 10 },
  { id: "popper", name: "Party popper", price: 60 },
  { id: "card", name: "Greeting card", price: 50 },
];
