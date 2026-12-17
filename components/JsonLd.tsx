import { brand, properties } from "@/lib/data";

/** Structured data so Google can show your hotels properly in search. */
export default function JsonLd() {
  const data = properties.map((p) => ({
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: p.name,
    url: brand.siteUrl,
    telephone: p.phone,
    email: p.email ?? brand.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: p.address,
      addressLocality: p.city,
    },
    parentOrganization: { "@type": "Organization", name: brand.name },
  }));

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
