export const site = {
  name: "ComnKash Events Limited",
  shortName: "ComnKash Events",
  tagline: "Your event, fully set up. Anywhere in Kenya.",
  phone: "+254 182 883 848",
  phoneRaw: "254182883848",
  whatsapp: "https://wa.me/254182883848",
  phoneAlt: "0743 869 078",
  phoneAltRaw: "254743869078",
  whatsappAlt: "https://wa.me/254743869078",
  coverage: "Kenya · Available Nationwide",
  socials: {
    tiktok: "https://www.tiktok.com/@comnkashevents",
    instagram: "https://www.instagram.com/comnkashevents/",
  },
  rating: { score: 5.0, count: 5, source: "TikTok" },
  services: [
    { key: "weddings", slug: "weddings" },
    { key: "birthdays", slug: "birthdays" },
    { key: "corporate", slug: "corporate" },
    { key: "ruracio", slug: "ruracio" },
    { key: "planning", slug: "planning" },
    { key: "decor", slug: "decor" },
    { key: "tents", slug: "tents" },
    { key: "chairs", slug: "chairs" },
    { key: "tables", slug: "tables" },
    { key: "tableware", slug: "tableware" },
  ] as const,
};

export type ServiceKey = (typeof site.services)[number]["key"];
