// ─────────────────────────────────────────────────────────────────────
// ALL SITE CONTENT LIVES HERE. Edit this file, not the components.
// Anything marked REPLACE is placeholder text.
// ─────────────────────────────────────────────────────────────────────

export const brand = {
  name: "Golden",
  descriptor: "Group of Hotels",
  tagline: "Comfortable stays, warmly hosted",
  description:
    "Golden Group of hotels is comfortable, well-kept hotels with friendly teams that are always easy to reach.",
  email: "hello@goldeninns.in", // REPLACE
  whatsapp: "910000000000", // REPLACE: country code + number (used if a stay has none)
  callDiscount: 20, // % off when guests book by phone. Set 0 to hide the offer.
  siteUrl: "https://goldeninns.in", // REPLACE with your real domain
  logo: "/images/logo.png", // optional: "/images/logo.png" to use your own logo instead of the built-in mark
  social: [
    // { label: "Instagram", href: "https://instagram.com/yourpage" },
  ] as { label: string; href: string }[],
};

export const hero = {
  eyebrow: "Golden · Group of Hotels",
  titleTop: "Where every stay",
  titleAccent: "feels golden.",
  text: "Clean, comfortable rooms and a friendly team that is always easy to reach.",
};

export type Property = {
  slug: string; // also the photo folder: /public/images/<slug>/
  name: string;
  locality: string; // neighbourhood, shown as a tag on the photo
  city: string;
  blurb: string;
  address: string;
  phone: string;
  whatsapp?: string; // digits only, falls back to brand.whatsapp
  email?: string; // falls back to brand.email
  mapUrl: string;
  compareUrl?: string; // optional: your Google Hotels price page for this stay
  priceFrom?: number; // optional: shows "From ₹X / night" on the card
};

// REPLACE all three with your real hotels. You can have 1 to 6.
export const properties: Property[] = [
  {
    slug: "golden-inn",
    name: "Golden Inn",
    locality: "Jayanagar",
    city: "Bengaluru",
    blurb: "",
    address: "Jayanagar",
    phone: "+91 80888 56539",
    whatsapp: "918088856539",
    email: "hotelgoldeninn2025@gmail.com",
    mapUrl: "https://maps.app.goo.gl/13CzJuLjtJ8UaCDv5",
  },
  {
    slug: "golden-stays",
    name: "Golden Stays",
    locality: "Jigani",
    city: "Bengaluru",
    blurb: "",
    address: "Jigani",
    phone: "+91 91873 18241",
    whatsapp: "919187318241",
    email: "goldenstay7@gmail.com",
    mapUrl: "https://maps.app.goo.gl/KHtAfSBxMdUg38uh8",
  },
  {
    slug: "golden-lotus",
    name: "Golden Lotus Suites",
    locality: "Arakere Bannerghatta Rd",
    city: "Bengaluru",
    blurb: "",
    address: "Arakere Bannerghatta Rd",
    phone: "+91 77956 50494",
    whatsapp: "917795650494",
    email: "hotelgoldenlotussuites@gmail.com",
    mapUrl: "https://maps.app.goo.gl/YPT7MvLwQZMfwAnN9",
  },
  {
    slug: "golden-suites",
    name: "Golden Suites",
    locality: "Electronic City",
    city: "Bengaluru",
    blurb: "",
    address: "Electronic City",
    phone: "+91 84318 65218",
    whatsapp: "918431865218",
    email: "goldensuiteshotels@gmail.com",
    mapUrl: "https://maps.app.goo.gl/io8BaBeskrMwWUe98",
  },
  {
    slug: "vbh-inn",
    name: "VBH Inn",
    locality: "Jigani",
    city: "Bengaluru",
    blurb: "",
    address: "Jigani",
    phone: "+91 861 821 8105",
    whatsapp: "918618218105",
    email: "rooms.vbh2023@gmail.com",
    mapUrl: "https://maps.app.goo.gl/ctHK6G44tXbRdops6",
  },
  {
    slug: "sy",
    name: "SY Comforts",
    locality: "Banashankari",
    city: "Bengaluru",
    blurb: "",
    address: "Banashankari",
    phone: "+91 98442 78222",
    whatsapp: "919844278222",
    email: "sycomforts@gmail.com",
    mapUrl: "https://maps.app.goo.gl/3AxyWvSvaTj2ho6v7",
  },
];

// Short strip under the hero. REPLACE with things that are true for you.
// "icon" must be a key from components/Icon.tsx
export const highlights = [
  { icon: "direct", title: "Book direct, save more", text: "Best rates when you call or message us." },
  { icon: "desk", title: "Front desk always on", text: "Someone is there when you need help." },
  { icon: "wifi", title: "Free WiFi", text: "Fast and reliable in every room." },
  { icon: "clean", title: "Clean, fresh rooms", text: "Cared for between every stay." },
];

export const aboutPoints = [
  {
    title: "One group, many doors",
    text: "Pick any of our stays that suits your trip. The warmth and standards stay the same.",
  },
  {
    title: "Easy to get around",
    text: "Our hotels are close to shops, food and transport, so your days stay simple.",
  },
  {
    title: "One team to talk to",
    text: "Call or message once. We help with rooms, check-in and anything you need.",
  },
];

// REPLACE: keep only the amenities you really offer.
// "icon" must be a key from components/Icon.tsx
export const amenities = [
  { icon: "wifi", label: "High-speed WiFi" },
  { icon: "ac", label: "Air conditioning" },
  { icon: "parking", label: "Parking" },
  { icon: "tv", label: "Smart TV" },
  { icon: "breakfast", label: "Break out area" },
  { icon: "room", label: "Room service" },
  { icon: "desk", label: "24/7 front desk" },
  { icon: "laundry", label: "Laundry service" },
  { icon: "tea", label: "Tea/coffee maker" },
  // { icon: "access", label: "Accessible rooms" },
  { icon: "smokefree", label: "Smoke-free" },
];

// Optional text under each offer photo, in the SAME ORDER as the files in
// /public/images/offers/ (1st line = first photo). Leave empty for photos only.
// Example: { title: "Call & Book", text: "20% off when you book by phone." }
export const offerCopy: { title?: string; text?: string }[] = [];

// Real guest reviews as text. Leave empty if you use review screenshots
// in /public/images/reviews/ instead. Please use real reviews only.
// Example: { name: "Asha R.", stay: "Golden Inn - Location 1", text: "Spotless rooms and a lovely team." }
export const reviews: { name: string; stay: string; text: string }[] = [];

export const faqs = [
  {
    q: "How do I book a room?",
    a: "Use the booking bar at the top of the page to pick your stay and dates, then send us a WhatsApp message. You can also call any of our hotels directly.",
  },
  {
    q: "Is there a discount for booking directly?",
    a: `Yes. Call any Golden Group of Hotels and ask for upto ${brand.callDiscount}% direct-booking discount.`,
  },
  {
    q: "Can I see photos of the rooms before booking?",
    a: "Yes. Open any hotel under Our stays and tap View gallery to browse all its photos.",
  },
  {
    q: "Which hotel should I choose?",
    a: "Each hotel page shows its area and address. Pick the one closest to where you need to be, or call us and we will help you choose.",
  },
];

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#locations", label: "Our stays" },
  { href: "#offers", label: "Offers" },
  { href: "#reviews", label: "Reviews" },
  { href: "#amenities", label: "Amenities" },
  { href: "#contact", label: "Contact" },
];
