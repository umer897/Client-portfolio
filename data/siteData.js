// data/siteData.js
// All site content in one place – update names, prices, links and images as needed.

export const siteConfig = {
  name: "Lumière Vows",
  email: "zaryabmarlik.work@gmail.com",
  phone: "+44 7441 941693",
  heroVideo: "https://res.cloudinary.com/nga7x2dj/video/upload/v1795944943/Malaq_Firas_Homepage.mp4",
  heroPoster: "/images/hero-poster.jpg",
};

export const whatsAppTemplateBodyLimit = 1024;

const cloudinaryVideo = (version, filename) =>
  `https://res.cloudinary.com/nga7x2dj/video/upload/${version}/${filename}`;
const cloudinaryVideoPoster = (version, filename, seconds = 2) =>
  `https://res.cloudinary.com/nga7x2dj/video/upload/so_${seconds},w_1280,h_720,c_fill,q_auto,f_jpg/${version}/${filename}`;

/* ── Hero section ── */
export const heroWords = [
  "Your", "wedding,", "held", ["forever."],
];

export const stats = [
  { number: "350+", label: "Films delivered" },
  { number: "100%", label: "Couples retained" },
  { number: "4K", label: "Cinematic grade" },
];

/* ── Films (portfolio) ── */
export const films = [
  { id: 1, title: "Lia & Telem — Teaser", place: "Beverly Hills Hotel, LA", region: "us", video: cloudinaryVideo("v1795938300", "Lia-Telem-Teaser-small.mp4"), poster: "/images/lia-telem-poster-romantic.jpg", from: "#4a0f24", to: "#260712" },
  { id: 2, title: "Sundus & Ayaz — Highlight", place: "The Savoy, London", region: "uk", video: cloudinaryVideo("v1795944700", "Sundus-Ayaz-Highlight-small.mp4"), poster: cloudinaryVideoPoster("v1795944641", "Sundus-Ayaz-Wedding-Film-small.mp4", 15), from: "#2c1228", to: "#140b18" },
  { id: 3, title: "Sundus & Ayaz — Wedding Film", place: "The Savoy, London", region: "uk", video: cloudinaryVideo("v1795944641", "Sundus-Ayaz-Wedding-Film-small.mp4"), poster: "/images/sundus-ayaz-poster.jpg", from: "#2c1228", to: "#140b18" },
  { id: 4, title: "Ameera & Joy — Highlight", place: "Rosewood, London", region: "uk", video: cloudinaryVideo("v1795938515", "Ameera-Joy-Highlight-small.mp4"), poster: "/images/ameera-joy-poster.jpg", from: "#3a1424", to: "#1a0a14" },
  { id: 5, title: "Ameera & Joy — Shoot", place: "Rosewood, London", region: "uk", video: cloudinaryVideo("v1795945104", "Ameera-Joy-Shoot-small.mp4"), poster: cloudinaryVideoPoster("v1795945104", "Ameera-Joy-Shoot-small.mp4", 5), from: "#3a1424", to: "#1a0a14" },
  { id: 6, title: "Malak & Firas — Highlight", place: "The Plaza, New York", region: "us", video: cloudinaryVideo("v1795945055", "Highlight-Malak-Firas-small.mp4"), poster: "/images/malak-firas-poster.jpg", from: "#3a2010", to: "#1a0e08" },
  { id: 7, title: "Aliya & Ahmed", place: "Hever Castle, Kent", region: "uk", video: cloudinaryVideo("v1795945156", "Aliyas-Shoot-small.mp4"), poster: "/images/aliya-ahmed-poster.jpg", from: "#281826", to: "#120c12" },
  { id: 8, title: "Aisha & Ahmed", place: null, region: null, video: cloudinaryVideo("v1795944899", "Shoot-Aisha-Ahmed-small.mp4"), poster: "/images/shoot-aisha-ahmed-poster.jpg", from: "#281826", to: "#120c12" },
];

/* ── Services ── */
export const services = [
  { title: "Highlight edit", text: "A 3–5 minute film of your best moments, finished in 4K.", price: "From £1,200" },
  { title: "Feature film", text: "A 15–40 minute story shaped around your vows and speeches.", price: "From £2,800" },
  { title: "Raw footage", text: "Every usable clip, organised and colour-matched for your archive.", price: "From £800" },
  { title: "Social teasers", text: "Vertical reels for Instagram, TikTok and WhatsApp, ready in 48 hours.", price: "From £450" },
  { title: "Multi-cam edit", text: "Two to five cameras, synced, colour-graded and professionally mixed.", price: "From £1,600" },
];

/* ── Process steps ── */
export const steps = [
  { title: "Send footage", text: "Share your files securely. Any format is welcome." },
  { title: "Set the vision", text: "Choose your style, music and must-have moments." },
  { title: "Review the edit", text: "Your first cut arrives in 3 weeks. Two revisions included." },
  { title: "Enjoy your film", text: "Get your finished 4K film and social-ready cuts." },
];

/* ── Testimonials ── */
export const testimonials = [
  { text: "Our film felt like a movie. Every time we watch it we relive the whole day.", by: "Ameera & Joy · London" },
  { text: "Invisible on the day, but every important moment was there. The edit blew us away.", by: "Sundus & Ayaz · London" },
  { text: "The colour, the pacing, the music. Our families still ask us to play it again and again.", by: "Malak & Firas · New York" },
];

/* ── Marquees ── */
export const marquee1 = [
  "Wedding films", "Highlight reels", "4K colour grade", "Feature edits", "Social teasers",
];
export const marquee2 = [
  "Lumière Vows", "Cinematic post-production", "UK & US",
];
