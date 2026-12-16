// Single source of truth for business details. Edit here to update the whole site.
const ADDRESS = '110, Wall Tax Rd, Edapalaiyam, Park Town, Chennai, Tamil Nadu 600003, India'

export const BUSINESS = {
  name: 'Bhima’s Inn',
  phoneDisplay: '+91 98403 64537',
  phoneHref: 'tel:+919840364537',
  whatsappBase: 'https://wa.me/919840364537',
  address: ADDRESS,
  addressShort: '110, Wall Tax Rd, Edapalaiyam, Park Town, Chennai, Tamil Nadu 600003',
  landmark: 'Opposite the Railway Parcel Office and next to Blue Star Hotel.',
  checkIn: '12:00 PM',
  checkOut: '12:00 PM',
  // Directions and map links are built from the address only (no guessed coordinates).
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    'Bhima’s Inn, ' + ADDRESS,
  )}`,
  mapsSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Bhima’s Inn, ' + ADDRESS,
  )}`,
  // Owner-provided Google Business Profile link. Replace if Google gives you a newer one.
  googleProfileUrl: 'https://share.google/lQJgXZHDFPg7GbLh2',
  // Page where guests can read all Google reviews.
  googleReviewsUrl:
    'https://www.google.com/travel/search?q=bhimas%20inn%20google%20reviews&hl=en-IN&gl=in',
} as const

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'location', label: 'Location' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
] as const
