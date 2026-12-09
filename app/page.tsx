import BookingForm from "@/components/BookingForm";
import {
  Nav,
  Hero,
  Services,
  About,
  Process,
  BookSection,
  Faq,
  Footer,
  WhatsAppFAB,
} from "@/components/Sections";
import { FAQS, PRICES } from "@/lib/site-data";

const SITE_URL = "https://astroanikita.in";

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#anikita`,
    name: "Anikita",
    jobTitle: "Vedic astrologer and numerologist",
    image: `${SITE_URL}/anikita.jpg`,
    url: `${SITE_URL}/`,
    email: "astroanikita@gmail.com",
    knowsAbout: ["Vedic astrology", "Jyotish", "Kundli analysis", "Dasha timing", "Numerology"],
    knowsLanguage: ["hi", "en"],
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#service`,
    name: "Astro Anikita",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/anikita.jpg`,
    description:
      "Online Vedic astrology and numerology consultations on Google Meet, in Hindi or English.",
    founder: { "@id": `${SITE_URL}/#anikita` },
    email: "astroanikita@gmail.com",
    telephone: "+91-9877419210",
    areaServed: "IN",
    priceRange: `₹${PRICES["30 minutes"].toLocaleString("en-IN")}–₹${PRICES["60 minutes"].toLocaleString("en-IN")}`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Consultations",
      itemListElement: Object.entries(PRICES).map(([duration, price]) => ({
        "@type": "Offer",
        name: `${duration} astrology or numerology consultation`,
        price: String(price),
        priceCurrency: "INR",
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <Nav />
      <main>
        <Hero />
        <Services />
        <About />
        <Process />
        <BookSection>
          <BookingForm />
        </BookSection>
        <Faq />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  );
}
