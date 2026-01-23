// app/seo/structured-data.tsx
export function StructuredData() {
  const data = {
    "@context": "https://schema.org/",
    "@type": "Person",
    name: "Satnam",
    jobTitle: "Full Stack Developer",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    sameAs: [
      "https://github.com/Satnammeena2004",
      "https://www.linkedin.com/in/satnam-meena-747a12267",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Maa Bharti PG College, University of Kota",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
