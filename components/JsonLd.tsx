import { site } from "@/lib/site";

export function JsonLd() {
  const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      addressCountry: "KE",
    },
    areaServed: "Kenya",
    openingHours: "Mo-Su 00:00-23:59",
    sameAs: [site.socials.tiktok, site.socials.instagram],
    url: "https://comnkashevents.com",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }}
    />
  );
}